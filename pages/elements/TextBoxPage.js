const { BasePage } = require('../BasePage');

class TextBoxPage extends BasePage {
  static section = 'Elements';
  static menuItem = 'Text Box';
  static path = '/text-box';

  constructor(page) {
    super(page);
    this.fullName = page.locator('#userName');
    this.email = page.locator('#userEmail');
    this.currentAddress = page.locator('#currentAddress');
    this.permanentAddress = page.locator('#permanentAddress');
    this.submitButton = page.locator('#submit');
    this.output = page.locator('#output');
    this.outputName = this.output.locator('#name');
    this.outputEmail = this.output.locator('#email');
    this.outputCurrentAddress = this.output.locator('#currentAddress');
    this.outputPermanentAddress = this.output.locator('#permanentAddress');
  }

  /** @param {{fullName?: string, email?: string, currentAddress?: string, permanentAddress?: string}} data */
  async fillForm(data) {
    if (data.fullName !== undefined) await this.fullName.fill(data.fullName);
    if (data.email !== undefined) await this.email.fill(data.email);
    if (data.currentAddress !== undefined) await this.currentAddress.fill(data.currentAddress);
    if (data.permanentAddress !== undefined) await this.permanentAddress.fill(data.permanentAddress);
  }

  async submit() {
    await this.submitButton.click();
  }
}

module.exports = { TextBoxPage };
