const { test, expect } = require('../../fixtures/pages');
const { isMissing } = require('../../utils/backend');

/**
 * API-level checks with Playwright's `request` fixture - no browser needed.
 */
test.describe('API › site and static resources', () => {
  test('home page responds with HTML @smoke', async ({ request }) => {
    const res = await request.get('/');
    expect(res.status()).toBe(200);
    expect(res.headers()['content-type']).toContain('text/html');
    expect(await res.text()).toContain('<title>DEMOQA</title>');
  });

  test('app bundle and stylesheet are served', async ({ request }) => {
    for (const path of ['/static/js/bundle.js', '/static/css/main.css']) {
      const res = await request.get(path);
      expect(res.status(), path).toBe(200);
    }
  });

  test('sample page used by frames and windows is served', async ({ request }) => {
    const res = await request.get('/sample');
    expect(res.status()).toBe(200);
    expect(await res.text()).toContain('This is a sample page');
  });

  test('images on the Broken Links page', async ({ request }) => {
    expect((await request.get('/static/images/Toolsqa.jpg')).status()).toBe(200);
    expect((await request.get('/images/Toolsqa_1.jpg')).status()).toBe(404);
  });

  test('unknown routes return 404', async ({ request }) => {
    expect((await request.get('/this-page-does-not-exist')).status()).toBe(404);
  });

  test('home page responds within 5 seconds', async ({ request }) => {
    await request.get('/'); // warm-up: an Azure cold start should not count
    const start = Date.now();
    const res = await request.get('/');
    expect(Date.now() - start).toBeLessThan(5_000);
    expect(res.status()).toBe(200);
  });
});

/**
 * The Book Store REST API (same contract as the public ToolsQA one).
 * KNOWN BUG: this deployment has no backend, so every endpoint returns 404.
 * Each test is expected to fail only while its endpoint really returns 404; once the
 * backend is deployed the probe turns false and the test must pass for real.
 */
test.describe('API › Book Store @known-bug', () => {
  /** Expect this test to fail only while `path` returns 404. */
  const failWhileMissing = async (request, path) => test.fail(await isMissing(request, path), `${path} is not deployed (404)`);

  test('GET /BookStore/v1/Books returns the list of books', async ({ request }) => {
    await failWhileMissing(request, '/BookStore/v1/Books');
    const res = await request.get('/BookStore/v1/Books');
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(Array.isArray(body.books)).toBe(true);
    expect(body.books.length).toBeGreaterThan(0);
    expect(body.books[0]).toEqual(expect.objectContaining({ isbn: expect.any(String), title: expect.any(String) }));
  });

  test('GET /BookStore/v1/Book with an unknown ISBN returns 400', async ({ request }) => {
    await failWhileMissing(request, '/BookStore/v1/Book');
    const res = await request.get('/BookStore/v1/Book', { params: { ISBN: '0000000000' } });
    expect(res.status()).toBe(400);
  });

  test('POST /Account/v1/GenerateToken with bad credentials fails', async ({ request }) => {
    await failWhileMissing(request, '/Account/v1/GenerateToken');
    const res = await request.post('/Account/v1/GenerateToken', { data: { userName: 'no_such_user', password: 'Wrong@Pass1' } });
    expect(res.status()).toBe(200);
    expect((await res.json()).status).toBe('Failed');
  });

  test('POST /Account/v1/User rejects a weak password', async ({ request }) => {
    await failWhileMissing(request, '/Account/v1/User');
    const res = await request.post('/Account/v1/User', { data: { userName: `u${Date.now()}`, password: 'weak' } });
    expect(res.status()).toBe(400);
  });
});
