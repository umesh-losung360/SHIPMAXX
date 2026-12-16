# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: orders.spec.ts >> Shipmaxx orders >> creates an order with customer, product, and package details
- Location: tests\orders.spec.ts:18:6

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('PW-ORDER-1797246974805', { exact: true }).first().locator('xpath=ancestor::*[.//button[normalize-space(.)="View Order"]][1]').getByText(/^COD$/i)
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByText('PW-ORDER-1797246974805', { exact: true }).first().locator('xpath=ancestor::*[.//button[normalize-space(.)="View Order"]][1]').getByText(/^COD$/i)

```

```yaml
- complementary:
  - text: "360"
  - navigation:
    - button "Home"
    - button "Orders"
    - button "Returns"
    - button "Products"
    - button "Wallet"
    - button "Channels"
    - button "NDR"
    - button "Weight Reconciliation"
    - button "COD Remittance"
    - button "VAS"
    - button "Pulse"
    - button "Settings"
    - button "Escalations"
- banner:
  - button "ShipMaxx ShipMaxx":
    - img "ShipMaxx"
    - text: ShipMaxx
  - textbox "Search items, AWB, Order No, Phone No,,"
  - button "Search"
  - button "Add an order"
  - button "Track Order"
  - button "Rate Calculator"
  - button "₹133333328209.38"
  - button "Refresh wallet balance"
  - button "0"
  - button "AY"
- main:
  - button "Back"
  - heading "Create Order" [level=1]
  - paragraph: Track, manage, and ship all your orders from one place.
  - heading "1. Pickup Address" [level=2]
  - paragraph: Select the warehouse from where the shipment will be picked up.
  - button "Add New Address"
  - radiogroup:
    - radio "cannuagt place , Delhi, Delhi 110001" [checked]
    - text: cannuagt place , Delhi, Delhi 110001 Default
    - paragraph: Delhi, 110001, Delhi warehouse - 6350092355
  - button "+ 11 more address"
  - heading "2. Payment Method" [level=2]
  - paragraph: Select the payment mode, chosen by the buyer for this order.
  - paragraph: Prepaid
  - paragraph: COD
  - paragraph: Please select a payment method
  - heading "3. Customer Details" [level=2]
  - paragraph: Enter the Delivery Details of your buyer for whom you are making this order
  - text: Mobile number *
  - textbox "+91" [disabled]
  - textbox "Mobile number": "9876543210"
  - text: Full Name *
  - textbox "Full Name": Playwright Order Customer
  - text: Complete Address *
  - textbox "Complete Address": 123 Test Street
  - text: Landmark (Optional)
  - textbox "Landmark"
  - text: Pincode *
  - textbox "Pincode": "110001"
  - text: City *
  - textbox "City" [disabled]: Delhi
  - text: State *
  - textbox "State" [disabled]: Delhi
  - text: Email (Optional)
  - textbox "Email address": playwright.order@example.com
  - checkbox "Billing address same as delivery" [checked]
  - text: Billing address same as delivery
  - heading "5. Product Details" [level=2]
  - text: SKU (Search Product) *
  - textbox "SKU": polo
  - text: Product Name *
  - textbox "Product Name": polo
  - text: Unit Price * ₹
  - textbox: "50"
  - text: Quantity *
  - button
  - textbox: "1"
  - button
  - text: Product Discount ₹
  - textbox: "0"
  - text: Tax Rate
  - textbox: "18"
  - text: "%"
  - button "Add Another Product"
  - text: Add Other Charges (Optional) Shipping Charges ₹
  - textbox "0.00": "0"
  - text: "Subtotal: ₹50.00 Discount: ₹0.00 Tax: ₹9.00 Total Order Value: ₹59.00"
  - heading "6. Packaging Details" [level=2]
  - paragraph: Provide the package weight and dimensions for this order.
  - text: Dead Weight *
  - textbox "Kg": "0.20"
  - text: Kg Length *
  - textbox "Cm": "10"
  - text: Cm Breadth *
  - textbox "Cm": "12"
  - text: Cm Height *
  - textbox "Cm": "14"
  - text: Cm Volumetric Weight
  - textbox "0 kg" [disabled]: "0.34"
  - text: Kg
  - heading "7. Other Details" [level=2]
  - text: Order Number *
  - textbox "Order Number": PW-ORDER-1797246974805
  - text: Channel
  - combobox: Custom - Test11
  - button "Create Order"
  - heading "Order Preview Page" [level=3]
  - text: Pickup Location
  - paragraph: cannuagt place , Delhi, Delhi
  - paragraph: Delhi • Delhi warehouse • 6350092355
  - text: Customer Details
  - paragraph: 123 Test Street
  - paragraph: Playwright Order Customer | 9876543210 | playwright.order@example.com
  - paragraph: Delhi, Delhi - 110001
  - text: Order Items
  - paragraph: polo
  - paragraph: 1 items
  - paragraph: ₹50.00
  - text: Order Details Order ID NA Order Number PW-ORDER-1797246974805 Channel Custom - Test11 Package Details Box Size (L × W × H) 10 X 12 X 14 (cm) Volumetric 0.34 kg Dead Weight 0.20 kg Payment Details Invoice ₹59.00 COD
- region "Notifications alt+T"
```

# Test source

```ts
  22  | 
  23  | export class OrdersPage {
  24  | 	readonly page: Page;
  25  | 	readonly ordersLink: Locator;
  26  | 	readonly addOrderButton: Locator;
  27  | 	readonly ordersHeading: Locator;
  28  | 	readonly searchInput: Locator;
  29  | 	readonly statusFilter: Locator;
  30  | 	readonly createOrderHeading: Locator;
  31  | 	readonly mobileInputs: Locator;
  32  | 	readonly fullNameInputs: Locator;
  33  | 	readonly addressInputs: Locator;
  34  | 	readonly pincodeInputs: Locator;
  35  | 	readonly emailInputs: Locator;
  36  | 	readonly billingSameAsDeliveryCheckbox: Locator;
  37  | 	readonly paymentMethod: Locator;
  38  | 	readonly skuInput: Locator;
  39  | 	readonly productNameInput: Locator;
  40  | 	readonly productSpinbuttons: Locator;
  41  | 	readonly unitPriceInput: Locator;
  42  | 	readonly quantityInput: Locator;
  43  | 	readonly discountInput: Locator;
  44  | 	readonly taxRateInput: Locator;
  45  | 	readonly packageWeightInput: Locator;
  46  | 	readonly packageDimensionInputs: Locator;
  47  | 	readonly orderNumberInput: Locator;
  48  | 	readonly createOrderButton: Locator;
  49  | 
  50  | 	constructor(page: Page) {
  51  | 		this.page = page;
  52  | 		this.ordersLink = page.getByRole('button', { name: /^Orders$/i }).first();
  53  | 		this.addOrderButton = page.getByRole('button', { name: /Add an order/i }).first();
  54  | 		this.ordersHeading = page.getByRole('heading', { name: /orders/i }).first();
  55  | 		this.searchInput = page.locator('input[placeholder*="AWB" i], input[placeholder*="search" i]').first();
  56  | 		this.statusFilter = page.getByRole('button', { name: /all status/i }).first();
  57  | 		this.createOrderHeading = page.getByRole('heading', { name: /^Create Order$/i }).first();
  58  | 		this.mobileInputs = page.getByRole('textbox', { name: 'Mobile number' });
  59  | 		this.fullNameInputs = page.getByRole('textbox', { name: 'Full Name' });
  60  | 		this.addressInputs = page.getByRole('textbox', { name: 'Complete Address' });
  61  | 		this.pincodeInputs = page.getByRole('textbox', { name: 'Pincode' });
  62  | 		this.emailInputs = page.getByRole('textbox', { name: 'Email address' });
  63  | 		this.billingSameAsDeliveryCheckbox = page.getByRole('checkbox', { name: /Billing address same as delivery/i });
  64  | 		this.paymentMethod = page.getByText(/^Prepaid$/i).first();
  65  | 		this.skuInput = page.getByRole('textbox', { name: 'SKU' }).first();
  66  | 		this.productNameInput = page.getByRole('textbox', { name: 'Product Name' }).first();
  67  | 		this.productSpinbuttons = page.locator('input[name*="unitPrice" i], input[name*="quantity" i], input[name*="discount" i], input[name*="taxRate" i]');
  68  | 		this.unitPriceInput = page.locator('input[name*="unitPrice" i]').first();
  69  | 		this.quantityInput = page.locator('input[name*="quantity" i]').first();
  70  | 		this.discountInput = page.locator('input[name*="discount" i]').first();
  71  | 		this.taxRateInput = page.locator('input[name*="taxRate" i]').first();
  72  | 		this.packageWeightInput = page.getByRole('textbox', { name: 'Kg' }).first();
  73  | 		this.packageDimensionInputs = page.getByRole('textbox', { name: 'Cm' });
  74  | 		this.orderNumberInput = page.getByRole('textbox', { name: 'Order Number' });
  75  | 		this.createOrderButton = page.getByRole('button', { name: /^Create Order$/i });
  76  | 	}
  77  | 
  78  | 	async open() {
  79  | 		await this.page.goto('/manage-orders', { waitUntil: 'domcontentloaded' });
  80  | 		await this.waitForLoad();
  81  | 	}
  82  | 
  83  | 	async openCreateOrder() {
  84  | 		await this.addOrderButton.waitFor({ state: 'visible', timeout: 15000 });
  85  | 		await this.addOrderButton.click();
  86  | 		await expect(this.createOrderHeading).toBeVisible({ timeout: 30000 });
  87  | 	}
  88  | 
  89  | 	async createOrder(details: OrderDetails) {
  90  | 		await this.openCreateOrder();
  91  | 
  92  | 		await this.mobileInputs.first().fill(details.customerMobile);
  93  | 		await this.fullNameInputs.first().fill(details.customerName);
  94  | 		await this.addressInputs.first().fill(details.address);
  95  | 		await this.pincodeInputs.first().fill(details.pincode);
  96  | 		if (details.email) {
  97  | 			await this.emailInputs.first().fill(details.email);
  98  | 		}
  99  | 		await this.selectPaymentMethod(details.paymentMethod ?? 'COD');
  100 | 		await this.billingSameAsDeliveryCheckbox.check();
  101 | 
  102 | 		await this.skuInput.fill(details.sku);
  103 | 		await this.productNameInput.fill(details.productName);
  104 | 		await this.unitPriceInput.fill(details.unitPrice);
  105 | 		await this.quantityInput.fill(details.quantity);
  106 | 		await this.discountInput.fill(details.discount ?? '0');
  107 | 		await this.taxRateInput.fill(details.taxRate ?? '18');
  108 | 
  109 | 		await this.packageWeightInput.fill(details.deadWeight);
  110 | 		await this.packageDimensionInputs.nth(0).fill(details.length);
  111 | 		await this.packageDimensionInputs.nth(1).fill(details.breadth);
  112 | 		await this.packageDimensionInputs.nth(2).fill(details.height);
  113 | 		await this.orderNumberInput.fill(details.orderNumber);
  114 | 
  115 | 		await this.createOrderButton.click();
  116 | 		const orderNumberText = this.page.getByText(details.orderNumber, { exact: true }).first();
  117 | 		await expect(orderNumberText, `Expected created order ${details.orderNumber} to appear in the orders list.`)
  118 | 			.toBeVisible({ timeout: 30000 });
  119 | 
  120 | 		const orderCard = orderNumberText.locator('xpath=ancestor::*[.//button[normalize-space(.)="View Order"]][1]');
  121 | 		await expect(orderCard.getByText(new RegExp(`^${details.paymentMethod ?? 'COD'}$`, 'i')))
> 122 | 			.toBeVisible();
      |     ^ Error: expect(locator).toBeVisible() failed
  123 | 	}
  124 | 
  125 | 	async selectPaymentMethod(paymentMethod: 'COD' | 'Prepaid') {
  126 | 		const paymentOption = this.page.getByText(paymentMethod, { exact: true }).last();
  127 | 
  128 | 		await paymentOption.waitFor({ state: 'visible', timeout: 15000 });
  129 | 		await paymentOption.click();
  130 | 		await expect(this.page.getByText('Please select a payment method', { exact: true })).toBeHidden({ timeout: 5000 });
  131 | 	}
  132 | 
  133 | 	async createShipment(orderNumber: string) {
  134 | 		const orderNumberText = this.page.getByText(orderNumber, { exact: true }).first();
  135 | 		await expect(orderNumberText, `Expected the newly created order ${orderNumber} to be visible.`)
  136 | 			.toBeVisible({ timeout: 30000 });
  137 | 
  138 | 		const orderCard = orderNumberText.locator('xpath=ancestor::*[.//button[normalize-space(.)="View Order"]][1]');
  139 | 		const openShipmentButton = orderCard.getByRole('button', { name: /^Ship$/i });
  140 | 		await openShipmentButton.waitFor({ state: 'visible', timeout: 15000 });
  141 | 		await openShipmentButton.click();
  142 | 
  143 | 		await expect(this.page.getByRole('heading', { name: /^Order Details$/i })).toBeVisible({ timeout: 15000 });
  144 | 
  145 | 		await this.page.locator('.flex.flex-col.items-center.justify-center.py-12')
  146 | 			.waitFor({ state: 'hidden', timeout: 30000 });
  147 | 
  148 | 		const drawer = this.page.locator('.fixed.right-0').first();
  149 | 		const courierShipButtons = drawer.getByRole('button', { name: /^SHIP\s*(>>)?$/i });
  150 | 		await expect(courierShipButtons.first()).toBeVisible({ timeout: 15000 });
  151 | 		const courierCount = await courierShipButtons.count();
  152 | 		const failedCouriers: string[] = [];
  153 | 
  154 | 		for (let index = 0; index < courierCount; index++) {
  155 | 			const shipButton = courierShipButtons.nth(index);
  156 | 			const courierOption = shipButton.locator('xpath=ancestor::div[.//button[normalize-space(.)="SHIP"]][1]');
  157 | 			const courierName = (await courierOption.innerText()).replace(/\s+/g, ' ').trim();
  158 | 
  159 | 			await shipButton.scrollIntoViewIfNeeded();
  160 | 			await shipButton.click();
  161 | 
  162 | 			let attemptResult: 'shipped' | 'failed' | 'pending' = 'pending';
  163 | 			let errorMessage = '';
  164 | 			for (let poll = 0; poll < 30; poll++) {
  165 | 				const rowText = await orderCard.isVisible()
  166 | 					? await orderCard.innerText({ timeout: 1000 })
  167 | 					: '';
  168 | 				const hasShipmentStatus = /Order Status\s+(?:Packed|Manifested|Dispatch(?:ed)?|Shipped|In Transit)\b/i.test(rowText);
  169 | 				const hasAwb = /Tracking \(AWB\)\s+(?!NA\b)[A-Z0-9-]+/i.test(rowText);
  170 | 
  171 | 				if (hasShipmentStatus || hasAwb) {
  172 | 					attemptResult = 'shipped';
  173 | 					break;
  174 | 				}
  175 | 
  176 | 				const errorToast = this.page
  177 | 					.locator('[role="alert"], [role="status"], [data-sonner-toast]')
  178 | 					.filter({ hasText: /unauthorized|failed|error|unable|not available|try again|suspicious/i })
  179 | 					.last();
  180 | 				if (await errorToast.isVisible().catch(() => false)) {
  181 | 					attemptResult = 'failed';
  182 | 					errorMessage = (await errorToast.innerText()).replace(/\s+/g, ' ').trim();
  183 | 					const closeToast = errorToast.getByRole('button', { name: /close/i });
  184 | 					if (await closeToast.isVisible().catch(() => false)) {
  185 | 						await closeToast.click();
  186 | 					}
  187 | 					break;
  188 | 				}
  189 | 
  190 | 				await this.page.waitForTimeout(500);
  191 | 			}
  192 | 
  193 | 			if (attemptResult === 'shipped') {
  194 | 				return;
  195 | 			}
  196 | 
  197 | 			if (attemptResult === 'failed') {
  198 | 				failedCouriers.push(`${courierName}: ${errorMessage}`);
  199 | 				continue;
  200 | 			}
  201 | 
  202 | 			throw new Error(
  203 | 				`Shipment attempt with courier "${courierName}" did not show a success status or an explicit failure. ` +
  204 | 				`Stopped to avoid creating a duplicate shipment for order ${orderNumber}.`,
  205 | 			);
  206 | 		}
  207 | 
  208 | 		throw new Error(
  209 | 			`Could not ship order ${orderNumber}; all ${courierCount} courier options failed. ` +
  210 | 			failedCouriers.join(' | '),
  211 | 		);
  212 | 	}
  213 | 
  214 | 	async cancelShipment(orderNumber: string) {
  215 | 		const drawer = this.page.locator('.fixed.right-0').first();
  216 | 		if (await drawer.isVisible()) {
  217 | 			await drawer.getByRole('button').first().click();
  218 | 			await expect(drawer).toBeHidden({ timeout: 10000 });
  219 | 		}
  220 | 
  221 | 		const packedTab = this.page.getByRole('tab', { name: /^Packed(?:\s+\d+)?$/i });
  222 | 		await packedTab.click();
```