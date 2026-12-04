const { BasePage } = require('../BasePage');
const { LoginPage } = require('./LoginPage');

class RegisterPage extends BasePage {
  static path = '/register';

  constructor(page) {
    super(page);
    this.firstName = page.locator('#firstname');
    this.lastName = page.locator('#lastname');
    this.userName = page.locator('#userName');
    this.password = page.locator('#password');
    this.registerButton = page.locator('#register');
    this.backToLoginButton = page.locator('#gotologin');
  }

  /** Register has no menu item: reach it through Login -> "New User". */
  async open() {
    const login = new LoginPage(this.page);
    await login.open();
    await login.newUserButton.click();
  }
}

module.exports = { RegisterPage };
