import { test, expect, DEFAULT_PRODUCT } from '../support/fixtures.js';

test.beforeEach(async ({ cartWithProduct }) => {
  await cartWithProduct.checkout.click();
});

test('checkout requires the customer first name', async ({ checkoutPage }) => {
  await checkoutPage.continue.click();

  await expect(checkoutPage.error).toContainText('First Name is required');
});

test('the order summary shows the selected item and its subtotal', async ({ checkoutPage }) => {
  await checkoutPage.enterShippingDetails();

  await expect(checkoutPage.itemName).toHaveText(DEFAULT_PRODUCT);
  await expect(checkoutPage.subtotal).toHaveText('Item total: $29.99');
});

test('checkout displays the order confirmation', async ({ checkoutPage, page }) => {
  await checkoutPage.enterShippingDetails();
  await checkoutPage.finish.click();

  await expect(page).toHaveURL(/\/checkout-complete\.html$/);
  await expect(checkoutPage.confirmation).toBeVisible();
});
