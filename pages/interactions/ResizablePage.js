const { BasePage } = require('../BasePage');

class ResizablePage extends BasePage {
  static section = 'Interactions';
  static menuItem = 'Resizable';
  static path = '/resizable';

  constructor(page) {
    super(page);
    this.restrictedBox = page.locator('#resizableBoxWithRestriction');
    this.freeBox = page.locator('#resizable');
  }

  /** Drag the bottom-right handle of a box by (dx, dy) pixels. */
  async resizeBy(box, dx, dy) {
    const handle = box.locator('.react-resizable-handle');
    // Put the box at the top of the viewport so there is room to drag downwards without scrolling
    await box.evaluate((el) => el.scrollIntoView({ block: 'start' }));
    const hb = await handle.boundingBox();
    const x = hb.x + hb.width / 2;
    const y = hb.y + hb.height / 2;
    await this.page.mouse.move(x, y);
    await this.page.mouse.down();
    await this.page.mouse.move(x + dx, y + dy, { steps: 15 });
    await this.page.mouse.up();
  }

  async size(box) {
    const b = await box.boundingBox();
    return { width: Math.round(b.width), height: Math.round(b.height) };
  }
}

module.exports = { ResizablePage };
