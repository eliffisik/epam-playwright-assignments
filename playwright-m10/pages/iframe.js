import { THE_INTERNET } from '../support/targets.js';

export class IframePage {
  constructor(page) {
    this.page = page;
  }

  get editor() { return this.page.frameLocator('iframe').locator('body#tinymce'); }
  get editMenu() { return this.page.getByRole('menuitem', { name: 'Edit', exact: true }); }
  get selectAll() { return this.page.getByRole('menuitem', { name: /^Select all/i }); }

  async open() {
    await this.page.goto(`${THE_INTERNET}/iframe`);
  }
}
