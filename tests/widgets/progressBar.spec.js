const { test, expect } = require('../../fixtures/pages');
const { expectStable } = require('../../utils/mouse');

test.describe('Widgets › Progress Bar', () => {
  test('starts at 0%', async ({ progressBarPage: p }) => {
    await expect(p.progressBar).toHaveText('0%');
    await expect(p.startStopButton).toHaveText('Start');
  });

  test('runs to 100% and offers Reset @smoke', async ({ progressBarPage: p }) => {
    test.slow(); // the bar takes about 10 seconds
    await p.startStopButton.click();
    await expect(p.progressBar).toHaveText('100%', { timeout: 20_000 });
    await expect(p.progressBar).toHaveClass(/bg-success/);
    await expect(p.resetButton).toBeVisible();

    await p.resetButton.click();
    await expect(p.progressBar).toHaveText('0%');
    await expect(p.startStopButton).toHaveText('Start');
  });

  test('can be stopped part-way', async ({ progressBarPage: p }) => {
    await p.startStopButton.click();
    await expect(p.startStopButton).toHaveText('Stop');
    await expect.poll(() => p.value()).toBeGreaterThanOrEqual(20);
    await p.startStopButton.click();
    await expect(p.startStopButton).toHaveText('Start');

    expect(await p.value()).toBeLessThan(100);
    await expectStable(() => p.value()); // prove it no longer moves
  });
});
