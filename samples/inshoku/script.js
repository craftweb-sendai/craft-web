/* 炭火焼鳥 蔵之助 — sample site script */
(function () {
  'use strict';

  /* header */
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

  /* mobile nav */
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
    window.addEventListener('resize', function () { if (window.innerWidth > 980) closeNav(); });
  }

  /* reveal */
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

  /* reservation modal */
  var modal = document.getElementById('reserveModal');
  var lastFocus = null;

  var openModal = function () {
    if (!modal) return;
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    closeNav();
    var first = modal.querySelector('input, select, textarea, button');
    if (first) setTimeout(function () { first.focus(); }, 60);
  };

  var closeModal = function () {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  };

  document.querySelectorAll('[data-reserve]').forEach(function (btn) {
    btn.addEventListener('click', openModal);
  });

  if (modal) {
    modal.querySelectorAll('[data-close]').forEach(function (el) {
      el.addEventListener('click', closeModal);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeModal(); closeNav(); }
      if (e.key === 'Tab' && !modal.hidden) {
        var focusables = modal.querySelectorAll('button, input, select, textarea, a[href]');
        if (!focusables.length) return;
        var firstEl = focusables[0];
        var lastEl = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) { e.preventDefault(); lastEl.focus(); }
        else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); firstEl.focus(); }
      }
    });
  }

  /* reservation form (demo) */
  var form = document.getElementById('reserveForm');
  var done = document.getElementById('reserveDone');
  if (form) {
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
        if (done) done.hidden = true;
        return;
      }
      if (done) { done.hidden = false; done.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
      form.reset();
    });
  }
})();
