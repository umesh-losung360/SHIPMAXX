# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: auth.setup.ts >> authenticate once
- Location: tests\auth.setup.ts:6:6

# Error details

```
Error: page.goto: Target page, context or browser has been closed
Call log:
  - navigating to "https://qa-2.sm-qa.shipmaxx.in/", waiting until "domcontentloaded"

```

# Test source

```ts
  1   | import { expect, Locator, Page } from '@playwright/test';
  2   | import { TEST_CREDENTIALS } from '../fixtures/testdata';
  3   | 
  4   | export class LoginPage {
  5   |   readonly page: Page;
  6   |   readonly continueWithGoogleButton: Locator;
  7   |   readonly phoneOrEmailInput: Locator;
  8   |   readonly getOtpButton: Locator;
  9   |   readonly otpInput: Locator;
  10  |   readonly otpSubmitButton: Locator;
  11  |   readonly termsText: Locator;
  12  |   readonly emailInput: Locator;
  13  |   readonly passwordInput: Locator;
  14  |   readonly loginButton: Locator;
  15  |   readonly forgotPasswordLink: Locator;
  16  |   readonly passwordToggleButton: Locator;
  17  |   readonly formError: Locator;
  18  | 
  19  |   constructor(page: Page) {
  20  |     this.page = page;
  21  |     this.continueWithGoogleButton = page.locator('button:has-text("Continue with Google")').first();
  22  |     this.phoneOrEmailInput = page.getByRole('textbox', { name: /(?:phone number or email|email or phone number)/i });
  23  |     this.getOtpButton = page.getByRole('button', { name: /^Get OTP$/i });
  24  |     this.otpInput = page.locator('input[placeholder*="OTP" i], input[placeholder*="Enter OTP" i], input[name*="otp" i], input[maxlength="6"]').first();
  25  |     this.otpSubmitButton = page.locator('button:has-text("Verify"), button:has-text("Submit"), button:has-text("Continue"), button[type="submit"]').last();
  26  |     this.emailInput = page.locator('input[type="email" i], input[name*="email" i], input[placeholder*="Email" i], input[placeholder*="Username" i], input[autocomplete="username" i]').first();
  27  |     this.passwordInput = page.locator('input[type="password" i], input[name*="password" i], input[placeholder*="Password" i], input[autocomplete="current-password" i]').first();
  28  |     this.loginButton = page.locator('button:has-text("Login"), button:has-text("Log in"), button:has-text("Sign in"), button[type="submit"]').first();
  29  |     this.forgotPasswordLink = page.locator('a:has-text("Forgot Password"), a:has-text("Forgot password"), a:has-text("Reset password"), button:has-text("Forgot Password")').first();
  30  |     this.passwordToggleButton = page.locator('button:has-text("Show"), button:has-text("Hide"), [aria-label*="password" i], [title*="password" i]').first();
  31  |     this.termsText = page.locator('text=/Terms & Conditions|Privacy Policy|Terms and Conditions/i').first();
  32  |     this.formError = page.locator('[role="alert"], .error, .error-message, [data-error], text=/invalid|required|email|password/i').first();
  33  |   }
  34  | 
  35  |   async goto() {
> 36  |     await this.page.goto('/', {
      |                     ^ Error: page.goto: Target page, context or browser has been closed
  37  |       waitUntil: 'domcontentloaded',
  38  |       timeout: 60000,
  39  |     });
  40  |   }
  41  | 
  42  |   async loginWithPhoneOrEmail() {
  43  |     await this.phoneOrEmailInput.waitFor({ state: 'visible', timeout: 15000 });
  44  |     await this.phoneOrEmailInput.fill(TEST_CREDENTIALS.phoneNumber);
  45  |     await expect(this.phoneOrEmailInput).toHaveValue(TEST_CREDENTIALS.phoneNumber);
  46  |     await expect(this.getOtpButton).toBeEnabled({ timeout: 5000 });
  47  |     await this.getOtpButton.click();
  48  |   }
  49  | 
  50  |   async hasPasswordLoginForm() {
  51  |     const emailVisible = await this.emailInput.isVisible({ timeout: 3000 }).catch(() => false);
  52  |     const passwordVisible = await this.passwordInput.isVisible({ timeout: 3000 }).catch(() => false);
  53  |     return emailVisible && passwordVisible;
  54  |   }
  55  | 
  56  |   async loginWithCredentials(email: string, password: string) {
  57  |     await this.page.waitForLoadState('domcontentloaded');
  58  |     if (!(await this.hasPasswordLoginForm())) {
  59  |       throw new Error('Password-based login form is not available on this page.');
  60  |     }
  61  | 
  62  |     await this.emailInput.fill(email);
  63  |     await this.passwordInput.fill(password);
  64  |     await this.loginButton.click();
  65  |   }
  66  | 
  67  |   async loginWithEmailAndPassword(email: string, password: string) {
  68  |     await this.loginWithCredentials(email, password);
  69  |   }
  70  | 
  71  |   async loginWithInvalidEmail() {
  72  |     await this.loginWithCredentials(TEST_CREDENTIALS.invalidEmail, TEST_CREDENTIALS.password);
  73  |   }
  74  | 
  75  |   async loginWithInvalidPassword() {
  76  |     await this.loginWithCredentials(TEST_CREDENTIALS.email, TEST_CREDENTIALS.invalidPassword);
  77  |   }
  78  | 
  79  |   async submitEmptyEmailField() {
  80  |     if (!(await this.hasPasswordLoginForm())) {
  81  |       throw new Error('Password-based login form is not available on this page.');
  82  |     }
  83  |     await this.emailInput.fill('');
  84  |     await this.passwordInput.fill(TEST_CREDENTIALS.password);
  85  |     await this.loginButton.click();
  86  |   }
  87  | 
  88  |   async submitEmptyPasswordField() {
  89  |     if (!(await this.hasPasswordLoginForm())) {
  90  |       throw new Error('Password-based login form is not available on this page.');
  91  |     }
  92  |     await this.emailInput.fill(TEST_CREDENTIALS.email);
  93  |     await this.passwordInput.fill('');
  94  |     await this.loginButton.click();
  95  |   }
  96  | 
  97  |   async expectSuccessfulLoginRedirect() {
  98  |     await expect(this.page).toHaveURL(/dashboard|home|overview|main/i, { timeout: 20000 });
  99  |   }
  100 | 
  101 |   async expectInvalidCredentialsError() {
  102 |     await expect(this.formError).toContainText(/invalid credentials|invalid username|invalid email|invalid login|wrong password|incorrect password/i);
  103 |   }
  104 | 
  105 |   async expectRequiredFieldError(fieldName: string) {
  106 |     const requiredText = new RegExp(`${fieldName}.*required|required.*${fieldName}`, 'i');
  107 |     await expect(this.page.locator(`text=${requiredText}`).first()).toBeVisible();
  108 |   }
  109 | 
  110 |   async togglePasswordVisibility() {
  111 |     if (await this.passwordToggleButton.isVisible({ timeout: 3000 }).catch(() => false)) {
  112 |       await this.passwordToggleButton.click();
  113 |     }
  114 |   }
  115 | 
  116 |   async expectPasswordVisible() {
  117 |     await expect(this.passwordInput).toHaveAttribute('type', 'text');
  118 |   }
  119 | 
  120 |   async expectPasswordHidden() {
  121 |     await expect(this.passwordInput).toHaveAttribute('type', 'password');
  122 |   }
  123 | 
  124 |   async expectPasswordVisibilityToggle() {
  125 |     await this.expectPasswordVisible();
  126 |   }
  127 | 
  128 |   async expectForgotPasswordLink() {
  129 |     await expect(this.forgotPasswordLink).toBeVisible();
  130 |   }
  131 | 
  132 |   async loginWithGoogle() {
  133 |     await this.continueWithGoogleButton.waitFor({ state: 'visible', timeout: 15000 });
  134 |     await this.continueWithGoogleButton.click();
  135 |   }
  136 | 
```