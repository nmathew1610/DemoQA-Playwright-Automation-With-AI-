const { test, expect } = require('../../fixtures/pages');

test.describe('Widgets › Tabs', () => {
  test('"What" is selected by default', async ({ tabsPage: p }) => {
    await expect(p.tab('what')).toHaveAttribute('aria-selected', 'true');
    await expect(p.panel('what')).toBeVisible();
  });

  for (const [key, text] of [['origin', 'Contrary to popular belief'], ['use', 'It is a long established fact'], ['what', 'Lorem Ipsum is simply dummy text']]) {
    test(`switch to "${key}" tab`, async ({ tabsPage: p }) => {
      if (key === 'what') await p.tab('origin').click(); // move away first
      await p.tab(key).click();
      await expect(p.tab(key)).toHaveAttribute('aria-selected', 'true');
      await expect(p.panel(key)).toBeVisible();
      await expect(p.panel(key)).toContainText(text);
    });
  }

  test('"More" tab is disabled @smoke', async ({ tabsPage: p }) => {
    await expect(p.tab('more')).toHaveAttribute('aria-disabled', 'true');
    await expect(p.tab('more')).toHaveClass(/disabled/);
    await p.tab('more').click({ force: true });
    await expect(p.panel('more')).toBeHidden();
    // The click changed nothing: "What" is still the selected, visible tab.
    await expect(p.tab('what')).toHaveAttribute('aria-selected', 'true');
    await expect(p.panel('what')).toBeVisible();
  });
});
