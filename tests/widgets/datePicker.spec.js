const { test, expect } = require('../../fixtures/pages');
const { todayInBrowser } = require('../../utils/dataFactory');

test.describe('Widgets › Date Picker', () => {
  test('defaults to today', async ({ datePickerPage: p, page }) => {
    const { day, month, year } = await todayInBrowser(page);
    const pad = (n) => String(n).padStart(2, '0');
    await expect(p.dateInput).toHaveValue(`${pad(month)}/${pad(day)}/${year}`);
  });

  test('pick a date with the calendar @smoke', async ({ datePickerPage: p }) => {
    await p.pickDate({ day: 20, month: 8, year: 2021 });
    await expect(p.dateInput).toHaveValue('08/20/2021');
    await expect(p.calendar).toBeHidden();
  });

  test('type a date', async ({ datePickerPage: p }) => {
    await p.typeDate(p.dateInput, '05/15/2020');
    await expect(p.dateInput).toHaveValue('05/15/2020');
  });

  test('type a date and time', async ({ datePickerPage: p }) => {
    await p.typeDate(p.dateTimeInput, 'March 3, 2023 10:30 AM');
    await expect(p.dateTimeInput).toHaveValue('March 3, 2023 10:30 AM');
  });

  test('choose a time from the time list', async ({ datePickerPage: p, page }) => {
    await p.dateTimeInput.click();
    await page.locator('.react-datepicker__time-list-item', { hasText: /^14:15$/ }).click();
    await expect(p.dateTimeInput).toHaveValue(/2:15 PM$/);
  });

  test('navigate months with the arrows', async ({ datePickerPage: p, page }) => {
    await p.pickDate({ day: 10, month: 1, year: 2022 });
    await p.dateInput.click();
    await page.getByRole('button', { name: 'Next Month' }).click();
    await p.calendar.locator('.react-datepicker__day--010:not(.react-datepicker__day--outside-month)').click();
    await expect(p.dateInput).toHaveValue('02/10/2022');
  });
});
