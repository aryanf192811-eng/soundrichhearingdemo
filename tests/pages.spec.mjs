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

    // layout: no sideways scrolling, and no box touching the screen edge (outside swipe rows)
    const layout = await page.evaluate(() => {
      const vw = document.documentElement.clientWidth, out = [];
      if (document.documentElement.scrollWidth > vw + 1) out.push('page scrolls sideways: ' + document.documentElement.scrollWidth);
      for (const e of document.querySelectorAll('.card, .answer, .table-wrap, .faq-item, .alert, .inline-cta, .clinic-card, .step, .brand-hero-card, .consult-form')) {
        const r = e.getBoundingClientRect(); if (!r.width) continue;
        let q = e.parentElement, scroller = false; while (q) { const o = getComputedStyle(q).overflowX; if ((o === 'auto' || o === 'scroll') && q.scrollWidth > q.clientWidth) { scroller = true; break; } q = q.parentElement; }
        if (scroller) continue;
        if (r.left < 8 || r.right > vw - 8) out.push(e.className + ' at ' + Math.round(r.left) + '/' + Math.round(vw - r.right));
      }
      return out.slice(0, 5);
    });
    expect(layout, 'layout at phone width').toEqual([]);
    expect(errors, 'console, page and CSP errors').toEqual([]);
  });
}

test('unknown URL shows the 404 page', async ({ page }) => {
  const res = await page.goto('/this-page-does-not-exist/');
  expect(res.status()).toBe(404);
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('a[href^="tel:"]:visible').first()).toBeVisible();
});
