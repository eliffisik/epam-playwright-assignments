import { test, expect, DEFAULT_PRODUCT } from '../support/fixtures.js';

test('a mobile shopper can tap to add a product and open the cart', async ({ inventoryPage, cartPage, page }) => {
  await inventoryPage.open();
  await inventoryPage.tapProductAndOpenCart(DEFAULT_PRODUCT);

  await expect(page).toHaveURL(/\/cart\.html$/);
  await expect(cartPage.item(DEFAULT_PRODUCT)).toBeVisible();
});
