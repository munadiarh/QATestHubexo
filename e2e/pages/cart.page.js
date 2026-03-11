class CartPage {
	constructor(page) {
		this.page = page;
	}

	async checkout() {
		await this.page.click('[data-test="checkout"]');
	}
}

module.exports = { CartPage };
