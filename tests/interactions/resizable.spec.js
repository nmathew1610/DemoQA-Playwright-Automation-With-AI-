const { test, expect } = require('../../fixtures/pages');

test.describe('Interactions › Resizable', () => {
  test('restricted box starts at 200x200', async ({ resizablePage: p }) => {
    expect(await p.size(p.restrictedBox)).toEqual({ width: 200, height: 200 });
  });

  test('restricted box grows by the dragged amount @smoke', async ({ resizablePage: p }) => {
    await p.resizeBy(p.restrictedBox, 100, 50);
    expect(await p.size(p.restrictedBox)).toEqual({ width: 300, height: 250 });
  });

  test('restricted box cannot exceed 500x300', async ({ resizablePage: p }) => {
    await p.resizeBy(p.restrictedBox, 600, 600);
    expect(await p.size(p.restrictedBox)).toEqual({ width: 500, height: 300 });
  });

  test('restricted box cannot shrink below 150x150', async ({ resizablePage: p }) => {
    await p.resizeBy(p.restrictedBox, -200, -200);
    expect(await p.size(p.restrictedBox)).toEqual({ width: 150, height: 150 });
  });

  test('unrestricted box can be resized freely', async ({ resizablePage: p }) => {
    const before = await p.size(p.freeBox);
    await p.resizeBy(p.freeBox, 150, 120);
    const after = await p.size(p.freeBox);
    expect(after.width).toBe(before.width + 150);
    expect(after.height).toBe(before.height + 120);
  });
});
