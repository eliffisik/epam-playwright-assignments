# Module 10: Playwright exercises

This project tests sign-in, cart and checkout on SauceDemo. It also covers the TinyMCE iframe and file upload and download on The Internet, plus the Toolshop products API.

## Run locally

From the `playwright-m10` folder:

```sh
npm ci
npx playwright install chromium firefox webkit
npm test
```

The full suite runs on Chromium, Firefox and WebKit, with one cart test on an emulated Pixel 7. To run just Firefox or inspect the iframe test:

```sh
npm test -- --project=firefox
npm test -- iframe.spec.js --project=chromium --debug
npx playwright show-report
```

The runner uses four workers. The HTML report keeps screenshots, video and traces when a browser test fails.

The specs are in `tests/` and page objects are in `pages/`. Global setup signs in to SauceDemo once. The fixtures restore the session for tests that need it and add a backpack for the cart and checkout scenarios.
