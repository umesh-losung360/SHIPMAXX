import { expect, test as setup } from '../fixtures/playwright-test';
import { LoginPage } from '../pages/LoginPage';

const authFile = 'playwright/.auth/user.json';

setup('authenticate once', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.loginWithPhoneOrEmail();
  await loginPage.enterOTP();

  // expect() lets the popup handler run; waitFor() does not, and an open popup hides this heading.
  await expect(page.getByRole('heading', { name: 'Welcome back, Amarjit!' })).toBeVisible({ timeout: 30000 });
  await page.context().storageState({ path: authFile });
});
