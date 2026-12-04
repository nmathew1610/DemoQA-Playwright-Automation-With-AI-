const { BasePage } = require('../BasePage');

class SelectMenuPage extends BasePage {
  static section = 'Widgets';
  static menuItem = 'Select Menu';
  static path = '/select-menu';

  constructor(page) {
    super(page);
    this.selectValue = page.locator('#withOptGroup');
    this.selectOne = page.locator('#selectOne');
    this.oldSelectMenu = page.locator('#oldSelectMenu');
    this.multiSelect = page
      .locator('p', { hasText: 'Multiselect drop down' })
      .locator('xpath=following-sibling::div[1]');
    this.multiSelectChips = this.multiSelect.locator('[class*="multiValue"] > div:first-child');
    this.standardMultiSelect = page.locator('#cars');
  }

  /** Open a react-select dropdown and pick an option by its exact text. */
  async choose(container, optionText) {
    // Multi-selects keep their menu open after a pick; clicking again would close it.
    if (!(await container.locator('[class*="-menu"]').isVisible())) await container.click();
    await container.locator('[class*="-option"]', { hasText: new RegExp(`^${optionText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`) }).click();
  }

  /** The value currently shown in a single react-select. */
  singleValue(container) {
    return container.locator('[class*="singleValue"]');
  }
}

module.exports = { SelectMenuPage };
