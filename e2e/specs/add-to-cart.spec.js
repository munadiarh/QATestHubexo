const { test, expect } = require('../fixtures/pages.fixture');
const { randomString, randomInt } = require('../utils/random');

const password = 'secret_sauce';
const INVENTORY_URL = '/inventory.html';
const CART_URL = '/cart.html';

const standardUser = 'standard_user';

test.describe('Sauce Demo add to cart + checkout', () => {
	test('standard_user can add an item to the cart and checkout', async ({ loginPage, inventoryPage, cartPage, checkoutPage }) => {
		await loginPage.goto();
		await loginPage.login(standardUser, password);

		await expect(loginPage.page).toHaveURL(INVENTORY_URL);

		const expectedProductName = await inventoryPage.getFirstItemName();

		await inventoryPage.addFirstItemToCart();
		await expect(await inventoryPage.getCartItemCount()).toBe(1);

		await inventoryPage.goToCart();
		await expect(loginPage.page).toHaveURL(CART_URL);
		await expect(await inventoryPage.getCartItemName()).toBe(expectedProductName);

		await cartPage.checkout();
		await expect(loginPage.page).toHaveURL(/checkout-step-one/);

		const firstName = `FN${randomString(6)}`;
		const lastName = `LN${randomString(6)}`;
		const postalCode = randomInt(10000, 99999);

		await checkoutPage.fillCustomerInformation({ firstName, lastName, postalCode });
		await checkoutPage.continue();

		await checkoutPage.finish();
		await expect(loginPage.page).toHaveURL(/checkout-complete/);
		await expect(await checkoutPage.getConfirmationMessage()).toContain('Thank you for your order');

		await checkoutPage.backHome();
		await expect(loginPage.page).toHaveURL(INVENTORY_URL);
	});

	test('checkout shows an error when required fields are missing', async ({ loginPage, inventoryPage, cartPage, checkoutPage }) => {
		await loginPage.goto();
		await loginPage.login(standardUser, password);

		await inventoryPage.addFirstItemToCart();
		await inventoryPage.goToCart();
		await cartPage.checkout();

		// Continue without filling required shipping information
		await checkoutPage.continue();

		const errorText = await checkoutPage.getErrorText();
		await expect(errorText).toContain('Error');
	});
});
