import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import { LoginPage } from '../pages/login.js';
import { AUTH_STATE, PASSWORD, SAUCE_ORIGIN, USERNAME } from './auth-state.js';

export default async function globalSetup() {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ baseURL: SAUCE_ORIGIN });
    await new LoginPage(page).signIn(USERNAME, PASSWORD);
    await page.waitForURL('**/inventory.html');

    const cookies = await page.context().cookies(SAUCE_ORIGIN);
    const sessionStorage = await page.evaluate(() => Object.fromEntries(Object.entries(window.sessionStorage)));
    // The app uses a cookie. The fixture also exposes the verified identity in sessionStorage.
    const identity = cookies.find(cookie => cookie.name === 'session-username');
    if (!identity) throw new Error('SauceDemo did not set its session-username cookie');
    sessionStorage['session-username'] = identity.value;
    await mkdir(new URL('.', AUTH_STATE), { recursive: true });
    await writeFile(AUTH_STATE, JSON.stringify({ cookies, sessionStorage }));
  } finally {
    await browser.close();
  }
}
