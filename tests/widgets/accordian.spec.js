const { test, expect } = require('../../fixtures/pages');

test.describe('Widgets › Accordian', () => {
  test('the first section is open by default', async ({ accordianPage: p }) => {
    await expect(p.sectionContent(1)).toBeVisible();
    await expect(p.sectionContent(2)).toBeHidden();
    await expect(p.sectionContent(3)).toBeHidden();
  });

  test('opening a section closes the others @smoke', async ({ accordianPage: p }) => {
    await p.sectionHeading(2).click();
    await expect(p.sectionContent(2)).toBeVisible();
    await expect(p.sectionContent(2)).toContainText('Contrary to popular belief');
    await expect(p.sectionContent(1)).toBeHidden();

    await p.sectionHeading(3).click();
    await expect(p.sectionContent(3)).toBeVisible();
    await expect(p.sectionContent(2)).toBeHidden();
  });

  test('clicking an open section closes it', async ({ accordianPage: p }) => {
    await p.sectionHeading(1).click();
    await expect(p.sectionContent(1)).toBeHidden();
  });

  test('section headings', async ({ accordianPage: p }) => {
    await expect(p.sectionHeading(1)).toHaveText('What is Lorem Ipsum?');
    await expect(p.sectionHeading(2)).toHaveText('Where does it come from?');
    await expect(p.sectionHeading(3)).toHaveText('Why do we use it?');
  });
});
