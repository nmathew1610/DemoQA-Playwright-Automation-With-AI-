const { BasePage } = require('../BasePage');

class TabsPage extends BasePage {
  static section = 'Widgets';
  static menuItem = 'Tabs';
  static path = '/tabs';

  /** @param {'what'|'origin'|'use'|'more'} key */
  tab(key) {
    return this.page.locator(`#demo-tab-${key}`);
  }

  /** @param {'what'|'origin'|'use'|'more'} key */
  panel(key) {
    return this.page.locator(`#demo-tabpane-${key}`);
  }
}

module.exports = { TabsPage };
