// axe-core WCAG 2.2 AA checks on one page of each template.
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { prepare } from './helpers.mjs';

const TEMPLATES = [
  '/', '/about/', '/book-appointment/', '/contact/', '/faq/',
  '/hearing-aids/', '/hearing-aids/brands/phonak/', '/hearing-aids/brands/phonak-vs-signia/',
  '/hearing-aid-price/', '/hi/hearing-aid-price/', '/services/bera-test/', '/hearing-test-online/',
  '/hearing-loss/symptoms/', '/clinics/dwarka/', '/blog/', '/blog/how-hearing-aids-work/',
  '/lp/hearing-aids/', '/privacy-policy/'
];

for (const path of TEMPLATES) {
  test(`axe ${path}`, async ({ page }) => {
    await prepare(page);
    await page.goto(path);
    const { violations } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
      .analyze();
    const summary = violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`);
    expect(summary).toEqual([]);
  });
}
