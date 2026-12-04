const { test, expect } = require('../../fixtures/pages');

test.describe('Widgets › Menu', () => {
  test('main items are visible, sub items hidden', async ({ menuPage: p }) => {
    for (const item of ['Main Item 1', 'Main Item 2', 'Main Item 3']) await expect(p.item(item)).toBeVisible();
    await expect(p.item('SUB SUB LIST »')).toBeHidden();
  });

  test('hover opens the sub menu and the sub-sub menu @smoke', async ({ menuPage: p }) => {
    await p.item('Main Item 2').hover();
    await expect(p.nav.getByRole('link', { name: 'Sub Item', exact: true })).toHaveCount(2);
    await expect(p.item('SUB SUB LIST »')).toBeVisible();
    await expect(p.item('Sub Sub Item 1')).toBeHidden();

    await p.item('SUB SUB LIST »').hover();
    await expect(p.item('Sub Sub Item 1')).toBeVisible();
    await expect(p.item('Sub Sub Item 2')).toBeVisible();
  });

  test('sub menu closes when the mouse leaves', async ({ menuPage: p, page }) => {
    await p.item('Main Item 2').hover();
    await expect(p.item('SUB SUB LIST »')).toBeVisible();
    await page.locator('h1').hover();
    await expect(p.item('SUB SUB LIST »')).toBeHidden();
  });
});
