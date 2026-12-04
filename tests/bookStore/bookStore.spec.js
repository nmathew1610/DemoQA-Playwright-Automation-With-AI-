const { test, expect } = require('../../fixtures/pages');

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
  test('menu item opens the Swagger page', async ({ bookStoreApiPage, page }) => {
    await expect(page).toHaveURL(/\/swagger$/);
  });
});

test.describe('Book Store › Books', () => {
  test('book list page is reachable from the menu', async ({ bookStorePage, page }) => {
    await expect(page).toHaveURL(/\/books$/);
  });

  // KNOWN BUG on this deployment: GET /BookStore/v1/Books returns 404, so the page shows "Loading..." forever.
  test('book list shows the books with a search box @known-bug', async ({ bookStorePage: p }) => {
    test.fail(true, 'BookStore API (/BookStore/v1/Books) is not deployed - returns 404');
    await expect(p.loading).toBeHidden({ timeout: 8_000 });
    await expect(p.searchBox).toBeVisible();
    await expect(p.bookRows).not.toHaveCount(0);
  });
});
