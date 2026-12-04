const { test, expect } = require('../../fixtures/pages');

test.describe('Elements › Radio Button', () => {
  test('selecting "Yes" shows the result @smoke', async ({ radioButtonPage: rb }) => {
    await rb.select('Yes');
    await expect(rb.yes).toBeChecked();
    await expect(rb.result).toHaveText('Yes');
  });

  test('selecting "Impressive" replaces the previous choice', async ({ radioButtonPage: rb }) => {
    await rb.select('Yes');
    await rb.select('Impressive');
    await expect(rb.impressive).toBeChecked();
    await expect(rb.yes).not.toBeChecked();
    await expect(rb.result).toHaveText('Impressive');
  });

  test('"No" is disabled', async ({ radioButtonPage: rb }) => {
    await expect(rb.no).toBeDisabled();
  });

  test('nothing is selected initially', async ({ radioButtonPage: rb }) => {
    await expect(rb.yes).not.toBeChecked();
    await expect(rb.impressive).not.toBeChecked();
    await expect(rb.result).toHaveCount(0);
  });
});
