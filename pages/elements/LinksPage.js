const { BasePage } = require('../BasePage');

class LinksPage extends BasePage {
  static section = 'Elements';
  static menuItem = 'Links';
  static path = '/links';

  /** Link id -> the HTTP status and text the link is meant to trigger. */
  static API_LINKS = [
    { id: 'created', label: 'Created', status: 201, statusText: 'Created' },
    { id: 'no-content', label: 'No Content', status: 204, statusText: 'No Content' },
    { id: 'moved', label: 'Moved', status: 301, statusText: 'Moved Permanently' },
    { id: 'bad-request', label: 'Bad Request', status: 400, statusText: 'Bad Request' },
    { id: 'unauthorized', label: 'Unauthorized', status: 401, statusText: 'Unauthorized' },
    { id: 'forbidden', label: 'Forbidden', status: 403, statusText: 'Forbidden' },
    { id: 'invalid-url', label: 'Not Found', status: 404, statusText: 'Not Found' },
  ];

  constructor(page) {
    super(page);
    this.simpleLink = page.locator('#simpleLink');
    this.dynamicLink = page.locator('#dynamicLink');
    this.linkResponse = page.locator('#linkResponse');
  }

  apiLink(id) {
    return this.page.locator(`#${id}`);
  }

  /** Click a link that opens a new tab and return the new page. */
  async openInNewTab(link) {
    const [newPage] = await Promise.all([this.page.context().waitForEvent('page'), link.click()]);
    await newPage.waitForLoadState();
    return newPage;
  }

  /** Click an API link and return the network response it triggered. */
  async clickApiLink(id) {
    const [response] = await Promise.all([
      this.page.waitForResponse((r) => r.url().endsWith(`/${id}`)),
      this.apiLink(id).click(),
    ]);
    return response;
  }
}

module.exports = { LinksPage };
