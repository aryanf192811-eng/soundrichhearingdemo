/* Soundrich Hearing: site script. Progressive enhancement only; every page works without JS. */
(function () {
  'use strict';
  var d = document, w = window, html = d.documentElement, body = d.body;
  var WA = body.getAttribute('data-wa');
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
    return ' [Ref: ' + [src, attr.utm_medium, attr.utm_campaign].filter(Boolean).join('/') + ']';
  }
  // Append the ref tag to every WhatsApp prefill on the page
  if (refTag()) {
    d.querySelectorAll('a[href^="https://wa.me/"]').forEach(function (a) {
      try { var u = new URL(a.href); u.searchParams.set('text', (u.searchParams.get('text') || '') + refTag()); a.href = u.toString(); } catch (e) {}
    });
  }

  /* ---------- Conversion tracking (call / WhatsApp / email clicks) ---------- */
  d.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href');
    if (href.indexOf('tel:') === 0) track('call_click', { link_location: a.closest('header,footer,.action-bar,.cta-band') ? a.closest('header,footer,.action-bar,.cta-band').className.split(' ')[0] : 'content' });
    else if (href.indexOf('https://wa.me/') === 0) track('whatsapp_click', { link_location: a.closest('header,footer,.action-bar,.cta-band') ? a.closest('header,footer,.action-bar,.cta-band').className.split(' ')[0] : 'content' });
    else if (href.indexOf('mailto:') === 0) track('email_click');
  });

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

  /* ---------- Booking form -> WhatsApp ---------- */
  d.querySelectorAll('[data-book-form]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true, first = null;
      [['name', function (v) { return v.trim().length > 1; }], ['phone', function (v) { return /^[+]?[\d\s()-]{10,16}$/.test(v.trim()) && v.replace(/\D/g, '').length >= 10; }]].forEach(function (rule) {
        var input = form.elements[rule[0]], err = d.getElementById(input.id + '-err'), valid = rule[1](input.value);
        input.setAttribute('aria-invalid', String(!valid));
        if (err) err.hidden = valid;
        if (!valid) { ok = false; first = first || input; }
      });
      if (!ok) { first.focus(); return; }
      var f = form.elements;
      var msg = 'Hello Soundrich Hearing, I would like to book an appointment.\n' +
        'Name: ' + f.name.value.trim() + '\n' +
        'Mobile: ' + f.phone.value.trim() + '\n' +
        'Visit: ' + f.where.value + '\n' +
        'Need: ' + f.need.value +
        (f.message.value.trim() ? '\nNote: ' + f.message.value.trim() : '') +
        '\n(Page: ' + d.title + ')' + refTag();
      var url = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg);
      track('generate_lead', { lead_type: 'booking_form', lead_need: f.need.value, lead_where: f.where.value });
      var win = w.open(url, '_blank', 'noopener');
      if (!win) location.href = url;
      var status = form.querySelector('.form-status');
      if (status) status.textContent = 'WhatsApp is opening with your details. Press send there to confirm your booking.';
    });
  });

  /* ---------- Decorative looping animations start after first interaction or 4 s, so the first screen settles at once ---------- */
  var startAnim = function () { d.documentElement.classList.add('anim'); };
  ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(function (ev) { w.addEventListener(ev, startAnim, { passive: true, once: true }); });
  w.setTimeout(startAnim, 4000);

  /* ---------- Google Tag Manager: loaded only after first interaction ---------- */
  var GTM = body.getAttribute('data-gtm');
  if (GTM) {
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
