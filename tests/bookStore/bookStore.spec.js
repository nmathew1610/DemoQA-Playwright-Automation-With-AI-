const { test, expect } = require('../../fixtures/pages');
const { isMissing, isSwaggerMissing } = require('../../utils/backend');

test.describe('Book Store › Profile', () => {
  test('profile asks a logged-out user to log in @smoke', async ({ profilePage: p }) => {
    await expect(p.notLoggedInMessage).toContainText('Currently you are not logged into the Book Store application');
    await expect(p.loginLink).toHaveAttribute('href', '/login');
    await expect(p.registerLink).toHaveAttribute('href', '/register');
  });

  test('login link on the profile opens the login page', async ({ profilePage: p, page }) => {
    await p.loginLink.click();
    await expect(page).toHaveURL(/\/login$/);
    await expect(page.locator('#login')).toBeVisible();
  });
});

test.describe('Book Store › Book Store API', () => {
  // KNOWN BUG on this deployment: /swagger serves an empty page, without the Swagger UI.
  test('menu item opens the Swagger documentation @known-bug', async ({ bookStoreApiPage, page, request }) => {
    test.fail(await isSwaggerMissing(request), '/swagger does not contain the Swagger UI');
    await expect(page.locator('.swagger-ui')).toBeVisible({ timeout: 8_000 });
    await expect(page.locator('.swagger-ui .opblock').first()).toBeVisible();
  });
});

test.describe('Book Store › Books', () => {
  test('book list page renders from the menu', async ({ bookStorePage: p }) => {
    // Either still loading (backend missing) or showing the list: both prove the page component rendered.
    await expect(p.loading.or(p.searchBox)).toBeVisible();
  });

  // KNOWN BUG on this deployment: GET /BookStore/v1/Books returns 404, so the page shows "Loading..." forever.
  test('book list shows the books with a search box @known-bug', async ({ bookStorePage: p, request }) => {
    test.fail(await isMissing(request, '/BookStore/v1/Books'), 'BookStore API (/BookStore/v1/Books) is not deployed - returns 404');
    await expect(p.loading).toBeHidden({ timeout: 8_000 });
    await expect(p.searchBox).toBeVisible();
    await expect(p.bookRows).not.toHaveCount(0);
  });
});
