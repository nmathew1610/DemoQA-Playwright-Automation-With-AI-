const { BasePage } = require('../BasePage');

class UploadDownloadPage extends BasePage {
  static section = 'Elements';
  static menuItem = 'Upload and Download';
  static path = '/upload-download';

  constructor(page) {
    super(page);
    this.downloadButton = page.locator('#downloadButton');
    this.uploadInput = page.locator('#uploadFile');
    this.uploadedFilePath = page.locator('#uploadedFilePath');
  }

  async download() {
    const [download] = await Promise.all([this.page.waitForEvent('download'), this.downloadButton.click()]);
    return download;
  }

  async upload(filePath) {
    await this.uploadInput.setInputFiles(filePath);
  }
}

module.exports = { UploadDownloadPage };
