const { test, expect } = require('../../fixtures/pages');

test.describe('Elements › Broken Links - Images', () => {
  test('the valid image loads', async ({ brokenLinksPage: p }) => {
    await expect(p.validImage).toBeVisible();
    expect(await p.naturalWidth(p.validImage)).toBeGreaterThan(0);
  });

  test('the broken image does not load', async ({ brokenLinksPage: p, request }) => {
    expect(await p.naturalWidth(p.brokenImage)).toBe(0);
    const src = await p.brokenImage.getAttribute('src');
    const res = await request.get(src);
    expect(res.status()).toBe(404);
  });

  test('the valid link returns 200', async ({ brokenLinksPage: p, request }) => {
    const res = await request.get(await p.validLink.getAttribute('href'));
    expect(res.status()).toBe(200);
  });

  test('the broken link returns 500', async ({ brokenLinksPage: p, request }) => {
    const res = await request.get(await p.brokenLink.getAttribute('href'));
    expect(res.status()).toBe(500);
  });
});
