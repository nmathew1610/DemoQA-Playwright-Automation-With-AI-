const { test, expect } = require('../../fixtures/pages');

test.describe('Alerts, Frame & Windows › Browser Windows', () => {
  test('"New Tab" opens the sample page @smoke', async ({ browserWindowsPage: p }) => {
    const tab = await p.openPopup(p.newTabButton);
    await expect(tab).toHaveURL(/\/sample$/);
    await expect(tab.locator('#sampleHeading')).toHaveText('This is a sample page');
    await tab.close();
    await expect(p.newTabButton).toBeVisible(); // still on the original page
  });

  test('"New Window" opens the sample page', async ({ browserWindowsPage: p }) => {
    const win = await p.openPopup(p.newWindowButton);
    await expect(win.locator('#sampleHeading')).toHaveText('This is a sample page');
    await win.close();
  });

  test('"New Window Message" opens a window with a message', async ({ browserWindowsPage: p }) => {
    const win = await p.openPopup(p.newWindowMessageButton);
    await expect(win.locator('body')).toContainText('Knowledge increases by sharing but not by saving');
    await win.close();
  });

  test('can switch between several open tabs', async ({ browserWindowsPage: p, context }) => {
    const tab1 = await p.openPopup(p.newTabButton);
    const tab2 = await p.openPopup(p.newWindowButton);
    expect(context.pages()).toHaveLength(3);
    await tab1.bringToFront();
    await expect(tab1.locator('#sampleHeading')).toBeVisible();
    await tab2.close();
    await tab1.close();
    expect(context.pages()).toHaveLength(1);
  });
});
