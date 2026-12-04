const { BasePage } = require('../BasePage');

class MenuPage extends BasePage {
  static section = 'Widgets';
  static menuItem = 'Menu';
  static path = '/menu';

  constructor(page) {
    super(page);
    this.nav = page.locator('#nav');
  }

  item(text) {
    return this.nav.getByRole('link', { name: text, exact: true });
  }
}

module.exports = { MenuPage };
