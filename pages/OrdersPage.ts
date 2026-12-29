import { expect, Locator, Page } from '@playwright/test';

export interface OrderDetails {
	customerMobile: string;
	customerName: string;
	address: string;
	pincode: string;
	email?: string;
	sku: string;
	productName: string;
	unitPrice: string;
	quantity: string;
	discount?: string;
	taxRate?: string;
	deadWeight: string;
	length: string;
	breadth: string;
	height: string;
	orderNumber: string;
	paymentMethod?: 'COD' | 'Prepaid';
}

export class OrdersPage {
	readonly page: Page;
	readonly ordersLink: Locator;
	readonly addOrderButton: Locator;
	readonly ordersHeading: Locator;
	readonly searchInput: Locator;
	readonly statusFilter: Locator;
	readonly createOrderHeading: Locator;
	readonly mobileInputs: Locator;
	readonly fullNameInputs: Locator;
	readonly addressInputs: Locator;
	readonly pincodeInputs: Locator;
	readonly cityInputs: Locator;
	readonly emailInputs: Locator;
	readonly billingSameAsDeliveryCheckbox: Locator;
	readonly paymentMethod: Locator;
	readonly skuInput: Locator;
	readonly productNameInput: Locator;
	readonly productSpinbuttons: Locator;
	readonly unitPriceInput: Locator;
	readonly quantityInput: Locator;
	readonly discountInput: Locator;
	readonly taxRateInput: Locator;
	readonly packageWeightInput: Locator;
	readonly packageDimensionInputs: Locator;
	readonly orderNumberInput: Locator;
	readonly createOrderButton: Locator;

	constructor(page: Page) {
		this.page = page;
		this.ordersLink = page.getByRole('button', { name: /^Orders$/i }).first();
		this.addOrderButton = page.getByRole('button', { name: /Add an order/i }).first();
		this.ordersHeading = page.getByRole('heading', { name: /orders/i }).first();
		this.searchInput = page.locator('input[placeholder*="AWB" i], input[placeholder*="search" i]').first();
		this.statusFilter = page.getByRole('button', { name: /all status/i }).first();
		this.createOrderHeading = page.getByRole('heading', { name: /^Create Order$/i }).first();
		this.mobileInputs = page.getByRole('textbox', { name: 'Mobile number' });
		this.fullNameInputs = page.getByRole('textbox', { name: 'Full Name' });
		this.addressInputs = page.getByRole('textbox', { name: 'Complete Address' });
		this.pincodeInputs = page.getByRole('textbox', { name: 'Pincode' });
		this.cityInputs = page.getByRole('textbox', { name: 'City' });
		this.emailInputs = page.getByRole('textbox', { name: 'Email address' });
		this.billingSameAsDeliveryCheckbox = page.getByRole('checkbox', { name: /Billing address same as delivery/i });
		this.paymentMethod = page.getByText(/^Prepaid$/i).first();
		this.skuInput = page.getByRole('textbox', { name: 'SKU' }).first();
		this.productNameInput = page.getByRole('textbox', { name: 'Product Name' }).first();
		this.productSpinbuttons = page.locator('input[name*="unitPrice" i], input[name*="quantity" i], input[name*="discount" i], input[name*="taxRate" i]');
		this.unitPriceInput = page.locator('input[name*="unitPrice" i]').first();
		this.quantityInput = page.locator('input[name*="quantity" i]').first();
		this.discountInput = page.locator('input[name*="discount" i]').first();
		this.taxRateInput = page.locator('input[name*="taxRate" i]').first();
		this.packageWeightInput = page.getByRole('textbox', { name: 'Kg' }).first();
		this.packageDimensionInputs = page.getByRole('textbox', { name: 'Cm' });
		this.orderNumberInput = page.getByRole('textbox', { name: 'Order Number' });
		this.createOrderButton = page.getByRole('button', { name: /^Create Order$/i });
	}

	async open() {
		await this.page.goto('/manage-orders', { waitUntil: 'domcontentloaded' });
		await this.waitForLoad();
	}

	async openCreateOrder() {
		await this.addOrderButton.waitFor({ state: 'visible', timeout: 15000 });
		await this.addOrderButton.click();
		await expect(this.createOrderHeading).toBeVisible({ timeout: 30000 });
	}

	async fillOrderForm(details: OrderDetails, options: { selectPayment?: boolean } = {}) {
		await this.mobileInputs.first().fill(details.customerMobile);
		await this.fullNameInputs.first().fill(details.customerName);
		await this.addressInputs.first().fill(details.address);
		await this.pincodeInputs.first().fill(details.pincode);
		// City is looked up from the pincode; submitting before it arrives fails validation.
		await expect(this.cityInputs.first()).not.toHaveValue('', { timeout: 15000 });
		if (details.email) {
			await this.emailInputs.first().fill(details.email);
		}
		if (options.selectPayment ?? true) {
			await this.selectPaymentMethod(details.paymentMethod ?? 'COD');
		}
		await this.billingSameAsDeliveryCheckbox.check();

		await this.skuInput.fill(details.sku);
		await this.productNameInput.fill(details.productName);
		await this.unitPriceInput.fill(details.unitPrice);
		await this.quantityInput.fill(details.quantity);
		await this.discountInput.fill(details.discount ?? '0');
		await this.taxRateInput.fill(details.taxRate ?? '18');

		await this.packageWeightInput.fill(details.deadWeight);
		await this.packageDimensionInputs.nth(0).fill(details.length);
		await this.packageDimensionInputs.nth(1).fill(details.breadth);
		await this.packageDimensionInputs.nth(2).fill(details.height);
		await this.orderNumberInput.fill(details.orderNumber);
	}

	async createOrder(details: OrderDetails) {
		await this.openCreateOrder();
		await this.fillOrderForm(details);

		await this.createOrderButton.click();

		// The "Order Preview Page" panel is always on the form, so leaving the form is what proves the order was saved.
		await expect(this.page, `Expected order ${details.orderNumber} to be submitted.`)
			.not.toHaveURL(/\/orders\/create/i, { timeout: 30000 });
		await this.open();

		const orderNumberText = this.page.getByText(details.orderNumber, { exact: true }).first();
		await expect(orderNumberText, `Expected created order ${details.orderNumber} to appear in the orders list.`)
			.toBeVisible({ timeout: 30000 });

		const orderCard = orderNumberText.locator('xpath=ancestor::*[.//button[normalize-space(.)="View Order"]][1]');
		await expect(orderCard.getByText(new RegExp(`^${details.paymentMethod ?? 'COD'}$`, 'i')))
			.toBeVisible();
	}

	async selectPaymentMethod(paymentMethod: 'COD' | 'Prepaid') {
		// Scoped to the form section because the order preview panel also shows the payment method.
		const paymentOption = this.page.locator('#paymentMethod').getByText(paymentMethod, { exact: true });

		await paymentOption.waitFor({ state: 'visible', timeout: 15000 });
		await paymentOption.click();
		await expect(this.page.getByText('Please select a payment method', { exact: true })).toBeHidden({ timeout: 5000 });
	}

	async createShipment(orderNumber: string) {
		const orderNumberText = this.page.getByText(orderNumber, { exact: true }).first();
		await expect(orderNumberText, `Expected the newly created order ${orderNumber} to be visible.`)
			.toBeVisible({ timeout: 30000 });

		const orderCard = orderNumberText.locator('xpath=ancestor::*[.//button[normalize-space(.)="View Order"]][1]');
		const openShipmentButton = orderCard.getByRole('button', { name: /^Ship$/i });
		await openShipmentButton.waitFor({ state: 'visible', timeout: 15000 });
		await openShipmentButton.click();

		await expect(this.page.getByRole('heading', { name: /^Order Details$/i })).toBeVisible({ timeout: 15000 });

		const drawer = this.page.locator('.fixed.right-0').first();
		const courierShipButtons = drawer.getByRole('button', { name: /^SHIP\s*(>>)?$/i });
		// "Recommended" is empty until the account sets a custom courier priority; "Cheapest" lists every courier.
		const noPriorityMessage = drawer.getByText(/Custom Priority is not configured/i);
		await expect(courierShipButtons.first().or(noPriorityMessage).first()).toBeVisible({ timeout: 30000 });
		if (await noPriorityMessage.isVisible()) {
			await drawer.getByRole('radio', { name: 'Cheapest' }).click();
		}
		await expect(courierShipButtons.first()).toBeVisible({ timeout: 30000 });
		const courierCount = await courierShipButtons.count();
		const failedCouriers: string[] = [];

		for (let index = 0; index < courierCount; index++) {
			const shipButton = courierShipButtons.nth(index);
			const courierOption = shipButton.locator('xpath=ancestor::div[.//button[starts-with(normalize-space(.), "SHIP")]][1]');
			const courierName = (await courierOption.innerText()).replace(/\s+/g, ' ').trim();

			await shipButton.scrollIntoViewIfNeeded();
			await shipButton.click();

			let attemptResult: 'shipped' | 'failed' | 'pending' = 'pending';
			let errorMessage = '';
			let pollsWithoutOrder = 0;
			for (let poll = 0; poll < 60; poll++) {
				const successToast = this.page
					.locator('[data-sonner-toast]')
					.filter({ hasText: /waybill generation successful|created successfully|AWB:\s*\w+/i })
					.first();
				if (await successToast.isVisible().catch(() => false)) {
					attemptResult = 'shipped';
					break;
				}

				// A shipped order leaves the New tab. Require a few polls in a row so a list refresh is not mistaken for it;
				// cancelShipment() then confirms the order is in the Packed tab.
				pollsWithoutOrder = await orderNumberText.count() === 0 ? pollsWithoutOrder + 1 : 0;
				if (pollsWithoutOrder >= 6) {
					attemptResult = 'shipped';
					break;
				}

				const rowText = pollsWithoutOrder === 0
					? await orderCard.innerText({ timeout: 1000 }).catch(() => '')
					: '';
				const hasShipmentStatus = /Order Status\s+(?:Packed|Ready to Ship|Manifested|Dispatch(?:ed)?|Shipped|In Transit)\b/i.test(rowText);
				const hasAwb = /Tracking \(AWB\)\s+(?!NA\b)[A-Z0-9-]+/i.test(rowText);

				if (hasShipmentStatus || hasAwb) {
					attemptResult = 'shipped';
					break;
				}

				const errorToast = this.page
					.locator('[role="alert"], [role="status"], [data-sonner-toast]')
					.filter({ hasText: /unauthorized|failed|error|unable|not available|try again|suspicious/i })
					.last();
				if (await errorToast.isVisible().catch(() => false)) {
					attemptResult = 'failed';
					errorMessage = (await errorToast.innerText()).replace(/\s+/g, ' ').trim();
					const closeToast = errorToast.getByRole('button', { name: /close/i });
					if (await closeToast.isVisible().catch(() => false)) {
						await closeToast.click().catch(() => undefined);
					}
					// Otherwise the next courier would be blamed for this courier's error.
					await expect(errorToast).toBeHidden({ timeout: 15000 });
					break;
				}

				await this.page.waitForTimeout(500);
			}

			if (attemptResult === 'shipped') {
				return;
			}

			if (attemptResult === 'failed') {
				failedCouriers.push(`${courierName}: ${errorMessage}`);
				continue;
			}

			throw new Error(
				`Shipment attempt with courier "${courierName}" did not show a success status or an explicit failure. ` +
				`Stopped to avoid creating a duplicate shipment for order ${orderNumber}.`,
			);
		}

		throw new Error(
			`Could not ship order ${orderNumber}; all ${courierCount} courier options failed. ` +
			failedCouriers.join(' | '),
		);
	}

	async cancelShipment(orderNumber: string) {
		// Reload the list to close the courier drawer and pick up the new status.
		await this.open();

		const packedTab = this.page.getByRole('tab', { name: /^Packed(?:\s+\d+)?$/i });
		await packedTab.click();

		const orderNumberText = this.page.getByText(orderNumber, { exact: true }).first();
		await expect(orderNumberText, `Expected shipped order ${orderNumber} in the Packed tab.`)
			.toBeVisible({ timeout: 30000 });

		// Rows in the Packed tab have an "Order actions" menu instead of a "View Order" button.
		const orderRow = orderNumberText.locator('xpath=ancestor::*[.//button[@aria-label="Order actions"]][1]');
		const orderActionsButton = orderRow.locator('button[aria-label="Order actions"]');
		await orderActionsButton.click();

		const viewOrderMenuItem = this.page.getByRole('menuitem', { name: /View Order/i });
		await viewOrderMenuItem.waitFor({ state: 'visible', timeout: 10000 });
		await viewOrderMenuItem.click();

		const cancelShipmentButton = this.page.getByRole('button', { name: /^Cancel Shipment$/i });
		await cancelShipmentButton.waitFor({ state: 'visible', timeout: 15000 });
		await cancelShipmentButton.scrollIntoViewIfNeeded();
		await cancelShipmentButton.click();

		const confirmation = this.page.getByRole('alertdialog', { name: /Cancel Shipment/i });
		await confirmation.getByRole('button', { name: /^Yes, Cancel Shipment$/i }).click({ timeout: 15000 });
		await expect(confirmation).toBeHidden({ timeout: 30000 });

		// Other cancelled orders show the same text, so confirm the status on this order's own row.
		await this.open();
		const cancelledRow = this.page.getByText(orderNumber, { exact: true }).first()
			.locator('xpath=ancestor::*[.//button[normalize-space(.)="View Order"]][1]');
		await expect(cancelledRow, `Expected order ${orderNumber} to be marked as cancelled.`)
			.toContainText(/shipment cancell?ed/i, { timeout: 30000 });
	}

	async waitForLoad() {
		await expect(this.ordersHeading).toBeVisible({ timeout: 30000 });
	}

	async submitOrderForm() {
		await this.createOrderButton.click();
	}

	async expectOrderFormErrors(messages: string[]) {
		for (const message of messages) {
			await expect(this.page.getByText(message, { exact: true }).first()).toBeVisible({ timeout: 15000 });
		}
		await expect(this.page).toHaveURL(/\/orders\/create/i);
	}

	async expectDuplicateOrderRejected() {
		await expect(this.page.getByText(/already exists|duplicate/i).first()).toBeVisible({ timeout: 15000 });
		await expect(this.page).toHaveURL(/\/orders\/create/i);
	}

	async searchOrder(orderNumber: string) {
		const header = this.page.getByRole('banner');
		await header.getByRole('textbox').fill(orderNumber);
		await header.getByRole('button', { name: 'Search', exact: true }).click();
		await expect(this.page).toHaveURL(new RegExp(`[?&]q=${orderNumber}`), { timeout: 15000 });
	}

	async expectOnlyOrderListed(orderNumber: string) {
		await expect(this.page.getByText(orderNumber, { exact: true }).first()).toBeVisible({ timeout: 30000 });
		await expect(this.page.getByRole('button', { name: 'View Order', exact: true })).toHaveCount(1);
	}

	async expectOrderDetails(details: OrderDetails) {
		const orderCard = this.page.getByText(details.orderNumber, { exact: true }).first()
			.locator('xpath=ancestor::*[.//button[normalize-space(.)="View Order"]][1]');
		await orderCard.getByRole('button', { name: 'View Order', exact: true }).click();

		const drawer = this.page.locator('.fixed.right-0').filter({ hasText: 'View Details' });
		await expect(drawer.getByText(new RegExp(`${details.customerName}.*${details.customerMobile}.*${details.pincode}`)))
			.toBeVisible({ timeout: 15000 });
		await expect(drawer.getByText(details.productName, { exact: true })).toBeVisible();

		const subtotal = Number(details.unitPrice) * Number(details.quantity) - Number(details.discount ?? '0');
		const total = subtotal * (1 + Number(details.taxRate ?? '18') / 100);
		await expect(drawer.getByText(`₹${total.toFixed(2)}`, { exact: true })).toBeVisible();
		await expect(drawer.getByText(new RegExp(`^${details.paymentMethod ?? 'COD'}$`, 'i'))).toBeVisible();
	}

	async searchByAwb(awb: string) {
		await this.searchInput.fill(awb);
	}
}
