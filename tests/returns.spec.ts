import { test } from '../fixtures/playwright-test';
import { RETURN_DATA } from '../fixtures/testdata';
import { ReturnDetails, ReturnsPage } from '../pages/ReturnsPage';

test.describe('Shipmaxx returns', () => {
  test('creates a return order', async ({ page }) => {
    const returnsPage = new ReturnsPage(page);
    const details: ReturnDetails = {
      ...RETURN_DATA,
      orderNumber: `PW-RETURN-${Date.now()}`,
    };

    await returnsPage.open();
    await returnsPage.createReturn(details);
    await returnsPage.expectReturnListed(details);
  });
});
