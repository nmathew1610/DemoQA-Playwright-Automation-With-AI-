const { test, expect } = require('../../fixtures/pages');
const { dragByMouse, pagePosition } = require('../../utils/mouse');

/** Position change of an element after dragging it by (dx, dy). */
async function dragAndMeasure(page, locator, dx, dy) {
  const before = await pagePosition(locator);
  await dragByMouse(page, locator, { x: dx, y: dy });
  const after = await pagePosition(locator);
  return { dx: Math.round(after.x - before.x), dy: Math.round(after.y - before.y) };
}

test.describe('Interactions › Dragabble', () => {
  test('simple: the box follows the mouse @smoke', async ({ dragabblePage: p, page }) => {
    const moved = await dragAndMeasure(page, p.dragBox, 150, 80);
    expect(Math.abs(moved.dx - 150)).toBeLessThanOrEqual(10);
    expect(Math.abs(moved.dy - 80)).toBeLessThanOrEqual(10);
  });

  test('axis restriction: "Only X" moves horizontally only', async ({ dragabblePage: p, page }) => {
    await p.axisTab.click();
    const moved = await dragAndMeasure(page, p.onlyX, 120, 90);
    expect(moved.dx).toBeGreaterThan(100);
    expect(moved.dy).toBe(0);
  });

  test('axis restriction: "Only Y" moves vertically only', async ({ dragabblePage: p, page }) => {
    await p.axisTab.click();
    const moved = await dragAndMeasure(page, p.onlyY, 120, 90);
    expect(moved.dx).toBe(0);
    expect(moved.dy).toBeGreaterThan(70);
  });

  test('container restriction: the box stays inside its container', async ({ dragabblePage: p, page }) => {
    await p.containerTab.click();
    await dragByMouse(page, p.containedBox, { x: 2000, y: 2000 });
    const box = await p.containedBox.boundingBox();
    const wrapper = await p.containmentWrapper.boundingBox();
    expect(box.x + box.width).toBeLessThanOrEqual(wrapper.x + wrapper.width + 1);
    expect(box.y + box.height).toBeLessThanOrEqual(wrapper.y + wrapper.height + 1);
  });
});
