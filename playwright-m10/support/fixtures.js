import { test as base, expect } from '@playwright/test';
import { mkdir, readFile, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { CartPage } from '../pages/cart.js';
import { CheckoutPage } from '../pages/checkout.js';
import { DownloadPage } from '../pages/download.js';
import { HoversPage } from '../pages/hovers.js';
import { IframePage } from '../pages/iframe.js';
import { InventoryPage } from '../pages/inventory.js';
import { LoginPage } from '../pages/login.js';
import { UploadPage } from '../pages/upload.js';
import { AUTH_STATE, SAUCE_ORIGIN } from './auth-state.js';

export const DEFAULT_PRODUCT = 'Sauce Labs Backpack';
export const SECOND_PRODUCT = 'Sauce Labs Bike Light';

export const test = base.extend({
  signedIn: [true, { option: true }],
  context: async ({ context, signedIn }, use) => {
    if (signedIn) {
      const { cookies, sessionStorage } = JSON.parse(await readFile(AUTH_STATE, 'utf8'));
      await context.addCookies(cookies);
      await context.addInitScript(({ origin, entries }) => {
        if (location.origin !== origin) return;
        for (const [key, value] of Object.entries(entries)) {
          window.sessionStorage.setItem(key, value);
        }
      }, { origin: SAUCE_ORIGIN, entries: sessionStorage });
    }
    await use(context);
  },
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  inventoryPage: async ({ page }, use) => use(new InventoryPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  checkoutPage: async ({ page }, use) => use(new CheckoutPage(page)),
  iframePage: async ({ page }, use) => use(new IframePage(page)),
  hoversPage: async ({ page }, use) => use(new HoversPage(page)),
  downloadPage: async ({ page }, use) => use(new DownloadPage(page)),
  uploadPage: async ({ page }, use) => use(new UploadPage(page)),
  downloadPath: async ({}, use, testInfo) => {
    const directory = testInfo.outputPath('downloads');
    await mkdir(directory, { recursive: true });
    try {
      await use(join(directory, 'downloaded-file'));
    } finally {
      await rm(directory, { recursive: true, force: true });
    }
  },
  cartWithProduct: async ({ inventoryPage, cartPage }, use) => {
    await inventoryPage.open();
    await inventoryPage.addProduct(DEFAULT_PRODUCT);
    await inventoryPage.cartLink.click();
    await use(cartPage);
  },
});

export { expect };
