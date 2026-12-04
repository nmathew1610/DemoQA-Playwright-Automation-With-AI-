const { BasePage } = require('./BasePage');

class HomePage extends BasePage {
  static SECTIONS = [
    'Elements',
    'Forms',
    'Alerts, Frame & Windows',
    'Widgets',
    'Interactions',
    'Book Store Application',
  ];

  constructor(page) {
    super(page);
    this.cards = page.locator('.category-cards .card');
    this.banner = page.locator('header a img');
    this.footer = page.locator('footer');
  }

  async open() {
    await this.page.goto('/');
  }

  card(name) {
    return this.cards.filter({ hasText: name });
  }
}

module.exports = { HomePage };
