class CheckoutPage {
	constructor(page) {
		this.page = page;
	}

	async fillCustomerInformation({ firstName, lastName, postalCode }) {
		await this.page.fill('#first-name', firstName);
		await this.page.fill('#last-name', lastName);
		await this.page.fill('#postal-code', postalCode.toString());
	}

	async continue() {
		await this.page.click('[data-test="continue"]');
	}

	async finish() {
		await this.page.click('[data-test="finish"]');
	}

	async getErrorText({ timeout = 5000 } = {}) {
		const errorLocator = this.page.locator('[data-test="error"]');
		try {
			await errorLocator.waitFor({ state: 'visible', timeout });
		} catch {
			return null;
		}
		return errorLocator.textContent();
	}

	async getConfirmationMessage() {
		return (await this.page.textContent('.complete-header')).trim();
	}

	async backHome() {
		await this.page.click('[data-test="back-to-products"]');
	}
}

module.exports = { CheckoutPage };
