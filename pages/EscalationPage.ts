import { expect, Locator, Page } from '@playwright/test';

export type EscalationType = 'Pickup' | 'Delivery' | 'Pickup Delay' | 'Delivery Delay';

export class EscalationPage {
  readonly page: Page;
  readonly escalationsButton: Locator;
  readonly pickupDelayButton: Locator;
  readonly deliveryDelayButton: Locator;
  readonly mainContent: Locator;

  constructor(page: Page) {
    this.page = page;
    this.escalationsButton = page.getByRole('button', { name: /^Escalations$/i }).first();
    this.pickupDelayButton = page.getByRole('button', { name: /^Pickup Delay$/i }).first();
    this.deliveryDelayButton = page.getByRole('button', { name: /^Delivery Delay$/i }).first();
    this.mainContent = page.locator('main').first();
  }

  async expand() {
    await expect(this.escalationsButton).toBeVisible({ timeout: 30000 });
    if (!(await this.pickupDelayButton.isVisible())) {
      await this.escalationsButton.click();
    }

    await expect(this.pickupDelayButton).toBeVisible({ timeout: 15000 });
    await expect(this.deliveryDelayButton).toBeVisible({ timeout: 15000 });
  }

  async open(type: EscalationType) {
    await this.expand();
    const normalizedType = type.toLowerCase().includes('pickup') ? 'Pickup' : 'Delivery';
    const pageButton = normalizedType === 'Pickup' ? this.pickupDelayButton : this.deliveryDelayButton;
    await pageButton.click();
    await this.expectPageLoaded(type);
  }

  async expectNavigationVisible() {
    await this.expand();
    await expect(this.pickupDelayButton).toBeVisible();
    await expect(this.deliveryDelayButton).toBeVisible();
  }

  async expectPageLoaded(type: EscalationType) {
    const normalizedType = type.toLowerCase().includes('pickup') ? 'Pickup' : 'Delivery';
    await expect(this.page).toHaveURL(new RegExp(`/escalations/${normalizedType}`, 'i'), { timeout: 15000 });
    await expect(this.mainContent.getByRole('heading', { name: new RegExp(`${normalizedType} Delay`, 'i') }))
      .toBeVisible({ timeout: 15000 });
  }
}
