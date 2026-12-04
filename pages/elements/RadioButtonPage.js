const { BasePage } = require('../BasePage');

class RadioButtonPage extends BasePage {
  static section = 'Elements';
  static menuItem = 'Radio Button';
  static path = '/radio-button';

  constructor(page) {
    super(page);
    this.yes = page.locator('#yesRadio');
    this.impressive = page.locator('#impressiveRadio');
    this.no = page.locator('#noRadio');
    this.result = page.locator('.text-success');
  }

  /** Bootstrap hides the native input, so click its label instead. */
  async select(label) {
    await this.page.locator('label.custom-control-label', { hasText: label }).click();
  }
}

module.exports = { RadioButtonPage };
