const { BasePage } = require('../BasePage');

class FramesPage extends BasePage {
  static section = 'Alerts, Frame & Windows';
  static menuItem = 'Frames';
  static path = '/frames';

  constructor(page) {
    super(page);
    this.bigFrame = page.frameLocator('#frame1');
    this.smallFrame = page.frameLocator('#frame2');
    this.bigFrameElement = page.locator('#frame1');
    this.smallFrameElement = page.locator('#frame2');
  }
}

class NestedFramesPage extends BasePage {
  static section = 'Alerts, Frame & Windows';
  static menuItem = 'Nested Frames';
  static path = '/nestedframes';

  constructor(page) {
    super(page);
    this.parentFrame = page.frameLocator('#frame1');
    this.childFrame = this.parentFrame.frameLocator('iframe');
  }
}

module.exports = { FramesPage, NestedFramesPage };
