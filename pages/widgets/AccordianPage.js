const { BasePage } = require('../BasePage');

class AccordianPage extends BasePage {
  static section = 'Widgets';
  static menuItem = 'Accordian'; // sic - the site spells it "Accordian"
  static path = '/accordian';

  /** @param {1|2|3} n */
  sectionHeading(n) {
    return this.page.locator(`#section${n}Heading`);
  }

  /** @param {1|2|3} n */
  sectionContent(n) {
    return this.page.locator(`#section${n}Content`);
  }
}

module.exports = { AccordianPage };
