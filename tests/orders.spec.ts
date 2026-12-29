import { test } from '../fixtures/playwright-test';
import { ORDER_DATA } from '../fixtures/testdata';
import { OrdersPage, OrderDetails } from '../pages/OrdersPage';

test.describe('Shipmaxx orders', () => {
	test.beforeEach(async ({ page }) => {
		await page.goto('/', {
			waitUntil: 'domcontentloaded',
		});
	});

	test('opens the orders page', async ({ page }) => {
		const ordersPage = new OrdersPage(page);

		await ordersPage.open();
	});

	test('creates an order with customer, product, and package details', async ({ page }) => {
		const ordersPage = new OrdersPage(page);
		const order: OrderDetails = {
			...ORDER_DATA,
			orderNumber: `PW-ORDER-${Date.now()}`,
		};

		await ordersPage.createOrder(order);
	});

	test('shows required field errors for an empty order form', async ({ page }) => {
		const ordersPage = new OrdersPage(page);

		await ordersPage.openCreateOrder();
		await ordersPage.submitOrderForm();

		await ordersPage.expectOrderFormErrors([
			'Please select a payment method',
			'Mobile number must be at least 10 digits',
			'Full name is required',
			'Complete address is required',
			'Pincode must be 6 digits',
			'SKU is required',
			'Product name is required',
			'Unit price must be greater than 0',
		]);
	});

	test('requires a payment method', async ({ page }) => {
		const ordersPage = new OrdersPage(page);

		await ordersPage.openCreateOrder();
		await ordersPage.fillOrderForm(
			{ ...ORDER_DATA, orderNumber: `PW-ORDER-${Date.now()}` },
			{ selectPayment: false },
		);
		await ordersPage.submitOrderForm();

		await ordersPage.expectOrderFormErrors(['Please select a payment method']);
	});

	test('rejects an invalid mobile number and pincode', async ({ page }) => {
		const ordersPage = new OrdersPage(page);

		await ordersPage.openCreateOrder();
		await ordersPage.billingSameAsDeliveryCheckbox.check();
		await ordersPage.mobileInputs.first().fill('12345');
		await ordersPage.pincodeInputs.first().fill('000000');
		await ordersPage.submitOrderForm();

		await ordersPage.expectOrderFormErrors([
			'Mobile number must be at least 10 digits',
			'Invalid pincode. Please enter a valid serviceable pincode.',
		]);
	});

	test('rejects a duplicate order number', async ({ page }) => {
		const ordersPage = new OrdersPage(page);
		const order: OrderDetails = { ...ORDER_DATA, orderNumber: `PW-ORDER-${Date.now()}` };

		await ordersPage.createOrder(order);
		await ordersPage.openCreateOrder();
		await ordersPage.fillOrderForm(order);
		await ordersPage.submitOrderForm();

		await ordersPage.expectDuplicateOrderRejected();
	});

	test('finds an order by its order number', async ({ page }) => {
		const ordersPage = new OrdersPage(page);
		const order: OrderDetails = { ...ORDER_DATA, orderNumber: `PW-ORDER-${Date.now()}` };

		await ordersPage.createOrder(order);
		await ordersPage.searchOrder(order.orderNumber);

		await ordersPage.expectOnlyOrderListed(order.orderNumber);
	});

	test('shows the correct customer, product and amount in View Order', async ({ page }) => {
		const ordersPage = new OrdersPage(page);
		const order: OrderDetails = { ...ORDER_DATA, orderNumber: `PW-ORDER-${Date.now()}` };

		await ordersPage.createOrder(order);

		await ordersPage.expectOrderDetails(order);
	});
});
