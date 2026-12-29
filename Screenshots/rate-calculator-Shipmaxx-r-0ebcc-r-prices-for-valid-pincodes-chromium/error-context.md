# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: rate-calculator.spec.ts >> Shipmaxx rate calculator >> shows courier prices for valid pincodes
- Location: tests\rate-calculator.spec.ts:6:7

# Error details

```
Error: Expected courier prices for a serviceable route.

expect(locator).toBeHidden() failed

Locator:  getByText(/No couriers available for this route/i)
Expected: hidden
Received: visible
Timeout:  5000ms

Call log:
  - Expected courier prices for a serviceable route. with timeout 5000ms
  - waiting for getByText(/No couriers available for this route/i)
    14 × locator resolved to <div class="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-lg">⚠️ No couriers available for this route.</div>
       - unexpected value "visible"

```

```yaml
- text: ⚠️ No couriers available for this route.
```

# Test source

```ts
  1  | import { expect, Locator, Page } from '@playwright/test';
  2  | 
  3  | export interface RateDetails {
  4  |   pickupPincode: string;
  5  |   deliveryPincode: string;
  6  |   weight: string;
  7  |   length: string;
  8  |   breadth: string;
  9  |   height: string;
  10 |   shipmentValue: string;
  11 | }
  12 | 
  13 | export class RateCalculatorPage {
  14 |   readonly page: Page;
  15 |   readonly heading: Locator;
  16 |   readonly pickupPincodeInput: Locator;
  17 |   readonly deliveryPincodeInput: Locator;
  18 |   readonly calculateButton: Locator;
  19 |   readonly noCouriersMessage: Locator;
  20 |   readonly prices: Locator;
  21 | 
  22 |   constructor(page: Page) {
  23 |     this.page = page;
  24 |     this.heading = page.getByRole('heading', { name: 'Shipping Rate Calculator' });
  25 |     this.pickupPincodeInput = page.getByPlaceholder('Enter 6 digit pickup pincode');
  26 |     this.deliveryPincodeInput = page.getByPlaceholder('Enter 6 digit delivery pincode');
  27 |     this.calculateButton = page.getByRole('button', { name: 'Calculate', exact: true });
  28 |     this.noCouriersMessage = page.getByText(/No couriers available for this route/i);
  29 |     this.prices = page.getByRole('main').getByText(/₹\s*\d/);
  30 |   }
  31 | 
  32 |   async open() {
  33 |     await this.page.goto('/courier?tab=rate-calculator', { waitUntil: 'domcontentloaded' });
  34 |     await expect(this.heading).toBeVisible({ timeout: 30000 });
  35 |   }
  36 | 
  37 |   async calculate(details: RateDetails) {
  38 |     // The page can clear the pincodes while it is still loading, so fill until both values stay.
  39 |     await expect(async () => {
  40 |       await this.pickupPincodeInput.fill(details.pickupPincode);
  41 |       await this.deliveryPincodeInput.fill(details.deliveryPincode);
  42 |       await this.page.waitForTimeout(1000);
  43 |       await expect(this.pickupPincodeInput).toHaveValue(details.pickupPincode, { timeout: 500 });
  44 |       await expect(this.deliveryPincodeInput).toHaveValue(details.deliveryPincode, { timeout: 500 });
  45 |     }).toPass({ timeout: 30000 });
  46 | 
  47 |     await this.page.getByPlaceholder('0.0', { exact: true }).fill(details.weight);
  48 |     await this.page.getByPlaceholder('L', { exact: true }).fill(details.length);
  49 |     await this.page.getByPlaceholder('B', { exact: true }).fill(details.breadth);
  50 |     await this.page.getByPlaceholder('H', { exact: true }).fill(details.height);
  51 |     await this.page.getByPlaceholder('Enter shipment value').fill(details.shipmentValue);
  52 |     await this.calculateButton.click();
  53 |   }
  54 | 
  55 |   async expectCourierPrices() {
  56 |     await expect(this.prices.or(this.noCouriersMessage).first()).toBeVisible({ timeout: 30000 });
> 57 |     await expect(this.noCouriersMessage, 'Expected courier prices for a serviceable route.').toBeHidden();
     |                                                                                              ^ Error: Expected courier prices for a serviceable route.
  58 |     await expect(this.prices.first()).toBeVisible();
  59 |   }
  60 | }
  61 | 
```