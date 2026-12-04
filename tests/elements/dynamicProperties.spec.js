const { test, expect } = require('../../fixtures/pages');

test.describe('Elements › Dynamic Properties', () => {
  test('text with a random id is found by its text', async ({ dynamicPropertiesPage: p }) => {
    await expect(p.randomIdText).toBeVisible();
  });

  test('button becomes enabled after 5 seconds', async ({ dynamicPropertiesPage: p }) => {
    await expect(p.enableAfterButton).toBeDisabled();
    await expect(p.enableAfterButton).toBeEnabled({ timeout: 8_000 });
  });

  test('button changes colour after 5 seconds', async ({ dynamicPropertiesPage: p }) => {
    await expect(p.colorChangeButton).not.toHaveClass(/text-danger/);
    await expect(p.colorChangeButton).toHaveClass(/text-danger/, { timeout: 8_000 });
    await expect(p.colorChangeButton).toHaveCSS('color', 'rgb(220, 53, 69)');
  });

  test('button appears after 5 seconds', async ({ dynamicPropertiesPage: p }) => {
    await expect(p.visibleAfterButton).toBeHidden();
    await expect(p.visibleAfterButton).toBeVisible({ timeout: 8_000 });
  });
});
