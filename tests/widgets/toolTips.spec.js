const { test, expect } = require('../../fixtures/pages');

test.describe('Widgets › Tool Tips', () => {
  test('hovering the button shows its tooltip @smoke', async ({ toolTipsPage: p }) => {
    await p.button.hover();
    await expect(p.tooltip).toHaveText('You hovered over the Button');
  });

  test('hovering the text field shows its tooltip', async ({ toolTipsPage: p }) => {
    await p.textField.hover();
    await expect(p.tooltip).toHaveText('You hovered over the text field');
  });

  test('hovering the "Contrary" link shows its tooltip', async ({ toolTipsPage: p }) => {
    await p.contraryLink.hover();
    await expect(p.tooltip).toHaveText('You hovered over the Contrary');
  });

  test('hovering the "1.10.32" link shows its tooltip', async ({ toolTipsPage: p }) => {
    await p.sectionLink.hover();
    await expect(p.tooltip).toHaveText('You hovered over the 1.10.32');
  });

  test('tooltip disappears when the mouse moves away', async ({ toolTipsPage: p, page }) => {
    await p.button.hover();
    await expect(p.tooltip).toBeVisible();
    await page.locator('h1').hover();
    await expect(p.tooltip).toBeHidden();
  });
});
