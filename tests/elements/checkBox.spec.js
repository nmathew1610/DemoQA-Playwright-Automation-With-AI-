const { test, expect } = require('../../fixtures/pages');

const ALL_NODES = [
  'Home', 'Desktop', 'Notes', 'Commands', 'Documents', 'WorkSpace', 'React', 'Angular', 'Veu',
  'Office', 'Public', 'Private', 'Classified', 'General', 'Downloads', 'Word File.doc', 'Excel File.doc',
];

test.describe('Elements › Check Box', () => {
  test('tree starts collapsed with only Home visible', async ({ checkBoxPage: cb }) => {
    await expect(cb.nodeTitles).toHaveText(['Home']);
    await expect(cb.result).toBeHidden();
  });

  test('expand all and collapse all', async ({ checkBoxPage: cb }) => {
    await cb.expandAll();
    await expect(cb.nodeTitles).toHaveText(ALL_NODES);
    await cb.collapseAll();
    await expect(cb.nodeTitles).toHaveText(['Home']);
  });

  test('checking Home selects every node @smoke', async ({ checkBoxPage: cb }) => {
    await cb.toggle('Home');
    await expect(cb.checkbox('Home')).toBeChecked();
    await expect(cb.selectedItems).toHaveText([
      'home', 'desktop', 'notes', 'commands', 'documents', 'workspace', 'react', 'angular', 'veu',
      'office', 'public', 'private', 'classified', 'general', 'downloads', 'wordFile', 'excelFile',
    ]);
  });

  test('checking a leaf node selects only that node', async ({ checkBoxPage: cb }) => {
    await cb.expandAll();
    await cb.toggle('Notes');
    await expect(cb.selectedItems).toHaveText(['notes']);
    await expect(cb.checkbox('Desktop')).not.toBeChecked();
  });

  test('checking every child checks the parent', async ({ checkBoxPage: cb }) => {
    await cb.expandAll();
    await cb.toggle('Word File.doc');
    await cb.toggle('Excel File.doc');
    await expect(cb.checkbox('Downloads')).toBeChecked();
    await expect(cb.selectedItems).toHaveText(['downloads', 'wordFile', 'excelFile']);
  });

  test('unchecking removes the selection', async ({ checkBoxPage: cb }) => {
    await cb.toggle('Home');
    await cb.toggle('Home');
    await expect(cb.checkbox('Home')).not.toBeChecked();
    await expect(cb.result).toBeHidden();
  });
});
