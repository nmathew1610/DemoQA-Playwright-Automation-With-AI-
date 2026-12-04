const { BasePage } = require('../BasePage');

class DatePickerPage extends BasePage {
  static section = 'Widgets';
  static menuItem = 'Date Picker';
  static path = '/date-picker';

  constructor(page) {
    super(page);
    this.dateInput = page.locator('#datePickerMonthYearInput');
    this.dateTimeInput = page.locator('#dateAndTimePickerInput');
    this.calendar = page.locator('.react-datepicker');
    this.monthSelect = page.locator('.react-datepicker__month-select');
    this.yearSelect = page.locator('.react-datepicker__year-select');
  }

  /** Replace the input's text and confirm with Enter. */
  async typeDate(input, value) {
    await input.click();
    await input.press('ControlOrMeta+a');
    await input.pressSequentially(value);
    await input.press('Enter');
  }

  /** Pick a date with the calendar dropdowns. month is 1-12. */
  async pickDate({ day, month, year }) {
    await this.dateInput.click();
    await this.monthSelect.selectOption(String(month - 1));
    await this.yearSelect.selectOption(String(year));
    const dd = String(day).padStart(3, '0');
    await this.calendar.locator(`.react-datepicker__day--${dd}:not(.react-datepicker__day--outside-month)`).click();
  }
}

module.exports = { DatePickerPage };
