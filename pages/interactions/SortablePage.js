const { BasePage } = require('../BasePage');
const { dragByMouse } = require('../../utils/mouse');

class SortablePage extends BasePage {
  static section = 'Interactions';
  static menuItem = 'Sortable';
  static path = '/sortable';

  constructor(page) {
    super(page);
    this.listTab = page.locator('#demo-tab-list');
    this.gridTab = page.locator('#demo-tab-grid');
    this.listItems = page.locator('#demo-tabpane-list .list-group-item');
    this.gridItems = page.locator('#demo-tabpane-grid .list-group-item');
  }

  async order(items) {
    return (await items.allInnerTexts()).map((t) => t.trim());
  }

  async move(items, fromText, toText) {
    await dragByMouse(this.page, items.filter({ hasText: new RegExp(`^${fromText}$`) }), items.filter({ hasText: new RegExp(`^${toText}$`) }));
  }
}

module.exports = { SortablePage };
