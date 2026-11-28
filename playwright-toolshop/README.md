# Toolshop Playwright tests

Four scenarios for the Toolshop demo: sign in, search by exact product name, add an item to the cart and sort products by price.

## Run locally

From the `playwright-toolshop` folder:

```sh
npm ci
npx playwright install chrome firefox webkit
npm test
```

The suite runs headless in Chrome, Firefox and WebKit. Use `npm test -- --project=firefox` to run only Firefox, or `npx playwright show-report` to open the HTML report.

The suite uses the public demo account by default. To use another account, set `CUSTOMER_EMAIL`, `CUSTOMER_PASSWORD` and `CUSTOMER_NAME`.
