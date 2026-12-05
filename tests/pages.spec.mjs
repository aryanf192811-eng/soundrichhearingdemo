// Every page: loads, no console/CSP errors, one h1, well-formed Call and WhatsApp links.
import { test, expect } from '@playwright/test';
import { prepare, sitePaths, PHONE } from './helpers.mjs';

for (const path of sitePaths()) {
  test(`page ${path}`, async ({ page }) => {
    const errors = await prepare(page);
    const res = await page.goto(path, { waitUntil: 'load' });
    expect(res.status(), 'HTTP status').toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('main#main')).toHaveCount(1);

    const tel = await page.locator('a[href^="tel:"]').evaluateAll((as) => as.map((a) => a.getAttribute('href')));
    expect(tel.length, 'has a Call link').toBeGreaterThan(0);
    for (const href of tel) expect(href).toBe(`tel:+${PHONE}`);

    const wa = await page.locator('a[href*="wa.me"]').evaluateAll((as) => as.map((a) => a.getAttribute('href')));
    for (const href of wa) {
      const url = new URL(href);
      expect(url.protocol).toBe('https:');
      expect(url.hostname).toBe('wa.me');
      expect(url.pathname).toBe(`/${PHONE}`);
    }

    expect(await page.locator('a[href^="javascript:"]').count()).toBe(0);
    expect(errors, 'console, page and CSP errors').toEqual([]);
  });
}

test('unknown URL shows the 404 page', async ({ page }) => {
  const res = await page.goto('/this-page-does-not-exist/');
  expect(res.status()).toBe(404);
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('a[href^="tel:"]').first()).toBeVisible();
});
