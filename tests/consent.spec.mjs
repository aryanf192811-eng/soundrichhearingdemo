// Consent Mode v2. Only meaningful on a build with a GTM ID:
//   SR_GTM_ID=GTM-TEST123 npm run build && npx playwright test consent
// On a normal build (no GTM ID) it checks that no tag can load at all.
import { test, expect } from '@playwright/test';
import { prepare } from './helpers.mjs';

test('no GTM ID: no banner and no third-party requests', async ({ page }) => {
  await prepare(page);
  const external = [];
  page.on('request', (r) => { if (!r.url().startsWith('http://localhost:8080')) external.push(r.url()); });
  await page.goto('/');
  test.skip(await page.locator('#consent').count() > 0, 'this build has a GTM ID');
  await page.mouse.move(10, 10);
  await page.waitForTimeout(500);
  expect(external).toEqual([]);
});

test('with GTM ID: denied by default, ad personalisation never granted', async ({ page }) => {
  await prepare(page);
  await page.route(/googletagmanager\.com/, (r) => r.fulfill({ status: 204, body: '' }));
  await page.goto('/');
  test.skip(await page.locator('#consent').count() === 0, 'build without a GTM ID');

  const consent = () => page.evaluate(() => JSON.stringify([...(window.dataLayer || [])].filter((e) => e && e[0] === 'consent').map((e) => [e[1], e[2]])));
  expect(await consent()).toContain('"ad_storage":"denied"');

  const banner = page.locator('#consent');
  await expect(banner).toBeHidden(); // nothing competes with page load
  await page.mouse.wheel(0, 200); // the banner appears on the first interaction
  await expect(banner).toBeVisible({ timeout: 4000 });
  await banner.locator('[data-consent="accept"], [data-consent="all"], [data-consent="granted"]').first().click();
  await expect(banner).toBeHidden();
  const after = await consent();
  expect(after).toContain('"analytics_storage":"granted"');
  expect(after).not.toContain('"ad_personalization":"granted"');
  expect(await page.evaluate(() => localStorage.getItem('sr_consent'))).toBeTruthy();
});
