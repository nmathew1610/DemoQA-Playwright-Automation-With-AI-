const { expect } = require('@playwright/test');

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * Base class for every page object.
 *
 * The site is a single-page app whose server returns 404 for any URL other than "/",
 * so pages cannot be opened by URL. Instead we load the home page, click the section
 * card, then click the item in the left-hand menu - exactly like a real user.
 */
class BasePage {
  /** Section card on the home page, e.g. "Elements". Override in subclasses. */
  static section = '';
  /** Item in the left menu, e.g. "Text Box". Override in subclasses. */
  static menuItem = '';
  /** URL path the app routes to, e.g. "/text-box". Override in subclasses. */
  static path = '';

  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.heading = page.locator('h1');
  }

  async openSection(section) {
    await this.page.goto('/');
    await this.page.locator('.card', { hasText: section }).click();
  }

  async clickMenuItem(section, item) {
    const group = this.page
      .locator('.element-group')
      .filter({ has: this.page.locator('.header-text', { hasText: section }) });
    await group
      .locator('li')
      .filter({ hasText: new RegExp(`^${escapeRegex(item)}$`) })
      .click();
  }

  /** Open this page object's page via home -> section card -> left menu. */
  async open() {
    const { section, menuItem, path } = /** @type {typeof BasePage} */ (this.constructor);
    await this.openSection(section);
    await this.clickMenuItem(section, menuItem);
    if (path) await expect(this.page).toHaveURL(new RegExp(`${escapeRegex(path)}$`));
  }
}

module.exports = { BasePage, escapeRegex };
