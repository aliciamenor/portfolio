(() => {
  'use strict';

  const FALLBACK_H1 = "Hi, I'm Alicia";
  const H1 = () => (window.i18n && window.i18n.t('hero.h1')) || FALLBACK_H1;

  const els = {
    progressBar: document.getElementById('progressBar'),
    header: document.getElementById('siteHeader'),
    themeToggle: document.getElementById('themeToggle'),
    langToggle: document.getElementById('langToggle'),
    h1Text: document.getElementById('h1Text'),
    caret: document.getElementById('caret'),
    terminalSlot: document.getElementById('about'),
    terminal: document.getElementById('terminal'),
    termText: document.getElementById('termText'),
    heroHint: document.getElementById('heroHint'),
    contactGlow: document.getElementById('contactGlow')
  };

  let h1n = 0;
  let termOpen = false;
  let tickCount = 0;

  // ===== Dark/light theme toggle =====
  function setTheme(theme) {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    localStorage.setItem('theme', theme);
    els.themeToggle.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    els.themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
    if (theme === 'dark') els.header.classList.remove('light');
  }
  els.themeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    setTheme(isDark ? 'light' : 'dark');
  });
  setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

  // ===== ES/EN language toggle =====
  function updateLangButton() {
    const lang = (window.i18n && window.i18n.lang) || 'en';
    const target = lang === 'es' ? 'en' : 'es';
    els.langToggle.textContent = target.toUpperCase();
    els.langToggle.setAttribute('aria-label', lang === 'es' ? 'Switch to English' : 'Cambiar a español');
  }
  els.langToggle.addEventListener('click', () => {
    const next = (window.i18n && window.i18n.lang) === 'es' ? 'en' : 'es';
    window.i18n.applyLanguage(next);
  });
  document.addEventListener('langchange', () => {
    updateLangButton();
    // Snap already-typed H1 to the new language instantly (no replay).
    els.h1Text.textContent = H1();
    h1n = H1().length;
    if (termOpen) {
      els.termText.querySelectorAll('.email-emphasis').forEach((el) => el.classList.add('on'));
    }
    els.heroHint.classList.add('show');
    clearInterval(h1Interval);
  });
  updateLangButton();

  // ===== H1 typewriter =====
  function h1Tick() {
    tickCount += 1;
    if (tickCount < 6) return;
    const h1 = H1();
    if (h1n < h1.length) {
      h1n += 1;
      els.h1Text.textContent = h1.slice(0, h1n);
      if (h1n >= h1.length) {
        els.heroHint.classList.add('show');
        clearInterval(h1Interval);
      }
    }
  }
  const h1Interval = setInterval(h1Tick, 58);

  // ===== About email: content is already rendered (no layout shift); just
  // stagger the emphasis (bold/underline/size) in once it scrolls into view. =====
  function openTerminal() {
    termOpen = true;
    els.terminal.classList.add('show');
    const emphasisNodes = els.termText.querySelectorAll('.email-emphasis');
    emphasisNodes.forEach((node, i) => {
      setTimeout(() => node.classList.add('on'), 650 + i * 450);
    });
  }

  // Auto-open the email draft only once the visitor actually scrolls the About
  // section into view, so the emphasis animation is seen, not pre-finished.
  if ('IntersectionObserver' in window) {
    const termObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !termOpen) {
          openTerminal();
          termObserver.disconnect();
        }
      });
    }, { threshold: 0.3 });
    termObserver.observe(els.terminalSlot);
  } else {
    openTerminal();
  }

  // ===== Scroll: progress bar, header theme, hero fade, counters =====
  function onScroll() {
    const y = window.scrollY;
    const vh = window.innerHeight;
    const docH = Math.max(1, document.body.scrollHeight - vh);
    const progressPct = Math.min(1, y / docH) * 100;
    els.progressBar.style.width = progressPct.toFixed(2) + '%';

    const light = y > vh * 0.85 && document.documentElement.getAttribute('data-theme') !== 'dark';
    els.header.classList.toggle('light', light);

    const p = Math.max(0, Math.min(1, y / (vh * 1.3)));
    const fadeOut = Math.max(0, Math.min(1, (1 - p) * 3.4));
    const heroCopy = document.getElementById('heroCopy');
    heroCopy.style.opacity = fadeOut.toFixed(3);
    heroCopy.style.transform = `translateY(${(-p * 26).toFixed(1)}px)`;
    els.heroHint.style.opacity = fadeOut.toFixed(3);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ===== Contact glow follows mouse =====
  const contactSection = document.getElementById('contact');
  window.addEventListener('mousemove', (e) => {
    const rect = contactSection.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      els.contactGlow.style.left = (e.clientX - rect.left) + 'px';
    }
  }, { passive: true });

  // ===== Projects accordion =====
  const caseToggles = Array.from(document.querySelectorAll('.case-toggle'));
  caseToggles.forEach((toggle) => {
    const content = document.getElementById(toggle.getAttribute('aria-controls'));
    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      caseToggles.forEach((t) => {
        t.setAttribute('aria-expanded', 'false');
        document.getElementById(t.getAttribute('aria-controls')).classList.remove('open');
      });
      if (!isOpen) {
        toggle.setAttribute('aria-expanded', 'true');
        content.classList.add('open');
      }
    });
  });

  // ===== Reveal on scroll fallback (for browsers without animation-timeline) =====
  if (!CSS.supports || !CSS.supports('animation-timeline: view()')) {
    document.querySelectorAll('[data-reveal]').forEach(el => el.classList.add('js-reveal'));
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.js-reveal').forEach(el => io.observe(el));
  }
})();
