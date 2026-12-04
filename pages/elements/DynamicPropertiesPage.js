const { BasePage } = require('../BasePage');

class DynamicPropertiesPage extends BasePage {
  static section = 'Elements';
  static menuItem = 'Dynamic Properties';
  static path = '/dynamic-properties';

  constructor(page) {
    super(page);
    this.randomIdText = page.getByText('This text has random Id');
    this.enableAfterButton = page.locator('#enableAfter');
    this.colorChangeButton = page.locator('#colorChange');
    this.visibleAfterButton = page.locator('#visibleAfter');
  }
}

module.exports = { DynamicPropertiesPage };
