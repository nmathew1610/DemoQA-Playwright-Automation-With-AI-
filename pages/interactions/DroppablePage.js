const { BasePage } = require('../BasePage');

class DroppablePage extends BasePage {
  static section = 'Interactions';
  static menuItem = 'Droppable';
  static path = '/droppable';

  constructor(page) {
    super(page);
    const simple = page.locator('#simpleDropContainer');
    this.simpleTab = page.locator('#droppableExample-tab-simple');
    this.simpleDraggable = simple.locator('#draggable');
    this.simpleDropZone = simple.locator('#droppable');

    const accept = page.locator('#acceptDropContainer');
    this.acceptTab = page.locator('#droppableExample-tab-accept');
    this.acceptable = accept.locator('#acceptable');
    this.notAcceptable = accept.locator('#notAcceptable');
    this.acceptDropZone = accept.locator('#droppable');

    const pp = page.locator('#ppDropContainer');
    this.preventPropagationTab = page.locator('#droppableExample-tab-preventPropogation');
    this.ppDragBox = pp.locator('#dragBox');
    this.notGreedyOuter = pp.locator('#notGreedyDropBox');
    this.notGreedyInner = pp.locator('#notGreedyInnerDropBox');
    this.greedyOuter = pp.locator('#greedyDropBox');
    this.greedyInner = pp.locator('#greedyDropBoxInner');

    const revert = page.locator('#revertableDropContainer');
    this.revertTab = page.locator('#droppableExample-tab-revertable');
    this.revertable = revert.locator('#revertable');
    this.notRevertable = revert.locator('#notRevertable');
    this.revertDropZone = revert.locator('#droppable');
  }
}

module.exports = { DroppablePage };
