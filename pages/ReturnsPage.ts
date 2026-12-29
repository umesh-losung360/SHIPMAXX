import { expect, Locator, Page } from '@playwright/test';

export interface ReturnDetails {
  customerMobile: string;
  customerName: string;
  address: string;
  pincode: string;
  productName: string;
  unitPrice: string;
  deadWeight: string;
  length: string;
  breadth: string;
  height: string;
  channel: string;
  reason: string;
  orderNumber: string;
}

export class ReturnsPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly createReturnButton: Locator;
  readonly addReturnHeading: Locator;
  readonly cityInput: Locator;
  readonly numberInputs: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: /Shipmaxx Returns/i });
    this.createReturnButton = page.getByRole('button', { name: 'Create Return', exact: true });
    this.addReturnHeading = page.getByRole('heading', { name: 'Add Return' });
    this.cityInput = page.getByRole('textbox', { name: 'City', exact: true });
    // The form's number fields have no labels; their order is price, quantity, weight, length, breadth, height.
    this.numberInputs = page.getByRole('main').getByRole('spinbutton');
    this.submitButton = page.getByRole('button', { name: 'Create Return Order', exact: true });
  }

  async open() {
    await this.page.goto('/return-orders', { waitUntil: 'domcontentloaded' });
    await expect(this.heading).toBeVisible({ timeout: 30000 });
  }

  async createReturn(details: ReturnDetails) {
    await this.createReturnButton.click();
    await expect(this.addReturnHeading).toBeVisible({ timeout: 30000 });

    await this.textbox('Mobile number').fill(details.customerMobile);
    await this.textbox('Full Name').fill(details.customerName);
    await this.textbox('Complete Address').fill(details.address);
    await this.textbox('Pincode').fill(details.pincode);
    await expect(this.cityInput).not.toHaveValue('', { timeout: 15000 });
    await this.page.getByRole('radio').first().click();

    await this.textbox('Product name').fill(details.productName);
    await this.numberInputs.nth(0).fill(details.unitPrice);
    await this.numberInputs.nth(2).fill(details.deadWeight);
    await this.numberInputs.nth(3).fill(details.length);
    await this.numberInputs.nth(4).fill(details.breadth);
    await this.numberInputs.nth(5).fill(details.height);

    await this.textbox('Enter order number').fill(details.orderNumber);
    await this.selectWithOption('Select channel').selectOption(details.channel);
    await this.selectWithOption('Select reason').selectOption(details.reason);
    await this.submitButton.click();
    await expect(this.page).toHaveURL(/\/return-orders(?:\?|$)/i, { timeout: 30000 });
  }

  async expectReturnListed(details: ReturnDetails) {
    // The app adds an "R" in front of the order number for returns.
    const orderNumber = this.page.getByText(`R${details.orderNumber}`, { exact: true }).first();
    await expect(orderNumber).toBeVisible({ timeout: 30000 });

    const row = orderNumber.locator('xpath=ancestor::*[.//button[normalize-space(.)="View Order"]][1]');
    await expect(row).toContainText(details.productName);
    await expect(row).toContainText(details.customerName);
    await expect(row).toContainText(`₹${details.unitPrice}`);
  }

  private textbox(name: string) {
    return this.page.getByRole('main').getByRole('textbox', { name, exact: true });
  }

  private selectWithOption(placeholder: string) {
    return this.page.getByRole('main').locator('select').filter({ hasText: placeholder });
  }
}
