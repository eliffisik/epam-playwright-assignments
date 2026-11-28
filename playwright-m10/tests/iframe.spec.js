import { test, expect } from '../support/fixtures.js';
test.beforeEach(async ({ iframePage }) => {
  await iframePage.open();
});

test('text can be entered in the iframe editor', async ({ iframePage }) => {
  await expect(iframePage.editor).toBeEditable();
  await iframePage.editor.fill('The iframe editor works.');

  await expect(iframePage.editor).toHaveText('The iframe editor works.');
});

test('the editor toolbar remains accessible in the main document', async ({ iframePage }) => {
  await expect(iframePage.editor).toContainText('Your content goes here.');
  await iframePage.editor.click();

  await iframePage.editMenu.click();
  await expect(iframePage.selectAll).toBeVisible();
});
