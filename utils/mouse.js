/**
 * Drag one element onto another with real mouse moves (in small steps).
 * Libraries such as jQuery UI and react-sortable-hoc ignore a single jump,
 * so this is more reliable than locator.dragTo() for them.
 * @param {import('@playwright/test').Page} page
 * @param {import('@playwright/test').Locator} source
 * @param {import('@playwright/test').Locator | {x: number, y: number}} target  a locator, or an offset from the source centre
 */
async function dragByMouse(page, source, target, steps = 20) {
  // Centre the element so the drag does not start next to the viewport edge (which auto-scrolls)
  await source.evaluate((el) => el.scrollIntoView({ block: 'center', inline: 'center' }));
  const s = await source.boundingBox();
  const sx = s.x + s.width / 2;
  const sy = s.y + s.height / 2;
  let tx;
  let ty;
  if ('boundingBox' in target) {
    const t = await target.boundingBox();
    tx = t.x + t.width / 2;
    ty = t.y + t.height / 2;
  } else {
    tx = sx + target.x;
    ty = sy + target.y;
  }
  await page.mouse.move(sx, sy);
  await page.mouse.down();
  await page.mouse.move(sx + 5, sy + 5);
  await page.mouse.move(tx, ty, { steps });
  await page.mouse.up();
}

/** Element position relative to the document, so page scrolling does not affect it. */
async function pagePosition(locator) {
  return locator.evaluate((el) => {
    const r = el.getBoundingClientRect();
    return { x: r.left + window.scrollX, y: r.top + window.scrollY, width: r.width, height: r.height };
  });
}

module.exports = { dragByMouse, pagePosition };
