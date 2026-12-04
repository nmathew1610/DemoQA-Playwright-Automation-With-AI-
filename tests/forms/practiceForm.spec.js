const { test, expect } = require('../../fixtures/pages');
const { PracticeFormPage } = require('../../pages/forms/PracticeFormPage');
const { fullStudent, minimalStudent, statesAndCities } = require('../../test-data/students');
const { todayInBrowser } = require('../../utils/dataFactory');

const SHORT_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
/** Built-in validation state of a form field (true = valid). */
const isValid = (field) => field.evaluate((e) => e.checkValidity());

test.describe('Forms › Practice Form', () => {
  test('submit with every field and verify the summary @smoke', async ({ practiceFormPage: form }) => {
    const s = fullStudent;
    await form.fillForm(s);
    await form.submit();

    await expect(form.resultTitle).toHaveText('Thanks for submitting the form');
    const expected = {
      'Student Name': `${s.firstName} ${s.lastName}`,
      'Student Email': s.email,
      Gender: s.gender,
      Mobile: s.mobile,
      'Date of Birth': PracticeFormPage.formatDob(s.dateOfBirth),
      Subjects: s.subjects.join(', '),
      Hobbies: s.hobbies.join(', '),
      Picture: s.pictureName,
      Address: s.currentAddress,
      'State and City': `${s.state} ${s.city}`,
    };
    for (const [label, value] of Object.entries(expected)) {
      await expect(form.resultValue(label), label).toHaveText(value);
    }

    await form.closeModalButton.click();
    await expect(form.resultModal).toBeHidden();
  });

  test('submit with only the mandatory fields', async ({ practiceFormPage: form }) => {
    await form.fillForm(minimalStudent);
    await form.submit();
    await expect(form.resultTitle).toBeVisible();
    await expect(form.resultValue('Student Name')).toHaveText('Min Imal');
    await expect(form.resultValue('Gender')).toHaveText('Male');
    await expect(form.resultValue('Mobile')).toHaveText('1234567890');
    await expect(form.resultValue('Student Email')).toHaveText('');
  });

  test('empty submit highlights the mandatory fields', async ({ practiceFormPage: form }) => {
    await form.submit();
    await expect(form.form).toHaveClass(/was-validated/);
    await expect(form.resultModal).toBeHidden();
    for (const field of [form.firstName, form.lastName, form.mobile]) {
      expect(await isValid(field), await field.getAttribute('id')).toBe(false);
    }
    expect(await isValid(form.email), 'email is optional').toBe(true);
  });

  test('mobile number must be 10 digits', async ({ practiceFormPage: form }) => {
    await form.fillForm({ ...minimalStudent, mobile: '12345' });
    await form.submit();
    await expect(form.resultModal).toBeHidden();
    expect(await isValid(form.mobile)).toBe(false);
  });

  test('mobile number accepts at most 10 characters', async ({ practiceFormPage: form }) => {
    await form.mobile.fill('123456789012345');
    await expect(form.mobile).toHaveValue('1234567890');
  });

  test('an invalid email blocks submission', async ({ practiceFormPage: form }) => {
    await form.fillForm({ ...minimalStudent, email: 'nivi@' });
    await form.submit();
    await expect(form.resultModal).toBeHidden();
    expect(await isValid(form.email)).toBe(false);
  });

  test('gender is single-choice', async ({ practiceFormPage: form }) => {
    await form.selectGender('Male');
    await form.selectGender('Other');
    await expect(form.gender('Other')).toBeChecked();
    await expect(form.gender('Male')).not.toBeChecked();
  });

  test('date of birth defaults to today', async ({ practiceFormPage: form, page }) => {
    // Built by hand: toLocaleDateString('en-GB') gives "Sept", but the site shows "Sep".
    const { day, month, year } = await todayInBrowser(page);
    await expect(form.dateOfBirth).toHaveValue(`${String(day).padStart(2, '0')} ${SHORT_MONTHS[month - 1]} ${year}`);
  });

  test('subjects can be added and removed', async ({ practiceFormPage: form, page }) => {
    await form.addSubject('Maths');
    await form.addSubject('Physics');
    await expect(form.subjectChips).toHaveText(['Maths', 'Physics']);
    await page.locator('.subjects-auto-complete__multi-value', { hasText: 'Maths' })
      .locator('.subjects-auto-complete__multi-value__remove').click();
    await expect(form.subjectChips).toHaveText(['Physics']);
  });

  test('city is disabled until a state is chosen', async ({ practiceFormPage: form }) => {
    await expect(form.city.locator('input')).toBeDisabled();
    await form.selectState('Haryana');
    await expect(form.city.locator('input')).toBeEnabled();
  });

  for (const [state, cities] of Object.entries(statesAndCities)) {
    test(`state "${state}" offers its cities`, async ({ practiceFormPage: form }) => {
      await form.selectState(state);
      await form.city.click();
      await expect(form.city.locator('[class*="-option"]')).toHaveText(cities);
    });
  }
});
