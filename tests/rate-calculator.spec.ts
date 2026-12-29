import { test } from '../fixtures/playwright-test';
import { RATE_DATA } from '../fixtures/testdata';
import { RateCalculatorPage } from '../pages/RateCalculatorPage';

test.describe('Shipmaxx rate calculator', () => {
  test('shows courier prices for valid pincodes', async ({ page }) => {
    const rateCalculatorPage = new RateCalculatorPage(page);

    await rateCalculatorPage.open();
    await rateCalculatorPage.calculate(RATE_DATA);
    await rateCalculatorPage.expectCourierPrices();
  });
});
