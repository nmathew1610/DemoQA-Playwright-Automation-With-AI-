const { test, expect } = require('../../fixtures/pages');
const { webTableRecord } = require('../../utils/dataFactory');

test.describe('Elements › Web Tables', () => {
  test('shows the default columns and records', async ({ webTablesPage: wt }) => {
    await expect(wt.headers).toHaveText(['First Name', 'Last Name', 'Age', 'Email', 'Salary', 'Department', 'Action']);
    await expect(wt.rows).toHaveCount(3);
    expect(await wt.cellTexts(wt.row('cierra@example.com'))).toEqual(
      expect.arrayContaining(['Cierra', 'Vega', '39', 'cierra@example.com', '10000', 'Insurance']),
    );
  });

  test('add a new record @smoke', async ({ webTablesPage: wt }) => {
    const record = webTableRecord();
    await wt.addRecord(record);
    await expect(wt.modal).toBeHidden();
    await expect(wt.rows).toHaveCount(4);
    expect(await wt.cellTexts(wt.row(record.email))).toEqual(
      expect.arrayContaining([record.firstName, record.lastName, record.age, record.email, record.salary, record.department]),
    );
  });

  test('edit an existing record', async ({ webTablesPage: wt }) => {
    await wt.editRecord('alden@example.com', { salary: '99999', department: 'Engineering' });
    const row = wt.row('alden@example.com');
    await expect(row).toContainText('99999');
    await expect(row).toContainText('Engineering');
  });

  test('delete a record', async ({ webTablesPage: wt }) => {
    await wt.deleteRecord('kierra@example.com');
    await expect(wt.row('kierra@example.com')).toHaveCount(0);
    await expect(wt.rows).toHaveCount(2);
  });

  test('search filters the rows', async ({ webTablesPage: wt }) => {
    await wt.search('Compliance');
    await expect(wt.rows).toHaveCount(1);
    await expect(wt.rows.first()).toContainText('Alden');

    await wt.search('no-such-person');
    await expect(wt.rows).toHaveCount(0);
    await expect(wt.noData).toHaveText('No rows found');

    await wt.search('');
    await expect(wt.rows).toHaveCount(3);
  });

  test('registration form rejects an empty submit', async ({ webTablesPage: wt }) => {
    await wt.addButton.click();
    await wt.submitButton.click();
    await expect(wt.registrationForm).toHaveClass(/was-validated/);
    await expect(wt.modal).toBeVisible();
    await expect(wt.rows).toHaveCount(3);
  });

  test('registration form rejects invalid email and non-numeric age', async ({ webTablesPage: wt }) => {
    await wt.addButton.click();
    await wt.fillForm(webTableRecord({ email: 'bad-email', age: 'abc' }));
    await wt.submitButton.click();
    await expect(wt.modal).toBeVisible();
    expect(await wt.form.email.evaluate((e) => e.checkValidity())).toBe(false);
    expect(await wt.form.age.evaluate((e) => e.checkValidity())).toBe(false);
  });

  test('sorting by Age orders the rows', async ({ webTablesPage: wt, page }) => {
    await page.locator('.rt-th', { hasText: 'Age' }).click();
    const ages = await wt.rows.locator('.rt-td:nth-child(3)').allInnerTexts();
    expect(ages.map(Number)).toEqual([29, 39, 45]);
  });
});
