const { test, expect } = require('../fixtures/pages.fixture');
const { loginCases } = require('../data/loginCases');

const password = 'secret_sauce';

const INVENTORY_URL = '/inventory.html';

test.describe('Sauce Demo login', () => {
	for (const { user, shouldSucceed, errorContains } of loginCases) {
		test(`${user} ${shouldSucceed ? 'can login' : 'sees error'}`, async ({ loginPage, inventoryPage }) => {
			await loginPage.goto();
			await loginPage.login(user, password);

			if (shouldSucceed) {
				await expect(loginPage.page).toHaveURL(INVENTORY_URL);
				await expect(await inventoryPage.isVisible()).toBeTruthy();
			} else {
				const errorText = await loginPage.getErrorText();
				if (errorContains) {
					await expect(errorText).toContain(errorContains);
				} else {
					await expect(errorText).toBeTruthy();
				}
			}
		});
	}
});
