const { test, expect } = require('../../fixtures/pages');

test.describe('Interactions › Selectable', () => {
  test('select list items @smoke', async ({ selectablePage: p }) => {
    await p.listItem('Cras justo odio').click();
    await p.listItem('Morbi leo risus').click();
    await expect(p.listItem('Cras justo odio')).toHaveClass(/active/);
    await expect(p.listItem('Morbi leo risus')).toHaveClass(/active/);
    await expect(p.listItems.and(p.page.locator('.active'))).toHaveCount(2);
  });

  test('clicking a selected list item unselects it', async ({ selectablePage: p }) => {
    await p.listItem('Dapibus ac facilisis in').click();
    await p.listItem('Dapibus ac facilisis in').click();
    await expect(p.listItem('Dapibus ac facilisis in')).not.toHaveClass(/active/);
  });

  test('select grid items', async ({ selectablePage: p }) => {
    await p.gridTab.click();
    for (const n of ['One', 'Five', 'Nine']) await p.gridItem(n).click();
    for (const n of ['One', 'Five', 'Nine']) await expect(p.gridItem(n)).toHaveClass(/active/);
    await expect(p.gridItem('Two')).not.toHaveClass(/active/);
  });
});
