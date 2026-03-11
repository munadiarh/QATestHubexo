class LoginPage {
	constructor(page) {
		this.page = page;
	}

	async goto() {
		await this.page.goto('/');
	}

	async login(username, password) {
		await this.page.fill('#user-name', username);
		await this.page.fill('#password', password);
		await this.page.click('#login-button');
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
}

module.exports = { LoginPage };
