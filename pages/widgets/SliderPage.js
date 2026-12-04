const { BasePage } = require('../BasePage');

class SliderPage extends BasePage {
  static section = 'Widgets';
  static menuItem = 'Slider';
  static path = '/slider';

  constructor(page) {
    super(page);
    this.slider = page.locator('input[type=range]');
    this.sliderValue = page.locator('#sliderValue');
  }

  async setValue(value) {
    await this.slider.fill(String(value));
  }
}

module.exports = { SliderPage };
