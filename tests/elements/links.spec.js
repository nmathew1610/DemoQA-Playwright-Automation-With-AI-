const { test, expect } = require('../../fixtures/pages');
const { LinksPage } = require('../../pages/elements/LinksPage');
const { isMissing } = require('../../utils/backend');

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

  // UI check only: the message must match the real response, whatever the server returns.
  // Whether each status is the right one is checked by the per-link tests below.
  test('the response message matches the HTTP status the server returned', async ({ linksPage }) => {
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
  // Expected to fail only while the endpoint really returns 404 (except "Not Found", where 404 is correct).
  for (const { id, label, status, statusText } of LinksPage.API_LINKS) {
    const tag = status === 404 ? '' : ' @known-bug';
    test(`"${label}" link returns ${status} ${statusText}${tag}`, async ({ linksPage, request }) => {
      if (status !== 404 && (await isMissing(request, `/${id}`))) {
        test.fail(true, 'Backend for the Links API calls is not deployed (every call returns 404)');
        test.info().annotations.push({ type: 'issue', description: `GET /${id} returns 404 instead of ${status}` });
      }
      const response = await linksPage.clickApiLink(id);
      expect(response.status()).toBe(status);
      await expect(linksPage.linkResponse).toContainText(`staus ${status}`);
    });
  }
});
