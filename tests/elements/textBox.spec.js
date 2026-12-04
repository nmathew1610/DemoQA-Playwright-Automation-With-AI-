const { test, expect } = require('../../fixtures/pages');

test.describe('Elements › Text Box', () => {
  test('submitting all fields shows them in the output @smoke', async ({ textBoxPage: tb }) => {
    const data = {
      fullName: 'Nivi Mathew',
      email: 'nivi@example.com',
      currentAddress: '12 Current Street',
      permanentAddress: '34 Permanent Road',
    };
    await tb.fillForm(data);
    await tb.submit();

    await expect(tb.outputName).toHaveText(`Name:${data.fullName}`);
    await expect(tb.outputEmail).toHaveText(`Email:${data.email}`);
    await expect(tb.outputCurrentAddress).toContainText(data.currentAddress);
    await expect(tb.outputPermanentAddress).toContainText(data.permanentAddress);
  });

  test('only filled fields appear in the output', async ({ textBoxPage: tb }) => {
    await tb.fillForm({ fullName: 'Only Name' });
    await tb.submit();
    await expect(tb.outputName).toHaveText('Name:Only Name');
    await expect(tb.outputEmail).toHaveCount(0);
  });

  test('an invalid email is flagged and not submitted', async ({ textBoxPage: tb }) => {
    await tb.fillForm({ fullName: 'Bad Email', email: 'not-an-email' });
    await tb.submit();
    await expect(tb.email).toHaveClass(/field-error/);
    await expect(tb.outputName).toHaveCount(0);
  });

  test('empty submit shows no output', async ({ textBoxPage: tb }) => {
    await tb.submit();
    await expect(tb.output.locator('p')).toHaveCount(0);
  });
});
