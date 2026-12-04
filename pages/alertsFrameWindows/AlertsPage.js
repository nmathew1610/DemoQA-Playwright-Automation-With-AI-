const { BasePage } = require('../BasePage');

class AlertsPage extends BasePage {
  static section = 'Alerts, Frame & Windows';
  static menuItem = 'Alerts';
  static path = '/alerts';

  constructor(page) {
    super(page);
    this.alertButton = page.locator('#alertButton');
    this.timerAlertButton = page.locator('#timerAlertButton');
    this.confirmButton = page.locator('#confirmButton');
    this.promptButton = page.locator('#promtButton'); // sic - the site spells it "promt"
    this.confirmResult = page.locator('#confirmResult');
    this.promptResult = page.locator('#promptResult');
  }

  /**
   * Click a button and handle the dialog it opens.
   * @param {import('@playwright/test').Locator} button
   * @param {{accept?: boolean, promptText?: string, timeout?: number}} [opts]
   * @returns {Promise<{type: string, message: string}>}
   */
  async clickAndHandleDialog(button, { accept = true, promptText, timeout = 10_000 } = {}) {
    // Handle the dialog inside the listener: a dialog blocks the page, so the click
    // cannot finish until the dialog has been accepted or dismissed.
    let handler;
    const handled = new Promise((resolve) => {
      handler = async (dialog) => {
        const info = { type: dialog.type(), message: dialog.message() };
        if (accept) await dialog.accept(promptText);
        else await dialog.dismiss();
        resolve(info);
      };
      this.page.once('dialog', handler);
    });
    let timer;
    const timedOut = new Promise((_, reject) => {
      timer = setTimeout(() => reject(new Error(`No dialog appeared within ${timeout}ms`)), timeout);
    });
    try {
      await button.click();
      return await Promise.race([handled, timedOut]);
    } finally {
      clearTimeout(timer);
      // If no dialog came, do not leave the handler behind to answer a later, unrelated dialog.
      this.page.off('dialog', handler);
    }
  }
}

module.exports = { AlertsPage };
