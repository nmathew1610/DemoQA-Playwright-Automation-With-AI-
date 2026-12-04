const { test, expect } = require('../../fixtures/pages');
const { isMissing } = require('../../utils/backend');

test.describe('Book Store › Login', () => {
  test('login form is displayed @smoke', async ({ loginPage: p, page }) => {
    await expect(page.locator('h2')).toHaveText('Welcome,');
    await expect(page.locator('h5', { hasText: 'Login in Book Store' })).toBeVisible();
    await expect(p.userName).toBeVisible();
    await expect(p.password).toHaveAttribute('type', 'password');
    await expect(p.loginButton).toBeEnabled();
    await expect(p.newUserButton).toBeEnabled();
  });

  test('empty login marks both fields invalid', async ({ loginPage: p }) => {
    await p.loginButton.click();
    await expect(p.userName).toHaveClass(/is-invalid/);
    await expect(p.password).toHaveClass(/is-invalid/);
  });

  test('missing password marks only the password invalid', async ({ loginPage: p }) => {
    await p.userName.fill('someone');
    await p.loginButton.click();
    await expect(p.password).toHaveClass(/is-invalid/);
    await expect(p.userName).not.toHaveClass(/is-invalid/);
  });

  test('"New User" opens the registration page', async ({ loginPage: p, page }) => {
    await p.newUserButton.click();
    await expect(page).toHaveURL(/\/register$/);
    await expect(page.locator('h4', { hasText: 'Register to Book Store' })).toBeVisible();
  });

  test('submitting credentials calls the login API', async ({ loginPage: p, page }) => {
    const [request] = await Promise.all([
      page.waitForRequest((r) => r.url().endsWith('/Account/v1/GenerateToken') && r.method() === 'POST'),
      p.login('no_such_user_123', 'Wrong@Pass1'),
    ]);
    expect(request.postDataJSON()).toEqual(expect.objectContaining({ userName: 'no_such_user_123', password: 'Wrong@Pass1' }));
  });

  // KNOWN BUG on this deployment: POST /Account/v1/GenerateToken returns 404 and the page hangs on "Loading...".
  test('invalid credentials show "Invalid username or password!" @known-bug', async ({ loginPage: p, request }) => {
    test.fail(await isMissing(request, '/Account/v1/GenerateToken'), 'Account API (/Account/v1/*) is not deployed - returns 404');
    await p.login('no_such_user_123', 'Wrong@Pass1');
    await expect(p.output).toHaveText('Invalid username or password!', { timeout: 8_000 });
  });
});
