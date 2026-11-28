import { test, expect } from '../support/fixtures.js';
test('hovering over the first avatar reveals its profile', async ({ hoversPage }) => {
  await hoversPage.open();
  await expect(hoversPage.firstProfile).toBeHidden();
  await hoversPage.firstAvatarImage.hover();

  await expect(hoversPage.firstProfileName).toHaveText('name: user1');
  await expect(hoversPage.firstProfile).toBeVisible();
});
