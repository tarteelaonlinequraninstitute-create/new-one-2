/* Tarteela Online Quran Institute - lightweight site JS (no dependencies) */
(function () {
  'use strict';
  var C = {};
  try { var cfgEl = document.getElementById('tq-config'); if (cfgEl) C = JSON.parse(cfgEl.textContent); } catch (e) {}
  var WA = C.whatsapp || '923376058504';
  var ENDPOINT = C.formEndpoint || '';
  var GA = C.ga4 || '', GTM = C.gtm || '', PIXEL = C.metaPixel || '';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- analytics (consent-gated) ---------- */
  window.dataLayer = window.dataLayer || [];
  function track(name, params) {
    try {
      window.dataLayer.push(Object.assign({ event: name }, params || {}));
      if (window.gtag && localStorage.getItem('tq_consent') === 'yes') window.gtag('event', name, params || {});
      if (window.fbq && localStorage.getItem('tq_consent') === 'yes' && name === 'generate_lead') window.fbq('track', 'Lead');
    } catch (e) {}
  }
  function loadScript(src) { var s = document.createElement('script'); s.async = true; s.src = src; document.head.appendChild(s); }
  function loadAnalytics() {
    if (GTM) {
      /* GTM is already loaded in <head> (assets/gtm.js) with consent denied; grant it now */
      window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
      window.gtag('consent', 'update', { ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted', analytics_storage: 'granted' });
    } else if (GA) {
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
      window.gtag('config', GA, { anonymize_ip: true });
      loadScript('https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA));
    }
    if (PIXEL) {
      !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
      window.fbq('init', PIXEL); window.fbq('track', 'PageView');
    }
  }
  var hasTracking = GA || GTM || PIXEL;
  var consent = null; try { consent = localStorage.getItem('tq_consent'); } catch (e) {}
  var banner = $('#consent');
  if (hasTracking) {
    if (consent === 'yes') loadAnalytics();
    else if (consent === null && banner) banner.classList.add('show');
  }
  if (banner) {
    $$('[data-consent]', banner).forEach(function (b) {
      b.addEventListener('click', function () {
        var v = b.getAttribute('data-consent');
        try { localStorage.setItem('tq_consent', v); } catch (e) {}
        banner.classList.remove('show');
        if (v === 'yes') loadAnalytics();
        else if (GTM && window.gtag) window.gtag('consent', 'update', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' });
      });
    });
  }

  /* ---------- mobile nav ---------- */
  var mb = $('.menu-btn'), nav = $('#nav');
  if (mb && nav) {
    mb.addEventListener('click', function () {
      var o = nav.classList.toggle('open');
      mb.setAttribute('aria-expanded', o ? 'true' : 'false');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { nav.classList.remove('open'); mb.setAttribute('aria-expanded', 'false'); $$('.dd[open]').forEach(function (d) { d.removeAttribute('open'); }); }
    });
    document.addEventListener('click', function (e) {
      $$('.dd[open]').forEach(function (d) { if (!d.contains(e.target)) d.removeAttribute('open'); });
    });
  }

  /* ---------- WhatsApp click tracking ---------- */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="https://wa.me/"]');
    if (a) track('whatsapp_click', { link_text: (a.textContent || '').trim().slice(0, 60), page_path: location.pathname });
    var c = e.target.closest && e.target.closest('[data-cta]');
    if (c) track('cta_click', { cta: c.getAttribute('data-cta'), page_path: location.pathname });
  });

  /* ---------- enquiry form ---------- */
  var form = $('#enquiry-form');
  if (form) {
    var started = Date.now();
    var pre = new URLSearchParams(window.__tqQuery !== undefined ? window.__tqQuery : location.search);
    if (pre.get('course')) { var sel = $('[name=course]', form); if (sel) sel.value = pre.get('course'); }
    if (pre.get('plan')) { var m = $('[name=message]', form); if (m && !m.value) m.value = 'I am interested in the ' + pre.get('plan') + ' plan.'; }
    if (pre.get('country')) { var cs = $('[name=country]', form); if (cs) cs.value = pre.get('country'); }

    function setBad(f, bad) { var w = f.closest('.fld'); if (w) w.classList.toggle('bad', bad); f.setAttribute('aria-invalid', bad ? 'true' : 'false'); }
    function validate() {
      var ok = true, first = null;
      $$('[required]', form).forEach(function (f) {
        var v = (f.value || '').trim(), bad = !v;
        if (!bad && f.name === 'whatsapp') bad = !/^\+?[0-9 ()\-]{7,18}$/.test(v) || v.replace(/\D/g, '').length < 7;
        setBad(f, bad); if (bad && !first) first = f; ok = ok && !bad;
      });
      ['age', 'students'].forEach(function (n) { var f = $('[name=' + n + ']', form); if (!f || !f.value.trim()) return; var x = Number(f.value), lo = n === 'age' ? 3 : 1, hi = n === 'age' ? 100 : 10, b = !(x >= lo && x <= hi); setBad(f, b); if (b && !first) first = f; ok = ok && !b; });
      var em = $('[name=email]', form);
      if (em && em.value.trim()) { var badE = !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em.value.trim()); setBad(em, badE); if (badE && !first) first = em; ok = ok && !badE; }
      if (first) first.focus();
      return ok;
    }
    $$('input,select,textarea', form).forEach(function (f) { f.addEventListener('blur', function () { if (f.hasAttribute('required') || f.value) validate._soft && 0; }); });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      // spam protection: honeypot + minimum fill time
      if ($('[name=website]', form).value) return;
      if (!validate()) return;
      try { var tzEl = $('#f-tz', form); if (tzEl) tzEl.value = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
      var d = {}; $$('input,select,textarea', form).forEach(function (f) { if (f.name && f.name !== 'website') d[f.name] = (f.value || '').trim(); });
      var lines = ['Assalamu Alaikum, I would like to enquire about online Quran classes at Tarteela Online Quran Institute.', '',
        'Name: ' + d.name, 'WhatsApp: ' + d.whatsapp, 'Course: ' + d.course,
        d.email ? 'Email: ' + d.email : '', d.country ? 'Country: ' + d.country : '', d.age ? 'Student age: ' + d.age : '',
        d.students && d.students !== '1' ? 'Number of students: ' + d.students : '', d.gender ? 'Teacher preference: ' + d.gender : '',
        d.timing ? 'Preferred timings: ' + d.timing : '', d.tz ? 'My time zone: ' + d.tz : '', d.message ? 'Message: ' + d.message : ''].filter(function (l, i) { return l !== '' || i === 1; });
      var waUrl = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(lines.join('\n'));
      var ok = $('#form-ok'), link = $('#form-wa'), btn = $('button[type=submit]', form);
      link.href = waUrl;
      if (btn) btn.disabled = true;
      function done(saved) {
        track('generate_lead', { form: 'enquiry', course: d.course, country: d.country, saved: saved ? 'yes' : 'no' });
        var s1 = $('#ok-saved'), s2 = $('#ok-wa');
        if (s1) s1.hidden = !saved; if (s2) s2.hidden = saved;
        form.style.display = 'none'; ok.classList.add('show'); ok.focus();
        try { window.open(waUrl, '_blank', 'noopener'); } catch (e) {}
      }
      var wait = Math.max(0, 3500 - (Date.now() - started));
      if (btn) btn.textContent = 'Sending...';
      setTimeout(function () {
      if (ENDPOINT) {
        d._t = Date.now() - started;
        var ctl = window.AbortController ? new AbortController() : null;
        var timer = setTimeout(function () { if (ctl) ctl.abort(); }, 8000);
        fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(d), signal: ctl ? ctl.signal : undefined })
          .then(function (r) { clearTimeout(timer); done(r.ok); }).catch(function () { clearTimeout(timer); done(false); });
      } else { done(false); }
      }, wait);
    });
  }

  /* ---------- blog search + category filter ---------- */
  var q = $('#blog-search');
  if (q) {
    var cards = $$('[data-post]'), chips = $$('[data-cat]'), cat = 'all', count = $('#blog-count');
    function run() {
      var t = q.value.trim().toLowerCase(), n = 0;
      cards.forEach(function (c) {
        var show = (cat === 'all' || c.getAttribute('data-cat-of') === cat) && (!t || c.getAttribute('data-text').indexOf(t) > -1);
        c.hidden = !show; if (show) n++;
      });
      if (count) count.textContent = n ? '' : 'No articles match your search.';
    }
    q.addEventListener('input', run);
    chips.forEach(function (ch) { ch.addEventListener('click', function () { cat = ch.getAttribute('data-cat'); chips.forEach(function (x) { x.setAttribute('aria-pressed', x === ch ? 'true' : 'false'); }); run(); }); });
  }

  /* ---------- motion: scroll reveal + header shadow ---------- */
  (function () {
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var hdr = document.querySelector('.hdr');
    function sc() { if (hdr) hdr.classList.toggle('scrolled', window.scrollY > 8); }
    sc(); window.addEventListener('scroll', sc, { passive: true });
    if (reduce || !('IntersectionObserver' in window)) return;
    document.documentElement.classList.add('js');
    var targets = document.querySelectorAll('main .card, main .steps li, main .sec-h, main .faq, main .empty, main .note, main .cta .wrap, main .prose > h2, main .chips .chip, main .toc');
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    targets.forEach(function (el) {
      var sib = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
      el.style.transitionDelay = Math.min(sib, 6) * 80 + 'ms';
      el.classList.add('rv'); io.observe(el);
    });
    /* clear stagger delay after reveal so hover stays instant */
    document.addEventListener('transitionend', function (e) { if (e.propertyName === 'translate' && e.target.style) e.target.style.transitionDelay = ''; });
  })();
})();

/* PWA: service worker + install button */
(function () {
  try { if ('serviceWorker' in navigator && location.protocol !== 'file:') window.addEventListener('load', function () { navigator.serviceWorker.register('/sw.js').catch(function () {}); }); } catch (e) {}
  var btn = document.getElementById('install-app'), tip = document.getElementById('ios-tip'), ev = null;
  var standalone = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone;
  if (standalone) return;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); ev = e; if (btn) btn.hidden = false; });
  if (btn) btn.addEventListener('click', function () { if (!ev) return; ev.prompt(); ev.userChoice.finally(function () { ev = null; btn.hidden = true; }); });
  window.addEventListener('appinstalled', function () { if (btn) btn.hidden = true; });
  if (tip && /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.MSStream) tip.hidden = false;
})();
