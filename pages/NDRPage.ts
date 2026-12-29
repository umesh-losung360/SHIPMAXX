import { expect, Locator, Page } from '@playwright/test';

export type NDRMainTab = 'NDR Reports' | 'Manage NDR';
export type NDRStatusTab = 'Action Required' | 'Action Taken' | 'Delivered' | 'RTO';

export class NDRPage {
  readonly page: Page;
  readonly ndrNavButton: Locator;
  readonly heading: Locator;
  readonly bulkUploadButton: Locator;
  readonly dateRangeButton: Locator;
  readonly searchInput: Locator;
  readonly courierPartnerFilter: Locator;
  readonly ndrReasonFilter: Locator;
  readonly ndrAttemptFilter: Locator;
  readonly actionTakenByFilter: Locator;
  readonly clearFiltersButton: Locator;
  readonly recordsTable: Locator;
  readonly nextPageButton: Locator;
  readonly previousPageButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.ndrNavButton = page.getByRole('button', { name: /^NDR$/i }).first();
    this.heading = page.getByRole('heading', { name: /Non-Delivery Recovery/i }).first();
    this.bulkUploadButton = page.getByRole('button', { name: /Bulk Upload/i }).first();
    this.dateRangeButton = page.locator('button').filter({ hasText: /\d{1,2} \w{3}.*\d{1,2} \w{3}/i }).first();
    this.searchInput = page.getByPlaceholder(/AWB, Order No\. or Phone/i).first();
    this.courierPartnerFilter = page.getByRole('button', { name: /Courier Partner/i }).first();
    this.ndrReasonFilter = page.getByRole('button', { name: /NDR Reason/i }).first();
    this.ndrAttemptFilter = page.getByRole('button', { name: /NDR Attempt/i }).first();
    this.actionTakenByFilter = page.getByRole('button', { name: /Action Taken By/i }).first();
    this.clearFiltersButton = page.getByText('Clear all', { exact: true }).first();
    this.recordsTable = page.locator('main').first();
    this.nextPageButton = page.getByRole('button', { name: /Next/i }).last();
    this.previousPageButton = page.getByRole('button', { name: /Prev/i }).last();
  }

  async open() {
    await this.page.goto('/ndr?page=1&limit=20', {
      waitUntil: 'domcontentloaded',
      timeout: 60000,
    });
    await this.waitForLoad();
  }

  async waitForLoad() {
    await expect(this.page).toHaveURL(/\/ndr/i, { timeout: 30000 });
    // Use a web-first assertion: polling isVisible() never runs the popup handler, and an open popup hides the page.
    await expect(this.heading, 'Expected the NDR workspace to finish loading.').toBeVisible({ timeout: 30000 });
  }

  async selectMainTab(tab: NDRMainTab) {
    await this.page.getByRole('button', { name: tab, exact: true }).first().click({ timeout: 15000 });
  }

  async selectStatusTab(tab: NDRStatusTab) {
    await this.statusTab(tab).click({ timeout: 15000 });
  }

  private statusTab(tab: NDRStatusTab) {
    return this.page.getByRole('button', { name: new RegExp(`^${tab}\\s*\\d*$`, 'i') }).first();
  }

  async searchByAwb(value: string) {
    await this.searchInput.fill(value);
    await expect(this.searchInput).toHaveValue(value);
  }

  async clearSearch() {
    await this.searchInput.fill('');
    await expect(this.searchInput).toHaveValue('');
  }

  async clearFilters() {
    await this.clearFiltersButton.waitFor({ state: 'visible', timeout: 15000 });
    await this.clearFiltersButton.click();
  }

  async expectStatusTabsVisible() {
    for (const tab of ['Action Required', 'Action Taken', 'Delivered', 'RTO'] as NDRStatusTab[]) {
      await expect(this.statusTab(tab)).toBeVisible({ timeout: 15000 });
    }
  }

  async expectPaginationVisible() {
    await expect(this.page.getByText(/Showing \d+[-–]\d+ of \d+ records|No shipments found/i).first())
      .toBeVisible({ timeout: 15000 });
  }
}
