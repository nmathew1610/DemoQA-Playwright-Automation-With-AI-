const { BasePage } = require('../BasePage');

class ButtonsPage extends BasePage {
  static section = 'Elements';
  static menuItem = 'Buttons';
  static path = '/buttons';

  constructor(page) {
    super(page);
    this.doubleClickButton = page.locator('#doubleClickBtn');
    this.rightClickButton = page.locator('#rightClickBtn');
    // The "Click Me" button gets a random id on every load, so locate it by its accessible name
    this.dynamicClickButton = page.getByRole('button', { name: 'Click Me', exact: true });
    this.doubleClickMessage = page.locator('#doubleClickMessage');
    this.rightClickMessage = page.locator('#rightClickMessage');
    this.dynamicClickMessage = page.locator('#dynamicClickMessage');
  }
}

module.exports = { ButtonsPage };
