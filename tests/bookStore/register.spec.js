const { test, expect } = require('../../fixtures/pages');

test.describe('Book Store › Register', () => {
  test('registration form is displayed @smoke', async ({ registerPage: p, page }) => {
    await expect(page.locator('h4', { hasText: 'Register to Book Store' })).toBeVisible();
    for (const field of [p.firstName, p.lastName, p.userName, p.password]) await expect(field).toBeVisible();
    await expect(p.registerButton).toBeVisible();
  });

  test('empty submit marks every field invalid', async ({ registerPage: p }) => {
    await p.registerButton.click();
    for (const field of [p.firstName, p.lastName, p.userName, p.password]) {
      await expect(field).toHaveClass(/is-invalid/);
    }
  });

  test('"Back to Login" returns to the login page', async ({ registerPage: p, page }) => {
    await p.backToLoginButton.click();
    await expect(page).toHaveURL(/\/login$/);
    await expect(page.locator('#login')).toBeVisible();
  });

  test('password field hides its value', async ({ registerPage: p }) => {
    await expect(p.password).toHaveAttribute('type', 'password');
  });
});
