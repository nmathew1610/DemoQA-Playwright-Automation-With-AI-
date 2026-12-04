const { test, expect } = require('../../fixtures/pages');

test.describe('Widgets › Auto Complete', () => {
  test('suggestions match the typed text', async ({ autoCompletePage: p }) => {
    await p.multipleInput.fill('r');
    await expect(p.options).toHaveText(['Red', 'Green', 'Purple']);
  });

  test('select several colours @smoke', async ({ autoCompletePage: p }) => {
    await p.addColor('Re', 'Red');
    await p.addColor('Bl', 'Blue');
    await p.addColor('Gre', 'Green');
    await expect(p.multipleChips).toHaveText(['Red', 'Blue', 'Green']);
  });

  test('remove one colour and then clear all', async ({ autoCompletePage: p }) => {
    await p.addColor('Red');
    await p.addColor('Blue');
    await p.addColor('Black');
    await p.multipleRemoveButtons.nth(1).click();
    await expect(p.multipleChips).toHaveText(['Red', 'Black']);
    await p.clearAllButton.click();
    await expect(p.multipleChips).toHaveCount(0);
  });

  test('no suggestions for unknown text', async ({ autoCompletePage: p }) => {
    await p.multipleInput.fill('xyz');
    await expect(p.options).toHaveCount(0);
    await p.multipleInput.press('Enter');
    await expect(p.multipleChips).toHaveCount(0);
  });

  test('single select keeps only the last choice', async ({ autoCompletePage: p }) => {
    await p.selectSingle('Gre', 'Green');
    await expect(p.singleValue).toHaveText('Green');
    await p.selectSingle('Ye', 'Yellow');
    await expect(p.singleValue).toHaveText('Yellow');
  });
});
