const { test, expect } = require('../../fixtures/pages');

test.describe('Widgets › Select Menu', () => {
  test('"Select Value" lists grouped options and selects one @smoke', async ({ selectMenuPage: p }) => {
    await p.selectValue.click();
    await expect(p.selectValue.locator('[class*="-option"]')).toHaveText([
      'Group 1, option 1', 'Group 1, option 2', 'Group 2, option 1', 'Group 2, option 2', 'A root option', 'Another root option',
    ]);
    await p.selectValue.locator('[class*="-option"]', { hasText: 'Group 2, option 1' }).click();
    await expect(p.singleValue(p.selectValue)).toHaveText('Group 2, option 1');
  });

  test('"Select One" selects a title', async ({ selectMenuPage: p }) => {
    await p.choose(p.selectOne, 'Prof.');
    await expect(p.singleValue(p.selectOne)).toHaveText('Prof.');
  });

  test('old style select menu', async ({ selectMenuPage: p }) => {
    await p.oldSelectMenu.selectOption({ label: 'Purple' });
    await expect(p.oldSelectMenu).toHaveValue('4');
    await p.oldSelectMenu.selectOption('red');
    await expect(p.oldSelectMenu.locator('option:checked')).toHaveText('Red');
  });

  test('multiselect drop down: add and remove colours', async ({ selectMenuPage: p }) => {
    await p.choose(p.multiSelect, 'Green');
    await p.choose(p.multiSelect, 'Black');
    await expect(p.multiSelectChips).toHaveText(['Green', 'Black']);
    await p.multiSelect.locator('[class*="multiValue"]', { hasText: 'Green' }).locator('svg').click();
    await expect(p.multiSelectChips).toHaveText(['Black']);
  });

  test('standard multi select', async ({ selectMenuPage: p }) => {
    await p.standardMultiSelect.selectOption(['volvo', 'audi']);
    await expect(p.standardMultiSelect).toHaveValues(['volvo', 'audi']);
  });
});
