const { BasePage } = require('../BasePage');

class ToolTipsPage extends BasePage {
  static section = 'Widgets';
  static menuItem = 'Tool Tips';
  static path = '/tool-tips';

  constructor(page) {
    super(page);
    this.button = page.locator('#toolTipButton');
    this.textField = page.locator('#toolTipTextField');
    this.contraryLink = page.locator('#texToolTopContainer a', { hasText: 'Contrary' });
    this.sectionLink = page.locator('#texToolTopContainer a', { hasText: '1.10.32' });
    this.tooltip = page.locator('.tooltip-inner');
  }
}

module.exports = { ToolTipsPage };
