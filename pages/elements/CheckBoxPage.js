const { BasePage } = require('../BasePage');

class CheckBoxPage extends BasePage {
  static section = 'Elements';
  static menuItem = 'Check Box';
  static path = '/checkbox';

  constructor(page) {
    super(page);
    this.expandAllButton = page.locator('.rct-option-expand-all');
    this.collapseAllButton = page.locator('.rct-option-collapse-all');
    this.nodeTitles = page.locator('.rct-title');
    this.result = page.locator('#result');
    this.selectedItems = this.result.locator('.text-success');
  }

  /** Visible label for a tree node, e.g. "Desktop". */
  node(title) {
    return this.page.locator('label').filter({ has: this.page.locator('.rct-title', { hasText: new RegExp(`^${title}$`) }) });
  }

  /** The hidden native checkbox for a node, used for checked-state assertions. */
  checkbox(title) {
    return this.node(title).locator('input[type=checkbox]');
  }

  async toggle(title) {
    await this.node(title).click();
  }

  async expandAll() {
    await this.expandAllButton.click();
  }

  async collapseAll() {
    await this.collapseAllButton.click();
  }
}

module.exports = { CheckBoxPage };
