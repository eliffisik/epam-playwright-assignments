import { test, expect } from '../support/fixtures.js';
import { ASSERTION_TIMEOUT_MS, customer } from '../support/settings.js';

test('Sign in with valid credentials', async ({ login, page }) => {
  await login.signIn(customer);

  await expect(page).toHaveURL(/\/account\/?$/);
  await expect(login.accountTitle).toHaveText('My account');
  await expect(login.accountMenu).toHaveText(customer.name);
});

test('Search for a product using its exact name', async ({ catalog, product }) => {
  const name = 'Long Nose Pliers';
  await catalog.search(name);
  const match = catalog.productLink(name);

  await expect(match).toBeVisible();
  await match.click();
  await expect(product.name).toHaveText(name);
});

test('Add an available product to the shopping cart', async ({ catalog, product }) => {
  const name = 'Slip Joint Pliers';
  const quantity = 1;
  await catalog.search(name);
  await catalog.productLink(name).click();
  await expect(product.cartQuantity).toBeHidden();
  await product.addToCart(quantity);

  await expect(product.successToast).toContainText('Product added');
  await expect(product.cartQuantity).toHaveText(String(quantity));
});

test('Sort catalog products by price from low to high', async ({ catalog }) => {
  await catalog.sortByAscendingPrice();

  await expect(async () => {
    const amounts = await catalog.displayedPrices();
    expect(amounts.length).toBeGreaterThan(1);
    expect(amounts.every(amount => Number.isFinite(amount) && amount > 0)).toBe(true);
    expect(amounts).toEqual([...amounts].sort((a, b) => a - b));
  }).toPass({ timeout: ASSERTION_TIMEOUT_MS });
});
