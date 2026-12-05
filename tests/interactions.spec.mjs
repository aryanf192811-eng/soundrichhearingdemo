// Lead paths and interactive components: booking form, self-check quiz, menu, FAQ, keyboard, privacy of analytics.
import { test, expect } from '@playwright/test';
import { prepare, PHONE } from './helpers.mjs';

const lastOpened = (page) => page.evaluate(() => window.__opened[window.__opened.length - 1]);
const dataLayer = (page) => page.evaluate(() => JSON.stringify(window.dataLayer || []));

test.describe('booking form', () => {
  test('with a lead sheet configured, the lead is saved there with click IDs and a Lead ID', async ({ page }) => {
    const HOOK = 'https://script.google.com/macros/s/TEST123/exec';
    await prepare(page);
    // simulate site.json leadWebhook: add the attribute and allow the endpoint, as the build would
    await page.route('http://localhost:8080/book-appointment/**', async (route) => {
      const res = await route.fetch();
      const html = (await res.text()).replace('<body data-wa=', `<body data-lead="${HOOK}" data-wa=`);
      const csp = res.headers()['content-security-policy'] || '';
      await route.fulfill({ response: res, body: html, headers: { ...res.headers(), 'content-security-policy': csp.replace("connect-src 'self'", "connect-src 'self' https://script.google.com") } });
    });
    let sent = null;
    await page.route(HOOK, (route) => { sent = route.request().postData(); route.fulfill({ status: 200, body: 'ok' }); });
    await page.goto('/book-appointment/?gclid=TESTCLICK123&utm_source=google');
    const form = page.locator('[data-book-form]').first();
    await form.locator('input[name="name"]').fill('Ravi Kumar');
    await form.locator('input[name="phone"]').fill('9876543210');
    await form.locator('input[name="area"]').fill('Model Town');
    await form.locator('select[name="budget"]').selectOption('mid');
    await form.locator('button[type="submit"]').click();
    await expect.poll(() => sent, { timeout: 5000 }).not.toBeNull();
    const lead = JSON.parse(sent);
    expect(lead).toMatchObject({ name: 'Ravi Kumar', phone: '9876543210', area: 'Model Town', budget: 'mid', gclid: 'TESTCLICK123', utm_source: 'google' });
    expect(lead.id).toMatch(/^SR-[A-Z0-9]{7}$/);
    const text = new URL(await lastOpened(page)).searchParams.get('text');
    expect(text).toContain('[Lead ID: ' + lead.id + ']');
    expect(text).not.toContain('TESTCLICK123'); // click IDs never go into WhatsApp
    expect(lead.type).toBe('form');
    // the lead value for bidding follows the budget band
    expect(await dataLayer(page)).toMatch(/"lead_tier":"mid","value":2500,"currency":"INR"/);
  });

  test('ad visitors tapping WhatsApp get a Lead ID row (click ID only, no PII); organic visitors are not logged', async ({ page }) => {
    const HOOK = 'https://script.google.com/macros/s/TEST123/exec';
    await prepare(page);
    await page.route('http://localhost:8080/hearing-aids/**', async (route) => {
      const res = await route.fetch();
      const html = (await res.text()).replace('<body data-wa=', `<body data-lead="${HOOK}" data-wa=`);
      const csp = res.headers()['content-security-policy'] || '';
      await route.fulfill({ response: res, body: html, headers: { ...res.headers(), 'content-security-policy': csp.replace("connect-src 'self'", "connect-src 'self' https://script.google.com") } });
    });
    const sent = [];
    await page.route(HOOK, (route) => { sent.push(route.request().postData()); route.fulfill({ status: 200, body: 'ok' }); });
    await page.goto('/hearing-aids/');
    const wa = page.locator('main a[href^="https://wa.me/"]').first();
    await wa.evaluate((a) => a.addEventListener('click', (e) => e.preventDefault()));
    await wa.click();
    await page.waitForTimeout(500);
    expect(sent).toHaveLength(0); // no ad click: nothing logged
    await page.goto('/hearing-aids/?gclid=ADCLICK9');
    const wa2 = page.locator('main a[href^="https://wa.me/"]').first();
    await wa2.evaluate((a) => a.addEventListener('click', (e) => e.preventDefault()));
    await wa2.click();
    await expect.poll(() => sent.length, { timeout: 5000 }).toBe(1);
    const lead = JSON.parse(sent[0]);
    expect(lead).toMatchObject({ type: 'whatsapp', gclid: 'ADCLICK9', page: '/hearing-aids/' });
    expect(Object.keys(lead)).not.toContain('phone');
    const text = new URL(await wa2.getAttribute('href')).searchParams.get('text');
    expect(text).toContain('[Lead ID: ' + lead.id + ']');
    expect(text).not.toContain('ADCLICK9');
  });

  test('rejects empty, bad names and bad numbers', async ({ page }) => {
    await prepare(page);
    await page.goto('/book-appointment/');
    const form = page.locator('[data-book-form]').first();
    const submit = form.locator('button[type="submit"]');

    await submit.click();
    await expect(form.locator('input[name="name"]')).toHaveAttribute('aria-invalid', 'true');
    await expect(form.locator('.field-error').first()).toBeVisible();

    await form.locator('input[name="name"]').fill('R2D2 <script>');
    await form.locator('input[name="phone"]').fill('12345');
    await submit.click();
    await expect(form.locator('input[name="name"]')).toHaveAttribute('aria-invalid', 'true');
    await expect(form.locator('input[name="phone"]')).toHaveAttribute('aria-invalid', 'true');
    expect(await page.evaluate(() => window.__opened.length)).toBe(0);
  });

  test('valid entry opens WhatsApp with a clean message and no PII in analytics', async ({ page }) => {
    const errors = await prepare(page);
    await page.goto('/book-appointment/?utm_source=google&utm_medium=cpc&utm_campaign=test<b>');
    const form = page.locator('[data-book-form]').first();
    await form.locator('input[name="name"]').fill('  Asha   Verma ');
    await form.locator('input[name="phone"]').fill('+91 98765-43210');
    await form.locator('select[name="when"]').selectOption({ index: 3 });
    await form.locator('input[name="area"]').fill(' Model   Town ');
    await form.locator('select[name="budget"]').selectOption('premium');
    await form.locator('textarea').fill('Saturday morning\u0007 please');
    await form.locator('button[type="submit"]').click();

    const url = new URL(await lastOpened(page));
    expect(url.hostname).toBe('wa.me');
    expect(url.pathname).toBe(`/${PHONE}`);
    const text = url.searchParams.get('text');
    expect(text).toContain('Name: Asha Verma');
    expect(text).toContain('Mobile: 98765 43210');
    expect(text).toContain('Best time to call: Evening (4 PM to 6 PM)');
    expect(text).toContain('Note: Saturday morning please');
    expect(text).toContain('Area: Model Town');
    expect(text).toContain('Budget: Premium');
    expect(text).not.toContain('Lead ID'); // no lead sheet configured on this build
    expect(text).toContain('[Ref: google/cpc/testb]');
    expect(text).not.toMatch(/[<>\u0007]/);
    await expect(form.locator('.form-status')).toContainText('WhatsApp is opening');

    const dl = await dataLayer(page);
    expect(dl).toContain('generate_lead');
    expect(dl).toContain('"centre":"dwarka_centre"');
    expect(dl).toContain('"lead_tier":"premium"');
    expect(dl).not.toMatch(/Asha|98765|hearing test|Free hearing|Model Town/i);
    expect(errors).toEqual([]);
  });
});

test('self-check quiz scores, hands off to WhatsApp, and keeps the score out of analytics', async ({ page }) => {
  const errors = await prepare(page);
  await page.goto('/hearing-test-online/');
  await page.locator('input[name="who"][value="parent"]').check();
  for (let i = 1; i <= 10; i++) await page.locator(`input[name="q${i}"]`).first().check(); // first option = "Yes" (2 points)
  await page.locator('[data-quiz] button[type="submit"]').click();

  const result = page.locator('#quiz-result');
  await expect(result).toBeVisible();
  await expect(result.locator('[data-quiz-score]')).toHaveText('20');
  await expect(result.locator('[data-quiz-title]')).toHaveText('Many signs of hearing difficulty');
  const href = await result.locator('[data-quiz-wa]').getAttribute('href');
  const url = new URL(href);
  expect(url.hostname).toBe('wa.me');
  expect(url.searchParams.get('text')).toContain('for my parent');

  const dl = await dataLayer(page);
  expect(dl).toContain('quiz_complete');
  expect(dl).not.toMatch(/score|band|Many signs/i);
  expect(errors).toEqual([]);
});

test('quiz will not score until every question is answered', async ({ page }) => {
  await prepare(page);
  await page.goto('/hearing-test-online/');
  await page.locator('input[name="q1"]').first().check();
  await page.locator('[data-quiz] button[type="submit"]').click();
  await expect(page.locator('#quiz-result')).toBeHidden();
});

test('mobile menu opens, closes with Escape, and restores scrolling', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'mobile only');
  await prepare(page);
  await page.goto('/');
  const btn = page.locator('#hamburgerBtn');
  await btn.click();
  await expect(btn).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('#mobileMenu')).toHaveClass(/open/);
  await page.keyboard.press('Escape');
  await expect(btn).toHaveAttribute('aria-expanded', 'false');
  expect(await page.evaluate(() => document.body.style.overflow)).toBe('');
});

test('FAQ answers open from the keyboard', async ({ page }) => {
  await prepare(page);
  await page.goto('/faq/');
  const item = page.locator('details.faq-item').first();
  await item.locator('summary').focus();
  await page.keyboard.press('Enter');
  await expect(item).toHaveAttribute('open', '');
});

test('skip link is the first tab stop and moves focus to main', async ({ page, isMobile }) => {
  test.skip(isMobile, 'keyboard test on desktop');
  await prepare(page);
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skip = page.locator(':focus');
  await expect(skip).toHaveAttribute('href', '#main');
  await expect(skip).toBeVisible();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#main$/);
});
