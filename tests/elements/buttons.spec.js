const { test, expect } = require('../../fixtures/pages');

test.describe('Elements › Buttons', () => {
  test('double click @smoke', async ({ buttonsPage: b }) => {
    await b.doubleClickButton.dblclick();
    await expect(b.doubleClickMessage).toHaveText('You have done a double click');
  });

  test('right click', async ({ buttonsPage: b }) => {
    await b.rightClickButton.click({ button: 'right' });
    await expect(b.rightClickMessage).toHaveText('You have done a right click');
  });

  test('dynamic click', async ({ buttonsPage: b }) => {
    await b.dynamicClickButton.click();
    await expect(b.dynamicClickMessage).toHaveText('You have done a dynamic click');
  });

  test('a single click does not count as a double or right click', async ({ buttonsPage: b }) => {
    await b.doubleClickButton.click();
    await b.rightClickButton.click();
    await expect(b.doubleClickMessage).toHaveCount(0);
    await expect(b.rightClickMessage).toHaveCount(0);

    // Positive control: the same buttons do react to a real double and right click.
    await b.doubleClickButton.dblclick();
    await b.rightClickButton.click({ button: 'right' });
    await expect(b.doubleClickMessage).toBeVisible();
    await expect(b.rightClickMessage).toBeVisible();
  });
});
