const { BasePage } = require('../BasePage');

class SelectablePage extends BasePage {
  static section = 'Interactions';
  static menuItem = 'Selectable';
  static path = '/selectable';

  constructor(page) {
    super(page);
    this.listTab = page.locator('#demo-tab-list');
    this.gridTab = page.locator('#demo-tab-grid');
    this.listItems = page.locator('#verticalListContainer li');
    this.gridItems = page.locator('#gridContainer li');
  }

  listItem(text) {
    return this.listItems.filter({ hasText: text });
  }

  gridItem(text) {
    return this.gridItems.filter({ hasText: new RegExp(`^${text}$`) });
  }
}

module.exports = { SelectablePage };
