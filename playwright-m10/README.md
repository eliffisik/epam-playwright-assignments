# M10 Playwright Practical Part

This branch contains the four M10 practical exercises. The separate graded
Toolshop assignment is in `feature/playwright-toolshop`.

## Run the tests

From this directory, with Node.js and VS Code installed:

```powershell
npm ci
npx playwright install chromium firefox webkit
npm test
npm test -- --project=firefox
npm test -- --project=mobile-chromium
npm test -- iframe.spec.js --project=chromium --debug
npx playwright show-report
```

The full run uses four workers and covers Chromium, Firefox, WebKit and
Pixel 7 emulation. The HTML report retains UI screenshots, video and trace
for failed tests. The API test runs without a browser page.

## Acceptance criteria

| Task | Where to look |
| --- | --- |
| 1. Playwright framework | Page objects in `pages/` expose locators as getters and group related actions. The fixtures are in `support/fixtures.js`, login setup is in `support/global-setup.js`, and runner settings are in `playwright.config.js`. Login demonstrates `type()`, checkout uses `fill()` and `click()`, and the avatar spec demonstrates `hover()`. The API spec validates GitHub's public JSON metadata for The Internet demo. |
| 2. SauceDemo | Three tests each in `login.spec.js`, `cart.spec.js` and `checkout.spec.js`. The `cartWithProduct` fixture adds a backpack in each test's browser context. The suite uses text, CSS, XPath, role and test-ID locators and `hasText` and `nth()` filters. |
| 3. Iframe | `iframe.spec.js` validates typing into the editor and opening its toolbar menu from the main document. Use the debug command above to step through the context change in Playwright Inspector. |
| 4. Files | `files.spec.js` verifies that a download exists on disk. The download path fixture removes its temporary directory after the test. The upload test submits a small text buffer and checks the confirmation and filename. |

Global setup signs in once and snapshots the app's actual authentication
cookie together with session storage. The context fixture restores the
cookie and injects the captured session storage and username on the
SauceDemo origin before app scripts run. Login specs opt out so they can
exercise unauthenticated behavior. Setup state is stored under the ignored
`.auth/` directory.

The exercise explicitly asks for `type()`. The login suite demonstrates
it once. For new tests, use `fill()` for ordinary input and
`pressSequentially()` when individual keystrokes are needed.
