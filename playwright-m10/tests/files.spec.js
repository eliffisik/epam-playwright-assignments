import { stat } from 'node:fs/promises';
import { test, expect } from '../support/fixtures.js';

test('the downloaded file exists on disk', async ({ downloadPage, downloadPath }) => {
  await downloadPage.open();
  await expect(downloadPage.fileLink).toBeVisible();
  const filename = (await downloadPage.fileLink.textContent()).trim();
  const download = await downloadPage.downloadFirstFile();
  await download.saveAs(downloadPath);

  expect((await stat(downloadPath)).isFile()).toBe(true);
  expect(download.suggestedFilename()).toBe(filename);
});

test('the upload confirmation lists the submitted file', async ({ uploadPage }) => {
  await uploadPage.open();
  const filename = 'epam-playwright-demo.txt';
  await uploadPage.upload({
    name: filename,
    mimeType: 'text/plain',
    buffer: Buffer.from('Sample text for the EPAM Playwright exercise.'),
  });

  await expect(uploadPage.confirmation).toBeVisible();
  await expect(uploadPage.uploadedFilename).toHaveText(filename);
});
