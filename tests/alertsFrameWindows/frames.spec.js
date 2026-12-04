const { test, expect } = require('../../fixtures/pages');
const { isMissing } = require('../../utils/backend');

test.describe('Alerts, Frame & Windows › Frames', () => {
  test('read the heading inside the big frame @smoke', async ({ framesPage: p }) => {
    await expect(p.bigFrame.locator('#sampleHeading')).toHaveText('This is a sample page');
  });

  test('read the heading inside the small frame', async ({ framesPage: p }) => {
    await expect(p.smallFrame.locator('#sampleHeading')).toHaveText('This is a sample page');
  });

  test('frames have the expected sizes', async ({ framesPage: p }) => {
    await expect(p.bigFrameElement).toHaveAttribute('width', '500px');
    await expect(p.bigFrameElement).toHaveAttribute('height', '350px');
    await expect(p.smallFrameElement).toHaveAttribute('width', '100px');
    await expect(p.smallFrameElement).toHaveAttribute('height', '100px');
  });

  test('main page content stays reachable after working in a frame', async ({ framesPage: p, page }) => {
    await expect(p.bigFrame.locator('#sampleHeading')).toBeVisible();
    await expect(page.locator('h1')).toHaveText('Frames');
  });
});

test.describe('Alerts, Frame & Windows › Nested Frames', () => {
  test('page has a parent iframe', async ({ nestedFramesPage: p, page }) => {
    await expect(page.locator('h1')).toHaveText('Nested Frames');
    await expect(page.locator('#frame1')).toHaveAttribute('src', '/sampleiframe');
  });

  // KNOWN BUG on this deployment: /sampleiframe returns 404, so the nested frames never render.
  test('parent frame shows "Parent frame" and child frame shows "Child Iframe" @known-bug', async ({ nestedFramesPage: p, request }) => {
    test.fail(await isMissing(request, '/sampleiframe'), '/sampleiframe returns 404 on this deployment');
    await expect(p.parentFrame.locator('body')).toContainText('Parent frame', { timeout: 5_000 });
    await expect(p.childFrame.locator('body')).toHaveText('Child Iframe', { timeout: 5_000 });
  });
});
