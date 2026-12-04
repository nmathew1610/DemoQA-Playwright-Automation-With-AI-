const { test, expect } = require('../../fixtures/pages');

test.describe('Alerts, Frame & Windows › Alerts', () => {
  test('simple alert @smoke', async ({ alertsPage: p }) => {
    const dialog = await p.clickAndHandleDialog(p.alertButton);
    expect(dialog).toEqual({ type: 'alert', message: 'You clicked a button' });
  });

  test('alert that appears after 5 seconds', async ({ alertsPage: p }) => {
    const dialog = await p.clickAndHandleDialog(p.timerAlertButton, { timeout: 10_000 });
    expect(dialog).toEqual({ type: 'alert', message: 'This alert appeared after 5 seconds' });
  });

  test('confirm box - accept', async ({ alertsPage: p }) => {
    const dialog = await p.clickAndHandleDialog(p.confirmButton, { accept: true });
    expect(dialog).toEqual({ type: 'confirm', message: 'Do you confirm action?' });
    await expect(p.confirmResult).toHaveText('You selected Ok');
  });

  test('confirm box - dismiss', async ({ alertsPage: p }) => {
    await p.clickAndHandleDialog(p.confirmButton, { accept: false });
    await expect(p.confirmResult).toHaveText('You selected Cancel');
  });

  test('prompt box - enter a name', async ({ alertsPage: p }) => {
    const dialog = await p.clickAndHandleDialog(p.promptButton, { promptText: 'Nivi' });
    expect(dialog).toEqual({ type: 'prompt', message: 'Please enter your name' });
    await expect(p.promptResult).toHaveText('You entered Nivi');
  });

  test('prompt box - cancel shows no result', async ({ alertsPage: p }) => {
    await p.clickAndHandleDialog(p.promptButton, { accept: false });
    await expect(p.promptResult).toHaveCount(0);
  });
});
