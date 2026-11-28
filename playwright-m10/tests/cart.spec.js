import { test, expect, DEFAULT_PRODUCT, SECOND_PRODUCT } from '../support/fixtures.js';
import { USERNAME } from '../support/auth-state.js';

test('the cart shows the default product for the injected session', async ({ cartWithProduct, page }) => {
  await expect(cartWithProduct.items).toHaveCount(1);
  await expect(cartWithProduct.item(DEFAULT_PRODUCT)).toBeVisible();
  const sessionUsername = await page.evaluate(() => sessionStorage.getItem('session-username'));
  expect(sessionUsername).toBe(USERNAME);
});

test('a product can be removed from the cart', async ({ cartWithProduct, inventoryPage }) => {
  await cartWithProduct.removeProduct(DEFAULT_PRODUCT);

  await expect(cartWithProduct.items).toHaveCount(0);
  await expect(inventoryPage.cartBadge).toBeHidden();
});

test('a second product can be added to the cart', async ({ cartWithProduct, inventoryPage }) => {
  await inventoryPage.open();
  await inventoryPage.addProduct(SECOND_PRODUCT);
  await inventoryPage.cartLink.click();

  await expect(cartWithProduct.items).toHaveCount(2);
  await expect(cartWithProduct.item(DEFAULT_PRODUCT)).toBeVisible();
  await expect(cartWithProduct.item(SECOND_PRODUCT)).toBeVisible();
});
