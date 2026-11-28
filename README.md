# EPAM Playwright Assignments

I used Playwright to automate user flows on SauceDemo and Toolshop. Each assignment is on its own branch with a separate pull request.

## Get started

Install Node.js 20 or later, then clone the repo:

```sh
git clone https://github.com/eliffisik/epam-playwright-assignments.git
cd epam-playwright-assignments
```

## Module 10

I set up page objects and fixtures for signing in to SauceDemo, adding and removing cart items, and completing checkout. I also tested the TinyMCE iframe and file transfers on The Internet, and checked the Toolshop products API.

From the repository root:

```sh
git switch feature/playwright-m10
cd playwright-m10
npm ci
npx playwright install chromium firefox webkit
npm test
```

The full run passed 46 tests across Chromium, Firefox, WebKit, and a Pixel 7 mobile project. [Module 10 pull request](https://github.com/eliffisik/epam-playwright-assignments/pull/1)

## Toolshop

I automated four Toolshop scenarios: signing in, searching by exact product name, adding an item to the cart, and sorting products from lowest to highest price.

From the repository root:

```sh
git switch feature/playwright-toolshop
cd playwright-toolshop
npm ci
npx playwright install chrome firefox webkit
npm test
```

All 12 tests passed across Chrome, Firefox, and WebKit. [Toolshop pull request](https://github.com/eliffisik/epam-playwright-assignments/pull/2)

Run `npx playwright show-report` from either project folder to open its HTML report.
