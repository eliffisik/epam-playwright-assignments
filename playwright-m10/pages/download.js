import { THE_INTERNET } from '../support/targets.js';

export class DownloadPage {
  constructor(page) {
    this.page = page;
  }

  get fileLink() { return this.page.locator('#content a[href^="download/"]').first(); }

  async open() {
    await this.page.goto(`${THE_INTERNET}/download`);
  }

  async downloadFirstFile() {
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      this.fileLink.click(),
    ]);
    return download;
  }
}
