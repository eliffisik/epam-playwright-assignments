import { THE_INTERNET } from '../support/targets.js';

export class UploadPage {
  constructor(page) {
    this.page = page;
  }

  get input() { return this.page.locator('#file-upload'); }
  get button() { return this.page.getByRole('button', { name: 'Upload' }); }
  get confirmation() { return this.page.getByRole('heading', { name: 'File Uploaded!' }); }
  get uploadedFilename() { return this.page.locator('#uploaded-files'); }

  async open() {
    await this.page.goto(`${THE_INTERNET}/upload`);
  }

  async upload(file) {
    await this.input.setInputFiles(file);
    await this.button.click();
  }
}
