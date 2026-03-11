class InventoryPage {
	constructor(page) {
		this.page = page;
	}

	async isVisible() {
		return this.page.isVisible('.inventory_list');
	}

	async getFirstItemName() {
		return (await this.page.textContent('.inventory_list .inventory_item:first-child .inventory_item_name')).trim();
	}

	async addFirstItemToCart() {
		// Add the first product on the inventory list to the cart
		await this.page.click('.inventory_list .inventory_item:first-child button');
	}

	async getCartItemCount() {
		const badge = this.page.locator('.shopping_cart_badge');
		if (!(await badge.count())) return 0;
		const text = await badge.textContent();
		return parseInt(text, 10) || 0;
	}

	async getCartItemName() {
		return (await this.page.textContent('.cart_list .cart_item .inventory_item_name')).trim();
	}

	async goToCart() {
		await this.page.click('.shopping_cart_link');
	}
}

module.exports = { InventoryPage };
