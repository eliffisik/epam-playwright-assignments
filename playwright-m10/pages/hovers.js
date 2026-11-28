import { THE_INTERNET } from '../support/targets.js';

const FIRST_AVATAR_INDEX = 0;

export class HoversPage {
  constructor(page) {
    this.page = page;
  }

  get firstAvatar() { return this.page.locator('.figure').nth(FIRST_AVATAR_INDEX); }
  get firstAvatarImage() { return this.firstAvatar.getByRole('img', { name: 'User Avatar' }); }
  get firstProfile() { return this.firstAvatar.getByRole('link', { name: 'View profile' }); }
  get firstProfileName() { return this.firstAvatar.getByRole('heading'); }

  async open() {
    await this.page.goto(`${THE_INTERNET}/hovers`);
  }
}
