const { test, expect } = require('../../fixtures/pages');

test.describe('Widgets › Slider', () => {
  test('starts at 25', async ({ sliderPage: p }) => {
    await expect(p.slider).toHaveValue('25');
    await expect(p.sliderValue).toHaveValue('25');
  });

  for (const value of [0, 50, 100]) {
    test(`set the slider to ${value}`, async ({ sliderPage: p }) => {
      await p.setValue(value);
      await expect(p.sliderValue).toHaveValue(String(value));
    });
  }

  test('arrow keys move the slider one step @smoke', async ({ sliderPage: p }) => {
    await p.slider.focus();
    await p.slider.press('ArrowRight');
    await p.slider.press('ArrowRight');
    await expect(p.sliderValue).toHaveValue('27');
    await p.slider.press('ArrowLeft');
    await expect(p.sliderValue).toHaveValue('26');
  });
});
