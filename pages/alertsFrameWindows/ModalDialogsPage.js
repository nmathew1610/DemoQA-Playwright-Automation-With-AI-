const { BasePage } = require('../BasePage');

class ModalDialogsPage extends BasePage {
  static section = 'Alerts, Frame & Windows';
  static menuItem = 'Modal Dialogs';
  static path = '/modal-dialogs';

  constructor(page) {
    super(page);
    this.smallModalButton = page.locator('#showSmallModal');
    this.largeModalButton = page.locator('#showLargeModal');
    this.modal = page.locator('.modal-content');
    this.modalTitle = this.modal.locator('.modal-title');
    this.modalBody = this.modal.locator('.modal-body');
    this.headerCloseButton = this.modal.locator('button.close');
    this.closeSmallButton = page.locator('#closeSmallModal');
    this.closeLargeButton = page.locator('#closeLargeModal');
  }
}

module.exports = { ModalDialogsPage };
