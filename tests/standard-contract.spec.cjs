const {test, expect} = require('@playwright/test');
const fs = require('node:fs');

test('follow an implementation claim to the complete contract and inspect mode parameters', async ({page}) => {
  const guide = fs.readFileSync('data_storytelling/STANDARD_CONTRACT.md','utf8');
  const [example,claim] = Array.from(guide.matchAll(/```json\n([\s\S]*?)\n```/g), m => JSON.parse(m[1]));
  const devices = JSON.parse(fs.readFileSync('data_foundation/device.json','utf8'));
  const host = devices.device[0];
  Object.assign(host, claim);
  await page.route('**/data_foundation/device.json', route => route.fulfill({json:devices}));
  await page.route('**/data_foundation/standard_contract.json', route => route.fulfill({json:{standard_contract:[example]}}));
  await page.goto('/code/browser.html#'+host.id);
  const claims = page.locator('[data-field="standard_compatibility"]');
  await expect(claims).toContainText('standard_contract.example.v1_0.complement');
  await claims.getByRole('link',{name:example.name}).last().click();
  await expect(page.locator('[data-field="revision_history"]')).toContainText('From 1980-06');
  const modes = page.locator('section[aria-label="Modes"]');
  await expect(modes).toContainText('XOR 0xFF');
  await modes.getByRole('button').first().click();
  await expect(modes.getByRole('table')).toBeVisible();
});
