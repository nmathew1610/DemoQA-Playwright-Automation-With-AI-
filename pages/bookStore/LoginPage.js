const { BasePage } = require('../BasePage');

class LoginPage extends BasePage {
  static section = 'Book Store Application';
  static menuItem = 'Login';
  static path = '/login';

  constructor(page) {
    super(page);
    this.userName = page.locator('#userName');
    this.password = page.locator('#password');
    this.loginButton = page.locator('#login');
    this.newUserButton = page.locator('#newUser');
    this.output = page.locator('#output');
    this.loggedInUser = page.locator('#userName-value');
  }

  async login(userName, password) {
    await this.userName.fill(userName);
    await this.password.fill(password);
    await this.loginButton.click();
  }
}

module.exports = { LoginPage };
