const { BasePage } = require('../BasePage');

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

class PracticeFormPage extends BasePage {
  static section = 'Forms';
  static menuItem = 'Practice Form';
  static path = '/automation-practice-form';

  constructor(page) {
    super(page);
    this.form = page.locator('#userForm');
    this.firstName = page.locator('#firstName');
    this.lastName = page.locator('#lastName');
    this.email = page.locator('#userEmail');
    this.mobile = page.locator('#userNumber');
    this.dateOfBirth = page.locator('#dateOfBirthInput');
    this.subjectsInput = page.locator('#subjectsInput');
    this.subjectChips = page.locator('.subjects-auto-complete__multi-value__label');
    this.picture = page.locator('#uploadPicture');
    this.currentAddress = page.locator('#currentAddress');
    this.state = page.locator('#state');
    this.city = page.locator('#city');
    this.submitButton = page.locator('#submit');

    this.datePicker = page.locator('.react-datepicker');
    this.monthSelect = page.locator('.react-datepicker__month-select');
    this.yearSelect = page.locator('.react-datepicker__year-select');

    this.resultModal = page.locator('.modal-content');
    this.resultTitle = page.locator('#example-modal-sizes-title-lg');
    this.closeModalButton = page.locator('#closeLargeModal');
  }

  gender(value) {
    return this.page.locator(`input[name=gender][value="${value}"]`);
  }

  async selectGender(value) {
    await this.page.locator('label.custom-control-label', { hasText: new RegExp(`^${value}$`) }).click();
  }

  hobby(name) {
    return this.page.locator('#hobbiesWrapper label', { hasText: name });
  }

  /** @param {{day: number, month: number, year: number}} date  month is 1-12 */
  async pickDateOfBirth({ day, month, year }) {
    await this.dateOfBirth.click();
    await this.monthSelect.selectOption(String(month - 1));
    await this.yearSelect.selectOption(String(year));
    const dd = String(day).padStart(3, '0');
    await this.datePicker.locator(`.react-datepicker__day--${dd}:not(.react-datepicker__day--outside-month)`).click();
  }

  async addSubject(subject) {
    await this.subjectsInput.fill(subject);
    await this.page.locator('.subjects-auto-complete__option', { hasText: subject }).first().click();
  }

  async selectState(name) {
    await this.state.click();
    await this.state.getByText(name, { exact: true }).click();
  }

  async selectCity(name) {
    await this.city.click();
    await this.city.getByText(name, { exact: true }).click();
  }

  /**
   * Fill the whole registration form. Every field is optional.
   * @param {object} s student data, see test-data/students.js
   */
  async fillForm(s) {
    if (s.firstName) await this.firstName.fill(s.firstName);
    if (s.lastName) await this.lastName.fill(s.lastName);
    if (s.email) await this.email.fill(s.email);
    if (s.gender) await this.selectGender(s.gender);
    if (s.mobile) await this.mobile.fill(s.mobile);
    if (s.dateOfBirth) await this.pickDateOfBirth(s.dateOfBirth);
    for (const subject of s.subjects || []) await this.addSubject(subject);
    for (const hobby of s.hobbies || []) await this.hobby(hobby).click();
    if (s.picture) await this.picture.setInputFiles(s.picture);
    if (s.currentAddress) await this.currentAddress.fill(s.currentAddress);
    if (s.state) await this.selectState(s.state);
    if (s.city) await this.selectCity(s.city);
  }

  async submit() {
    await this.submitButton.click();
  }

  /** Value shown in the "Thanks for submitting" modal for a given label. */
  resultValue(label) {
    return this.resultModal.locator('tr', { has: this.page.locator(`td:text-is("${label}")`) }).locator('td').nth(1);
  }

  /** "15 May,1995" - the format the result modal uses. */
  static formatDob({ day, month, year }) {
    return `${String(day).padStart(2, '0')} ${MONTHS[month - 1]},${year}`;
  }
}

module.exports = { PracticeFormPage };
