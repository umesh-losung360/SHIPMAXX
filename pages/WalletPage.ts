import { expect, Locator, Page } from '@playwright/test';

export class WalletPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly passbookButton: Locator;
  readonly searchInput: Locator;
  readonly transactionRows: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Wallet Transactions' });
    this.passbookButton = page.getByRole('button', { name: 'Passbook', exact: true });
    this.searchInput = page.getByPlaceholder('Search transactions...');
    this.transactionRows = page.locator('table tbody tr');
  }

  async openPassbook() {
    await this.page.goto('/wallet', { waitUntil: 'domcontentloaded' });
    await expect(this.heading).toBeVisible({ timeout: 30000 });
    await this.passbookButton.click();
    await expect(this.searchInput).toBeVisible({ timeout: 15000 });
  }

  // Reads the entry by order number, so other activity on the shared account cannot affect the result.
  private async getAmount(orderNumber: string, description: RegExp, sign: '+' | '-') {
    let amount: number | undefined;

    await expect(async () => {
      await this.openPassbook();
      await this.searchInput.fill(orderNumber);
      const row = this.transactionRows.filter({ hasText: orderNumber }).filter({ hasText: description });
      await expect(row).toHaveCount(1, { timeout: 8000 });
      const match = (await row.innerText()).match(new RegExp(`\\${sign}\\s*₹\\s*([\\d,]+\\.\\d{2})`));
      expect(match, `Expected a "${sign} ₹" amount for order ${orderNumber}.`).not.toBeNull();
      amount = Number(match![1].replace(/,/g, ''));
    }).toPass({ timeout: 60000 });

    return amount!;
  }

  async getShippingCharge(orderNumber: string) {
    return this.getAmount(orderNumber, /Shipping charge for order/i, '-');
  }

  async getCancellationRefund(orderNumber: string) {
    return this.getAmount(orderNumber, /Refund for cancelled order/i, '+');
  }
}
