const { BasePage } = require('../BasePage');

class ProgressBarPage extends BasePage {
  static section = 'Widgets';
  static menuItem = 'Progress Bar';
  static path = '/progress-bar';

  constructor(page) {
    super(page);
    this.progressBar = page.locator('#progressBar [role=progressbar]');
    this.startStopButton = page.locator('#startStopButton');
    this.resetButton = page.locator('#resetButton');
  }

  async value() {
    return Number(await this.progressBar.getAttribute('aria-valuenow'));
  }
}

module.exports = { ProgressBarPage };
