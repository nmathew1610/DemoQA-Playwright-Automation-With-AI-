const path = require('path');
const fs = require('fs');
const { test, expect } = require('../../fixtures/pages');

test.describe('Elements › Upload and Download', () => {
  test('download saves sampleFile.jpeg @smoke', async ({ uploadDownloadPage: p }, testInfo) => {
    const download = await p.download();
    expect(download.suggestedFilename()).toBe('sampleFile.jpeg');

    const savedTo = testInfo.outputPath(download.suggestedFilename());
    await download.saveAs(savedTo);
    const bytes = fs.readFileSync(savedTo);
    expect(bytes.length).toBeGreaterThan(1000);
    expect(bytes.subarray(0, 3)).toEqual(Buffer.from([0xff, 0xd8, 0xff])); // JPEG magic number
  });

  test('upload shows the uploaded file path', async ({ uploadDownloadPage: p }) => {
    await p.upload(path.join(__dirname, '../../test-data/files/sample.txt'));
    await expect(p.uploadedFilePath).toHaveText('C:\\fakepath\\sample.txt');
  });

  test('upload from an in-memory buffer', async ({ uploadDownloadPage: p }) => {
    await p.uploadInput.setInputFiles({ name: 'report.csv', mimeType: 'text/csv', buffer: Buffer.from('a,b\n1,2') });
    await expect(p.uploadedFilePath).toContainText('report.csv');
  });
});
