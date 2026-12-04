const { BasePage } = require('../BasePage');

class AutoCompletePage extends BasePage {
  static section = 'Widgets';
  static menuItem = 'Auto Complete';
  static path = '/auto-complete';

  constructor(page) {
    super(page);
    this.multipleInput = page.locator('#autoCompleteMultipleInput');
    this.multipleContainer = page.locator('#autoCompleteMultipleContainer');
    this.multipleChips = this.multipleContainer.locator('.auto-complete__multi-value__label');
    this.multipleRemoveButtons = this.multipleContainer.locator('.auto-complete__multi-value__remove');
    this.clearAllButton = this.multipleContainer.locator('.auto-complete__clear-indicator');
    this.singleInput = page.locator('#autoCompleteSingleInput');
    this.singleValue = page.locator('#autoCompleteSingleContainer .auto-complete__single-value');
    this.options = page.locator('.auto-complete__option');
  }

  async addColor(text, pick = text) {
    await this.multipleInput.fill(text);
    await this.options.filter({ hasText: pick }).first().click();
  }

  async selectSingle(text, pick = text) {
    await this.singleInput.fill(text);
    await this.options.filter({ hasText: pick }).first().click();
  }
}

module.exports = { AutoCompletePage };
