const { test, expect } = require('../../fixtures/pages');
const { LinksPage } = require('../../pages/elements/LinksPage');

test.describe('Elements › Links', () => {
  test('"Home" opens the home page in a new tab @smoke', async ({ linksPage }) => {
    const newTab = await linksPage.openInNewTab(linksPage.simpleLink);
    await expect(newTab).toHaveTitle('DEMOQA');
    await expect(newTab.locator('.category-cards .card')).toHaveCount(6);
    await newTab.close();
  });

  test('the dynamic "Home…" link also opens the home page in a new tab', async ({ linksPage }) => {
    await expect(linksPage.dynamicLink).toHaveText(/^Home\w+$/);
    const newTab = await linksPage.openInNewTab(linksPage.dynamicLink);
    await expect(newTab).toHaveTitle('DEMOQA');
    await newTab.close();
  });

  test('API links report the HTTP status the server actually returned', async ({ linksPage }) => {
    for (const { id, label } of LinksPage.API_LINKS) {
      await test.step(label, async () => {
        const response = await linksPage.clickApiLink(id);
        await expect(linksPage.linkResponse).toHaveText(
          `Link has responded with staus ${response.status()} and status text ${response.statusText()}`,
        );
      });
    }
  });

  // KNOWN BUG on this deployment: every API link endpoint returns 404 because the backend is missing.
  // test.fail() keeps the suite green while the bug exists, and turns red once it is fixed, so we notice.
  for (const { id, label, status, statusText } of LinksPage.API_LINKS) {
    test(`"${label}" link returns ${status} ${statusText} @known-bug`, async ({ linksPage }) => {
      test.fail(status !== 404, 'Backend for the Links API calls is not deployed (every call returns 404)');
      test.info().annotations.push({ type: 'issue', description: `GET /${id} returns 404 instead of ${status}` });
      const response = await linksPage.clickApiLink(id);
      expect(response.status()).toBe(status);
      await expect(linksPage.linkResponse).toContainText(`staus ${status}`);
    });
  }
});
