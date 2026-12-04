const { BasePage } = require('../BasePage');

class BrokenLinksPage extends BasePage {
  static section = 'Elements';
  static menuItem = 'Broken Links - Images';
  static path = '/broken';

  constructor(page) {
    super(page);
    const content = page.locator('.col-12.mt-4.col-md-6');
    this.validImage = content.locator('p:text-is("Valid image") + img');
    this.brokenImage = content.locator('p:text-is("Broken image") + img');
    this.validLink = page.getByRole('link', { name: 'Click Here for Valid Link' });
    this.brokenLink = page.getByRole('link', { name: 'Click Here for Broken Link' });
  }

  /** naturalWidth is 0 when the browser could not load the image. */
  async naturalWidth(img) {
    await img.evaluate((el) => (el.complete ? null : new Promise((r) => { el.onload = el.onerror = r; })));
    return img.evaluate((el) => el.naturalWidth);
  }
}

module.exports = { BrokenLinksPage };
