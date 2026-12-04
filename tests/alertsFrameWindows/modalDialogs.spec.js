const { test, expect } = require('../../fixtures/pages');

test.describe('Alerts, Frame & Windows › Modal Dialogs', () => {
  test('small modal opens and closes with its Close button @smoke', async ({ modalDialogsPage: p }) => {
    await p.smallModalButton.click();
    await expect(p.modalTitle).toHaveText('Small Modal');
    await expect(p.modalBody).toHaveText('This is a small modal. It has very less content');
    await p.closeSmallButton.click();
    await expect(p.modal).toBeHidden();
  });

  test('large modal opens and closes with its Close button', async ({ modalDialogsPage: p }) => {
    await p.largeModalButton.click();
    await expect(p.modalTitle).toHaveText('Large Modal');
    await expect(p.modalBody).toContainText('Lorem Ipsum is simply dummy text');
    await p.closeLargeButton.click();
    await expect(p.modal).toBeHidden();
  });

  test('modal closes with the × button', async ({ modalDialogsPage: p }) => {
    await p.smallModalButton.click();
    await p.headerCloseButton.click();
    await expect(p.modal).toBeHidden();
  });

  test('modal closes with the Escape key', async ({ modalDialogsPage: p, page }) => {
    await p.largeModalButton.click();
    await expect(p.modal).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(p.modal).toBeHidden();
  });
});
