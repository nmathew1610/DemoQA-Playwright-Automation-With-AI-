const { test, expect } = require('../../fixtures/pages');

test.describe('Interactions › Sortable', () => {
  test('list starts in order One..Six', async ({ sortablePage: p }) => {
    expect(await p.order(p.listItems)).toEqual(['One', 'Two', 'Three', 'Four', 'Five', 'Six']);
  });

  test('drag "One" below "Three" in the list @smoke', async ({ sortablePage: p }) => {
    await p.move(p.listItems, 'One', 'Three');
    await expect.poll(() => p.order(p.listItems)).toEqual(['Two', 'Three', 'One', 'Four', 'Five', 'Six']);
  });

  test('drag "Six" to the top of the list', async ({ sortablePage: p }) => {
    await p.move(p.listItems, 'Six', 'One');
    await expect.poll(() => p.order(p.listItems)).toEqual(['Six', 'One', 'Two', 'Three', 'Four', 'Five']);
  });

  test('reorder the grid', async ({ sortablePage: p }) => {
    await p.gridTab.click();
    expect(await p.order(p.gridItems)).toEqual(['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine']);
    await p.move(p.gridItems, 'Nine', 'One');
    await expect.poll(async () => (await p.order(p.gridItems))[0]).toBe('Nine');
  });
});
