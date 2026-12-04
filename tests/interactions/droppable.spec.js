const { test, expect } = require('../../fixtures/pages');
const { dragByMouse } = require('../../utils/mouse');

test.describe('Interactions › Droppable', () => {
  test('simple: drop the box on the target @smoke', async ({ droppablePage: p }) => {
    await expect(p.simpleDropZone).toHaveText('Drop here');
    await p.simpleDraggable.dragTo(p.simpleDropZone);
    await expect(p.simpleDropZone).toHaveText('Dropped!');
    await expect(p.simpleDropZone).toHaveClass(/ui-state-highlight/);
  });

  test('accept: the "Not Acceptable" box is rejected', async ({ droppablePage: p, page }) => {
    await p.acceptTab.click();
    await dragByMouse(page, p.notAcceptable, p.acceptDropZone);
    await expect(p.acceptDropZone).toHaveText('Drop here');
  });

  test('accept: the "Acceptable" box is accepted', async ({ droppablePage: p, page }) => {
    await p.acceptTab.click();
    await dragByMouse(page, p.acceptable, p.acceptDropZone);
    await expect(p.acceptDropZone).toHaveText('Dropped!');
  });

  test('prevent propagation: not-greedy inner drop also triggers the outer box', async ({ droppablePage: p, page }) => {
    await p.preventPropagationTab.click();
    await dragByMouse(page, p.ppDragBox, p.notGreedyInner);
    await expect(p.notGreedyInner.locator('p')).toHaveText('Dropped!');
    await expect(p.notGreedyOuter.locator('> p')).toHaveText('Dropped!');
  });

  test('prevent propagation: greedy inner drop does not trigger the outer box', async ({ droppablePage: p, page }) => {
    await p.preventPropagationTab.click();
    await dragByMouse(page, p.ppDragBox, p.greedyInner);
    await expect(p.greedyInner.locator('p')).toHaveText('Dropped!');
    await expect(p.greedyOuter.locator('> p')).toHaveText('Outer droppable');
  });

  test('revert: "Will Revert" goes back after being dropped', async ({ droppablePage: p, page }) => {
    await p.revertTab.click();
    const start = await p.revertable.boundingBox();
    await dragByMouse(page, p.revertable, p.revertDropZone);
    await expect(p.revertDropZone).toHaveText('Dropped!');
    await expect.poll(async () => Math.round((await p.revertable.boundingBox()).x), { timeout: 5_000 }).toBe(Math.round(start.x));
  });

  test('revert: "Not Revert" stays where it was dropped', async ({ droppablePage: p, page }) => {
    await p.revertTab.click();
    const start = await p.notRevertable.boundingBox();
    await dragByMouse(page, p.notRevertable, p.revertDropZone);
    await expect(p.revertDropZone).toHaveText('Dropped!');
    await page.waitForTimeout(1000); // give a revert animation time to run, if any
    expect(Math.round((await p.notRevertable.boundingBox()).x)).not.toBe(Math.round(start.x));
  });
});
