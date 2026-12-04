const { BasePage } = require('../BasePage');

class DragabblePage extends BasePage {
  static section = 'Interactions';
  static menuItem = 'Dragabble'; // sic - the site spells it "Dragabble"
  static path = '/dragabble';

  constructor(page) {
    super(page);
    this.simpleTab = page.locator('#draggableExample-tab-simple');
    this.axisTab = page.locator('#draggableExample-tab-axisRestriction');
    this.containerTab = page.locator('#draggableExample-tab-containerRestriction');
    this.cursorTab = page.locator('#draggableExample-tab-cursorStyle');

    this.dragBox = page.locator('#dragBox');
    this.onlyX = page.locator('#restrictedX');
    this.onlyY = page.locator('#restrictedY');
    this.containmentWrapper = page.locator('#containmentWrapper');
    this.containedBox = this.containmentWrapper.locator('.draggable');
  }
}

module.exports = { DragabblePage };
