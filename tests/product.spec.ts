import { test } from '../fixtures/playwright-test';
import { PRODUCT_DATA } from '../fixtures/testdata';
import { ProductDetails, ProductPage } from '../pages/ProductPage';

test.describe('Shipmaxx products', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/', {
      waitUntil: 'domcontentloaded',
    });
  });

  test('logs in and adds a product with complete details', async ({ page }) => {
    const productPage = new ProductPage(page);
    const product: ProductDetails = {
      ...PRODUCT_DATA,
    };

    await productPage.open();
    await productPage.ensureProduct(product);
    await productPage.expectProductVisible(product.sku, product.productName);
  });

  test('creates a product with a unique SKU', async ({ page }) => {
    const productPage = new ProductPage(page);
    const uniqueId = Date.now();
    const product: ProductDetails = {
      ...PRODUCT_DATA,
      sku: `PW-SKU-${uniqueId}`,
      productName: `Playwright Product ${uniqueId}`,
    };

    await productPage.open();
    await productPage.createProduct(product);
    await productPage.expectProductVisible(product.sku, product.productName);
  });

  test('rejects missing required fields and a duplicate SKU', async ({ page }) => {
    const productPage = new ProductPage(page);

    await productPage.open();
    await productPage.ensureProduct({ ...PRODUCT_DATA });
    await productPage.openCreateProductDialog();
    await productPage.nextButton.click();
    await productPage.expectFormErrors([
      'SKU is required',
      'Product name is required',
      'Unit price is required',
      'Dead weight is required',
      'Length is required',
      'Breadth is required',
      'Height is required',
    ]);

    await productPage.skuInput.fill(PRODUCT_DATA.sku);
    await productPage.productNameInput.fill(PRODUCT_DATA.productName);
    await productPage.expectFormErrors(['SKU already exists. Please enter a unique SKU.']);
  });
});
