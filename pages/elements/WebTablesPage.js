const { BasePage } = require('../BasePage');

class WebTablesPage extends BasePage {
  static section = 'Elements';
  static menuItem = 'Web Tables';
  static path = '/webtables';

  constructor(page) {
    super(page);
    this.addButton = page.locator('#addNewRecordButton');
    this.searchBox = page.locator('#searchBox');
    this.headers = page.locator('.rt-th .rt-resizable-header-content');
    // react-table pads the page with empty rows; keep only rows that contain an action button
    this.rows = page.locator('.rt-tbody .rt-tr-group').filter({ has: page.locator('.action-buttons') });
    this.noData = page.locator('.rt-noData');
    this.pageSize = page.locator('select[aria-label="rows per page"]');

    this.modal = page.locator('.modal-content');
    this.form = {
      firstName: page.locator('#firstName'),
      lastName: page.locator('#lastName'),
      email: page.locator('#userEmail'),
      age: page.locator('#age'),
      salary: page.locator('#salary'),
      department: page.locator('#department'),
    };
    this.submitButton = page.locator('#submit');
    this.registrationForm = page.locator('.modal-content #userForm');
  }

  row(text) {
    return this.rows.filter({ hasText: text });
  }

  async cellTexts(rowLocator) {
    return (await rowLocator.locator('.rt-td').allInnerTexts()).map((t) => t.trim());
  }

  /** @param {{firstName?: string, lastName?: string, email?: string, age?: string|number, salary?: string|number, department?: string}} record */
  async fillForm(record) {
    for (const [key, value] of Object.entries(record)) {
      if (value !== undefined) await this.form[key].fill(String(value));
    }
  }

  async addRecord(record) {
    await this.addButton.click();
    await this.fillForm(record);
    await this.submitButton.click();
  }

  async editRecord(rowText, changes) {
    await this.row(rowText).locator('[id^=edit-record]').click();
    await this.fillForm(changes);
    await this.submitButton.click();
  }

  async deleteRecord(rowText) {
    await this.row(rowText).locator('[id^=delete-record]').click();
  }

  async search(text) {
    await this.searchBox.fill(text);
  }
}

module.exports = { WebTablesPage };
