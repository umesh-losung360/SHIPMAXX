import { expect, test } from '../fixtures/playwright-test';
import { ORDER_DATA } from '../fixtures/testdata';
import { OrdersPage, OrderDetails } from '../pages/OrdersPage';
import { WalletPage } from '../pages/WalletPage';

test.describe('Shipmaxx wallet', () => {
  test('charges the wallet for a shipment and refunds it after cancellation', async ({ page }) => {
    // Creates, ships and cancels an order, so it needs more time than a single-page test.
    test.slow();
    const ordersPage = new OrdersPage(page);
    const walletPage = new WalletPage(page);
    const order: OrderDetails = {
      ...ORDER_DATA,
      paymentMethod: 'Prepaid',
      orderNumber: `PW-WALLET-${Date.now()}`,
    };

    await ordersPage.open();
    await ordersPage.createOrder(order);
    await ordersPage.createShipment(order.orderNumber);
    const charge = await walletPage.getShippingCharge(order.orderNumber);
    expect(charge).toBeGreaterThan(0);

    await ordersPage.cancelShipment(order.orderNumber);
    expect(await walletPage.getCancellationRefund(order.orderNumber)).toBe(charge);
  });
});
