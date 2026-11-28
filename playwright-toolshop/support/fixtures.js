import { test as base } from '@playwright/test';
import { CatalogPage } from '../pages/catalog.js';
import { LoginPage } from '../pages/login.js';
import { ProductPage } from '../pages/product.js';

export const test = base.extend({
  catalog: async ({ page }, use) => use(new CatalogPage(page)),
  login: async ({ page }, use) => use(new LoginPage(page)),
  product: async ({ page }, use) => use(new ProductPage(page)),
});

export { expect } from '@playwright/test';
