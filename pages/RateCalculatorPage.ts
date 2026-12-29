import { expect, Locator, Page } from '@playwright/test';

export interface RateDetails {
  pickupPincode: string;
  deliveryPincode: string;
  weight: string;
  length: string;
  breadth: string;
  height: string;
  shipmentValue: string;
}

export class RateCalculatorPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly pickupPincodeInput: Locator;
  readonly deliveryPincodeInput: Locator;
  readonly calculateButton: Locator;
  readonly noCouriersMessage: Locator;
  readonly prices: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Shipping Rate Calculator' });
    this.pickupPincodeInput = page.getByPlaceholder('Enter 6 digit pickup pincode');
    this.deliveryPincodeInput = page.getByPlaceholder('Enter 6 digit delivery pincode');
    this.calculateButton = page.getByRole('button', { name: 'Calculate', exact: true });
    this.noCouriersMessage = page.getByText(/No couriers available for this route/i);
    this.prices = page.getByRole('main').getByText(/₹\s*\d/);
  }

  async open() {
    await this.page.goto('/courier?tab=rate-calculator', { waitUntil: 'domcontentloaded' });
    await expect(this.heading).toBeVisible({ timeout: 30000 });
  }

  async calculate(details: RateDetails) {
    // The page can clear the pincodes while it is still loading, so fill until both values stay.
    await expect(async () => {
      await this.pickupPincodeInput.fill(details.pickupPincode);
      await this.deliveryPincodeInput.fill(details.deliveryPincode);
      await this.page.waitForTimeout(1000);
      await expect(this.pickupPincodeInput).toHaveValue(details.pickupPincode, { timeout: 500 });
      await expect(this.deliveryPincodeInput).toHaveValue(details.deliveryPincode, { timeout: 500 });
    }).toPass({ timeout: 30000 });

    await this.page.getByPlaceholder('0.0', { exact: true }).fill(details.weight);
    await this.page.getByPlaceholder('L', { exact: true }).fill(details.length);
    await this.page.getByPlaceholder('B', { exact: true }).fill(details.breadth);
    await this.page.getByPlaceholder('H', { exact: true }).fill(details.height);
    await this.page.getByPlaceholder('Enter shipment value').fill(details.shipmentValue);
    await this.calculateButton.click();
  }

  async expectCourierPrices() {
    await expect(this.prices.or(this.noCouriersMessage).first()).toBeVisible({ timeout: 30000 });
    await expect(this.noCouriersMessage, 'Expected courier prices for a serviceable route.').toBeHidden();
    await expect(this.prices.first()).toBeVisible();
  }
}
