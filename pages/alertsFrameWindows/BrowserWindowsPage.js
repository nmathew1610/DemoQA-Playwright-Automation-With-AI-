const { BasePage } = require('../BasePage');

class BrowserWindowsPage extends BasePage {
  static section = 'Alerts, Frame & Windows';
  static menuItem = 'Browser Windows';
  static path = '/browser-windows';

  constructor(page) {
    super(page);
    this.newTabButton = page.locator('#tabButton');
    this.newWindowButton = page.locator('#windowButton');
    this.newWindowMessageButton = page.locator('#messageWindowButton');
  }

  /** Click a button that opens a popup (tab or window) and return it. */
  async openPopup(button) {
    const [popup] = await Promise.all([this.page.waitForEvent('popup'), button.click()]);
    await popup.waitForLoadState();
    return popup;
  }
}

module.exports = { BrowserWindowsPage };
