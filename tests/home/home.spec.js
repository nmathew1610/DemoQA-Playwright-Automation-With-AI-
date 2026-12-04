const { test, expect } = require('../../fixtures/pages');
const { HomePage } = require('../../pages/HomePage');

test.describe('Home page', () => {
  test('loads with title, logo and footer @smoke', async ({ homePage, page }) => {
    await expect(page).toHaveTitle('DEMOQA');
    await expect(homePage.banner).toBeVisible();
    await expect(homePage.footer).toHaveText('© 2013-2020 TOOLSQA.COM | ALL RIGHTS RESERVED.');
  });

  test('shows the six category cards in order @smoke', async ({ homePage }) => {
    await expect(homePage.cards).toHaveText(HomePage.SECTIONS);
  });

  const routes = {
    Elements: '/elements',
    Forms: '/forms',
    'Alerts, Frame & Windows': '/alertsWindows',
    Widgets: '/widgets',
    Interactions: '/interaction',
    'Book Store Application': '/books',
  };

  for (const [section, path] of Object.entries(routes)) {
    test(`card "${section}" opens its section`, async ({ homePage, page }) => {
      await homePage.card(section).click();
      await expect(page).toHaveURL(new RegExp(`${path}$`));
      await expect(page.locator('.element-group .header-text', { hasText: section })).toBeVisible();
    });
  }

  test('logo takes the user back to the home page', async ({ homePage, page }) => {
    await homePage.card('Widgets').click();
    await page.locator('header a').click();
    await expect(homePage.cards).toHaveCount(6);
  });
});
