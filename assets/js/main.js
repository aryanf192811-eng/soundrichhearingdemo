/* Soundrich Hearing: site script. Progressive enhancement only; every page works without JS. */
(function () {
  'use strict';
  var d = document, w = window, html = d.documentElement, body = d.body;
  var WA = body.getAttribute('data-wa');
  var LEAD_HOOK = body.getAttribute('data-lead') || ''; // clinic's lead sheet endpoint (site.json leadWebhook); empty = off
  w.dataLayer = w.dataLayer || [];
  function track(event, extra) {
    var data = { event: event, page_path: location.pathname };
    for (var k in extra) data[k] = extra[k];
    w.dataLayer.push(data);
  }

  /* ---------- Attribution: keep ad/campaign source for the visit ---------- */
  var ATTR_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'gclid', 'gbraid', 'wbraid', 'fbclid'];
  var attr = {};
  try {
    attr = JSON.parse(sessionStorage.getItem('sr_attr') || '{}');
    var qs = new URLSearchParams(location.search), found = false;
    ATTR_KEYS.forEach(function (k) { if (qs.get(k)) { attr[k] = qs.get(k).slice(0, 120); found = true; } });
    if (found) sessionStorage.setItem('sr_attr', JSON.stringify(attr));
  } catch (e) { /* storage blocked: attribution is best-effort */ }
  function refTag() {
    var src = attr.utm_source || (attr.gclid || attr.gbraid || attr.wbraid ? 'google-ads' : attr.fbclid ? 'meta-ads' : '');
    if (!src) return '';
    // only short, plain campaign labels go into the WhatsApp text; click IDs (gclid etc.) never do
    var clean = function (v) { return String(v || '').trim().replace(/\s+/g, '-').replace(/[^\w.-]/g, '').slice(0, 40); };
    return ' [Ref: ' + [clean(src), clean(attr.utm_medium), clean(attr.utm_campaign)].filter(Boolean).join('/') + ']';
  }
  // Append the ref tag to every WhatsApp prefill on the page
  if (refTag()) {
    d.querySelectorAll('a[href^="https://wa.me/"]').forEach(function (a) {
      try { var u = new URL(a.href); u.searchParams.set('text', (u.searchParams.get('text') || '') + refTag()); a.href = u.toString(); } catch (e) {}
    });
  }

  /* ---------- Clinic lead sheet (only when site.json leadWebhook is set) ---------- */
  // Lead ID: lets the clinic match a WhatsApp chat or call to its sheet row, and a later sale to the ad click
  function newLeadId() { return 'SR-' + Date.now().toString(36).toUpperCase().slice(-5) + Math.random().toString(36).slice(2, 4).toUpperCase(); }
  function sendLead(lead) {
    lead.ts = new Date().toISOString();
    lead.page = location.pathname;
    ATTR_KEYS.forEach(function (k) { if (attr[k]) lead[k] = attr[k]; });
    try {
      var payload = JSON.stringify(lead);
      if (!(navigator.sendBeacon && navigator.sendBeacon(LEAD_HOOK, new Blob([payload], { type: 'text/plain' }))))
        fetch(LEAD_HOOK, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain' }, body: payload });
    } catch (err) { /* best-effort: the WhatsApp message or call still reaches the clinic */ }
  }
  var LEAD_VALUE = { unsure: 1500, basic: 1000, mid: 2500, premium: 6000 };
  var fromAd = function () { return !!(attr.gclid || attr.gbraid || attr.wbraid || attr.fbclid || attr.utm_source); };

  /* ---------- Conversion tracking (call / WhatsApp / email clicks) ---------- */
  d.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href'), where = a.closest('header,footer,.action-bar,.cta-band');
    where = where ? where.className.split(' ')[0] : 'content';
    var isCall = href.indexOf('tel:') === 0, isWa = href.indexOf('https://wa.me/') === 0;
    // Ad visitors' WhatsApp/call taps get a Lead ID in the clinic sheet (time + ad click ID only: no name, number or health
    // details), so a sale from that chat or call can be credited to the ad. (The booking form logs its own, fuller row.)
    if (LEAD_HOOK && fromAd() && (isCall || isWa)) {
      var id = newLeadId();
      if (isWa) try { var u = new URL(a.href); u.searchParams.set('text', (u.searchParams.get('text') || '').replace(/ \[Lead ID: [\w-]+\]$/, '') + ' [Lead ID: ' + id + ']'); a.href = u.toString(); } catch (err) {}
      sendLead({ id: id, type: isWa ? 'whatsapp' : 'call', where: where });
    }
    if (isCall) track('call_click', { link_location: where });
    else if (isWa) track('whatsapp_click', { link_location: where });
    else if (href.indexOf('mailto:') === 0) track('email_click');
  }, true);

  /* ---------- Header (demo markup): sticky shadow, hamburger + mobile menu ---------- */
  var navbar = d.querySelector('.navbar');
  var onScroll = function () { if (navbar) navbar.classList.toggle('scrolled', w.scrollY > 20); };
  w.addEventListener('scroll', onScroll, { passive: true });
  w.requestAnimationFrame(onScroll); // read scroll position at the next frame, not during startup

  var toggle = d.getElementById('hamburgerBtn');
  var menu = d.getElementById('mobileMenu');
  function setMenu(open) {
    if (!toggle || !menu) return;
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    body.style.overflow = open ? 'hidden' : '';
  }
  if (toggle) toggle.addEventListener('click', function () { setMenu(toggle.getAttribute('aria-expanded') !== 'true'); });
  if (menu) menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  d.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu && menu.classList.contains('open')) { setMenu(false); toggle.focus(); }
  });

  /* ---------- Footer link groups: accordions on phones, always open on larger screens ---------- */
  var phone = w.matchMedia('(max-width: 767px)');
  var accs = d.querySelectorAll('.footer-acc');
  function syncFooter() { for (var i = 0; i < accs.length; i++) accs[i].open = !phone.matches; }
  if (accs.length) {
    syncFooter();
    if (phone.addEventListener) phone.addEventListener('change', syncFooter);
    for (var j = 0; j < accs.length; j++) accs[j].addEventListener('toggle', function (e) { if (!phone.matches && !e.target.open) e.target.open = true; });
  }

  /* ---------- Reveal on scroll (demo classes) ---------- */
  var reveals = d.querySelectorAll('.reveal');
  if ('IntersectionObserver' in w && !w.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('revealed'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -40px 0px', threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else reveals.forEach(function (el) { el.classList.add('revealed'); });

  /* ---------- Booking dialog ---------- */
  var dialog = d.getElementById('book-dialog');
  var lastFocus = null;
  if (dialog && typeof dialog.showModal === 'function') {
    d.addEventListener('click', function (e) {
      var trigger = e.target.closest && e.target.closest('[data-book]');
      if (!trigger || location.pathname === '/book-appointment/') return;
      e.preventDefault();
      setMenu(false);
      lastFocus = trigger;
      dialog.showModal();
      track('booking_open');
    });
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog || e.target.closest('[data-close]')) dialog.close();
    });
    dialog.addEventListener('close', function () { if (lastFocus) lastFocus.focus(); });
  }

  /* ---------- Online hearing self-check ---------- */
  var quiz = d.querySelector('[data-quiz]');
  if (quiz) {
    quiz.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = quiz.elements, score = 0, i, v;
      for (i = 1; i <= 10; i++) { v = f['q' + i].value; if (v === '') { var first = quiz.querySelector('input[name="q' + i + '"]'); first.focus(); first.reportValidity && first.reportValidity(); return; } score += +v; }
      var who = f.who.value, parent = who === 'parent', fam = who === 'family';
      var band = score >= 10 ? 2 : score >= 4 ? 1 : 0;
      var titles = ['Few signs of hearing difficulty', 'Some signs of hearing difficulty', 'Many signs of hearing difficulty'];
      var texts = [
        'Your answers show few common signs of hearing difficulty. A hearing test every year after 60, or sooner if anything changes, keeps a useful record.',
        'Your answers show some common signs of hearing difficulty. A hearing test will show whether there is hearing loss and what would help. The basic test is free.',
        'Your answers show many common signs of hearing difficulty. We recommend a hearing test soon. The basic test is free, and home visits are free in Delhi NCR.'
      ];
      var res = d.getElementById('quiz-result');
      res.querySelector('[data-quiz-score]').textContent = score;
      res.querySelector('[data-quiz-title]').textContent = titles[band];
      res.querySelector('[data-quiz-text]').textContent = texts[band];
      var msg = 'Hello Soundrich Hearing, I took the online hearing self-check' + (parent ? ' for my parent' : fam ? ' for a family member' : '') + '. Score: ' + score + '/20 (' + titles[band].toLowerCase() + '). I would like to book a free hearing test' + (parent || fam ? ', possibly a home visit.' : '.') + refTag();
      res.querySelector('[data-quiz-wa]').href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg);
      res.hidden = false;
      res.focus();
      // privacy: no score, band or answers are sent to analytics, only that the check was completed
      track('quiz_complete');
    });
  }

  /* ---------- Booking form -> WhatsApp ---------- */
  d.querySelectorAll('[data-book-form]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true, first = null;
      // plain text only: drop control characters and collapse whitespace, then cap the length
      var tidy = function (v, max) { return String(v || '').replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max); };
      // Indian mobile: 10 digits starting 6-9, optionally written with +91, 91 or 0 in front
      var mobile = function (v) { var n = String(v).replace(/[\s()-]/g, ''); return /^(?:\+?91|0)?[6-9]\d{9}$/.test(n) ? n.slice(-10) : ''; };
      [['name', function (v) { var t = tidy(v, 60); return t.length >= 2 && /^[^\d<>@#$%^&*={}[\]|\\/:;"~`]+$/.test(t); }], ['phone', function (v) { return !!mobile(v); }]].forEach(function (rule) {
        var input = form.elements[rule[0]], err = d.getElementById(input.id + '-err'), valid = rule[1](input.value);
        input.setAttribute('aria-invalid', String(!valid));
        if (err) err.hidden = valid;
        if (!valid) { ok = false; first = first || input; }
      });
      if (!ok) { first.focus(); return; }
      var f = form.elements;
      var note = tidy(f.message.value, 300);
      var area = f.area ? tidy(f.area.value, 60) : '';
      var tier = f.budget ? f.budget.value : 'unsure';
      var budgetLabel = f.budget && tier !== 'unsure' ? f.budget.options[f.budget.selectedIndex].text : '';
      var leadId = LEAD_HOOK ? newLeadId() : '';
      var msg = 'Hello Soundrich Hearing, I would like to book an appointment.\n' +
        'Name: ' + tidy(f.name.value, 60) + '\n' +
        'Mobile: ' + mobile(f.phone.value).replace(/(\d{5})(\d{5})/, '$1 $2') + '\n' +
        (area ? 'Area: ' + area + '\n' : '') +
        'Visit: ' + f.where.value + '\n' +
        (f.when ? 'Best time to call: ' + f.when.value + '\n' : '') +
        'Need: ' + f.need.value +
        (budgetLabel ? '\nBudget: ' + budgetLabel : '') +
        (note ? '\nNote: ' + note : '') +
        '\n(Page: ' + d.title + ')' + refTag() + (leadId ? ' [Lead ID: ' + leadId + ']' : '');
      var url = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg);
      // The lead is saved to the clinic's own sheet first, so it is never lost if WhatsApp is not sent.
      // This goes only to the clinic's endpoint (never to analytics); click IDs let a sale be credited to the ad.
      if (LEAD_HOOK) sendLead({ id: leadId, type: 'form', name: tidy(f.name.value, 60), phone: mobile(f.phone.value), area: area,
        visit: f.where.value, when: f.when ? f.when.value : '', need: f.need.value, budget: tier, note: note, hp: f.website ? f.website.value : '' });
      // privacy: never send the name, number, area or the stated health need to analytics.
      // The chosen centre and the budget band are not health data: they show where demand is and which leads are premium.
      // value: a starting bid weight per budget band (INR) so Google Ads favours premium leads before real sale values are
      // uploaded; tune it once the sheet shows what each band actually buys.
      track('generate_lead', { lead_type: 'booking_form', centre: String(f.where.value || '').toLowerCase().replace(/[^a-z ]/g, '').trim().replace(/ +/g, '_'),
        lead_tier: tier, value: LEAD_VALUE[tier] || LEAD_VALUE.unsure, currency: 'INR' });
      // open without the 'noopener' feature (it makes open() return null), then cut the opener link
      var win = w.open(url, '_blank');
      if (win) win.opener = null; else location.href = url;
      var status = form.querySelector('.form-status');
      if (status) status.textContent = 'WhatsApp is opening with your details. Press send there to confirm your booking.';
    });
  });

  /* ---------- Jump links: lay out every section first (see .cv in 04-home.css) so they land in the right place ---------- */
  var fullLayout = function () { d.documentElement.classList.remove('cv'); };
  d.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="#"]');
    if (a && a.hash && a.pathname === location.pathname) fullLayout();
  }, true);
  w.addEventListener('hashchange', fullLayout);

  /* ---------- Decorative looping animations start on the first interaction, so loading the page never pays for them ---------- */
  var startAnim = function () { d.documentElement.classList.add('anim'); };
  ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(function (ev) { w.addEventListener(ev, startAnim, { passive: true, once: true }); });

  /* ---------- Consent Mode v2 + Google Tag Manager ----------
     Everything starts denied; nothing is stored until the visitor accepts.
     ad_personalization stays denied even after "Accept": this is a health site, and Google's
     healthcare policy does not allow remarketing on health conditions. */
  var GTM = body.getAttribute('data-gtm');
  if (GTM) {
    var gtag = function () { w.dataLayer.push(arguments); };
    w.gtag = w.gtag || gtag;
    var CKEY = 'sr_consent', choice = null, box = d.getElementById('consent');
    try { choice = JSON.parse(localStorage.getItem(CKEY) || 'null'); } catch (e) { /* storage blocked: stay denied */ }
    var consentState = function (all) {
      var v = all ? 'granted' : 'denied';
      return { ad_storage: v, ad_user_data: v, ad_personalization: 'denied', analytics_storage: v };
    };
    var def = consentState(false); def.wait_for_update = 500;
    gtag('consent', 'default', def);
    gtag('set', 'ads_data_redaction', true);
    if (choice) gtag('consent', 'update', consentState(choice.v === 'all'));
    var saveConsent = function (all) {
      try { localStorage.setItem(CKEY, JSON.stringify({ v: all ? 'all' : 'essential', t: Date.now() })); } catch (e) {}
      gtag('consent', 'update', consentState(all));
      track('consent_update', { consent_choice: all ? 'all' : 'essential' });
      if (box) box.hidden = true;
    };
    if (box) {
      box.addEventListener('click', function (e) {
        var b = e.target.closest('[data-consent]');
        if (b) saveConsent(b.getAttribute('data-consent') === 'all');
      });
      // Show the banner on the first interaction (tap, key, scroll), the moment tags could load, so it never competes with page load
      if (!choice) {
        var showBanner = function () {
          ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(function (ev) { w.removeEventListener(ev, showBanner, { passive: true }); });
          w.requestAnimationFrame(function () { box.hidden = false; });
        };
        ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(function (ev) { w.addEventListener(ev, showBanner, { passive: true }); });
      }
    }
    d.addEventListener('click', function (e) {
      if (!e.target.closest('[data-consent-open]') || !box) return;
      box.hidden = false;
      var first = box.querySelector('button'); if (first) first.focus();
    });

    /* GTM itself loads on the first interaction only (tap, key, scroll), so it never competes with page load.
       Visitors who never interact are not measured; they cannot become a call or WhatsApp lead either. */
    var loaded = false;
    var load = function () {
      if (loaded) return; loaded = true;
      ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(function (ev) { w.removeEventListener(ev, load, { passive: true }); });
      w.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
      if (attr && Object.keys(attr).length) w.dataLayer.push({ event: 'attribution', attribution: attr });
      var s = d.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(GTM);
      d.head.appendChild(s);
    };
    ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(function (ev) { w.addEventListener(ev, load, { passive: true, once: true }); });
  }
})();
