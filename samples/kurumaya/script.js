/* GARAGE SENDAI BASE — sample site script */
(function () {
  'use strict';

  var header = document.getElementById('header');
  var demoBar = document.querySelector('.demo-bar');
  var barH = demoBar ? demoBar.offsetHeight : 0;
  document.documentElement.style.setProperty('--bar-h', barH + 'px');
  var onScroll = function () {
    if (window.scrollY > barH - 2) header.classList.add('is-scrolled');
    else header.classList.remove('is-scrolled');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () {
    barH = demoBar ? demoBar.offsetHeight : 0;
    document.documentElement.style.setProperty('--bar-h', barH + 'px');
    onScroll();
  });

  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('nav');
  var closeNav = function () {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'メニューを開く');
    document.body.style.overflow = '';
  };
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      if (toggle.getAttribute('aria-expanded') === 'true') { closeNav(); return; }
      nav.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'メニューを閉じる');
      document.body.style.overflow = 'hidden';
    });
    nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeNav); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeNav(); });
    window.addEventListener('resize', function () { if (window.innerWidth > 900) closeNav(); });
  }

  var targets = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    targets.forEach(function (t) { io.observe(t); });
  } else {
    targets.forEach(function (t) { t.classList.add('is-visible'); });
  }

  /* contact tabs */
  var form = document.getElementById('contactForm');
  var submitBtn = document.getElementById('submitBtn');
  var tabs = document.querySelectorAll('.tab');
  var labels = {
    satei: '無料査定を申し込む',
    visit: '来店予約を申し込む',
    contact: 'お問い合わせを送信する'
  };
  var placeholders = {
    satei: '例）乗り換えを考えていて、今の車の査定をお願いしたいです。',
    visit: '例）在庫のヴェルファイアを見に行きたいです。',
    contact: '例）車検の見積りをお願いしたいです。'
  };

  if (form) {
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var mode = tab.getAttribute('data-mode');
        tabs.forEach(function (t) {
          t.classList.toggle('is-active', t === tab);
          t.setAttribute('aria-selected', t === tab ? 'true' : 'false');
        });
        form.setAttribute('data-mode', mode);
        if (submitBtn) submitBtn.firstChild.textContent = labels[mode];
        var msg = form.querySelector('textarea[name="message"]');
        if (msg) msg.placeholder = placeholders[mode];
        var done = document.getElementById('formDone');
        if (done) done.hidden = true;
      });
    });

    form.querySelectorAll('input, select, textarea').forEach(function (input) {
      input.addEventListener('input', function () {
        var f = input.closest('.field');
        if (f) f.classList.remove('is-error');
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var invalid = null;
      form.querySelectorAll('[required]').forEach(function (input) {
        var ok = input.value.trim() !== '';
        var f = input.closest('.field');
        if (f) f.classList.toggle('is-error', !ok);
        if (!ok && !invalid) invalid = input;
      });
      if (invalid) {
        var f = invalid.closest('.field');
        if (f) f.scrollIntoView({ behavior: 'smooth', block: 'center' });
        invalid.focus({ preventScroll: true });
        var d = document.getElementById('formDone');
        if (d) d.hidden = true;
        return;
      }
      var done = document.getElementById('formDone');
      if (done) { done.hidden = false; done.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
      form.reset();
    });
  }
})();
