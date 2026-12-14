/* =========================================================
   CRAFT WEB — main.js
   ========================================================= */
(function () {
  'use strict';

  /* ---------- header: shrink on scroll ---------- */
  var header = document.getElementById('header');
  var onScroll = function () {
    if (window.scrollY > 40) header.classList.add('is-scrolled');
    else header.classList.remove('is-scrolled');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- mobile navigation ---------- */
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('nav');

  var closeNav = function () {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'メニューを開く');
    document.body.style.overflow = '';
  };

  var openNav = function () {
    nav.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'メニューを閉じる');
    document.body.style.overflow = 'hidden';
  };

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      if (toggle.getAttribute('aria-expanded') === 'true') closeNav();
      else openNav();
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeNav);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeNav();
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 900) closeNav();
    });
  }

  /* ---------- reveal on scroll ---------- */
  var revealTargets = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    revealTargets.forEach(function (el) { observer.observe(el); });
  } else {
    revealTargets.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- FAQ: one open at a time ---------- */
  var faqItems = document.querySelectorAll('.faq__item');
  faqItems.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (!item.open) return;
      faqItems.forEach(function (other) {
        if (other !== item) other.open = false;
      });
    });
  });

  /* ---------- contact form (mailto) ---------- */
  var form = document.getElementById('contactForm');
  var done = document.getElementById('formDone');
  var doneLink = document.getElementById('formDoneLink');
  var MAIL_TO = 'craftweb.sendai@gmail.com';

  var LABELS = {
    company: '会社名・店名',
    name: 'お名前',
    email: 'メールアドレス',
    tel: '電話番号',
    industry: '業種',
    plan: 'ご希望のプラン',
    message: 'お問い合わせ内容'
  };

  var buildMailto = function () {
    var data = new FormData(form);
    var lines = [];
    Object.keys(LABELS).forEach(function (key) {
      var value = (data.get(key) || '').toString().trim();
      if (value) lines.push(LABELS[key] + '：' + value);
    });
    var who = (data.get('company') || data.get('name') || '').toString().trim();
    var subject = '【CRAFT WEB】ホームページ制作のお問い合わせ' + (who ? '（' + who + '）' : '');
    var body = lines.join('\n') +
      '\n\n--\nCRAFT WEB お問い合わせフォームから送信\n（返信先：' + ((data.get('email') || '').toString().trim() || '未入力') + '）';
    return 'mailto:' + MAIL_TO +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);
  };

  if (form) {
    var clearError = function (field) {
      field.classList.remove('is-error');
      var input = field.querySelector('input, select, textarea');
      if (input) input.removeAttribute('aria-invalid');
    };

    form.querySelectorAll('input, select, textarea').forEach(function (input) {
      input.addEventListener('input', function () {
        var field = input.closest('.field');
        if (field) clearError(field);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var invalid = null;

      form.querySelectorAll('input[required], select[required], textarea[required]').forEach(function (input) {
        var ok = true;
        if (input.type === 'checkbox') {
          ok = input.checked;
        } else if (input.type === 'email') {
          ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
        } else {
          ok = input.value.trim() !== '';
        }

        var field = input.closest('.field') || input.closest('.check');
        if (field) field.classList.toggle('is-error', !ok);
        input.setAttribute('aria-invalid', ok ? 'false' : 'true');

        if (!ok && !invalid) invalid = input;
      });

      if (invalid) {
        if (invalid.type === 'checkbox') {
          invalid.focus();
        } else {
          var f = invalid.closest('.field');
          if (f) f.scrollIntoView({ behavior: 'smooth', block: 'center' });
          invalid.focus({ preventScroll: true });
        }
        if (done) done.hidden = true;
        return;
      }

      var mailto = buildMailto();

      if (doneLink) doneLink.href = mailto;
      if (done) {
        done.hidden = false;
        done.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      window.location.href = mailto;
      form.reset();
    });
  }
})();
