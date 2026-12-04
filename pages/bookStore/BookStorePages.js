const { BasePage } = require('../BasePage');

class BookStorePage extends BasePage {
  static section = 'Book Store Application';
  static menuItem = 'Book Store';
  static path = '/books';

  constructor(page) {
    super(page);
    this.loading = page.locator('#loading-label');
    this.searchBox = page.locator('#searchBox');
    this.bookRows = page.locator('.rt-tbody .rt-tr-group').filter({ has: page.locator('a') });
  }
}

class ProfilePage extends BasePage {
  static section = 'Book Store Application';
  static menuItem = 'Profile';
  static path = '/profile';

  constructor(page) {
    super(page);
    this.notLoggedInMessage = page.locator('#notLoggin-label');
    this.loginLink = this.notLoggedInMessage.getByRole('link', { name: 'login' });
    this.registerLink = this.notLoggedInMessage.getByRole('link', { name: 'register' });
  }
}

class BookStoreApiPage extends BasePage {
  static section = 'Book Store Application';
  static menuItem = 'Book Store API';
  static path = '/swagger';
}

module.exports = { BookStorePage, ProfilePage, BookStoreApiPage };
