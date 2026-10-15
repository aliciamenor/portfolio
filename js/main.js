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
    contactGlow: document.getElementById('contactGlow'),
    heroCopy: document.getElementById('heroCopy'),
    photoWrap: document.getElementById('photoWrap'),
    stageGrade: document.getElementById('stageGrade'),
    stageVeil: document.getElementById('stageVeil'),
    stageFade: document.getElementById('stageFade'),
    navToggle: document.getElementById('navToggle'),
    mobileNav: document.getElementById('mobileNav'),
    logo: document.querySelector('.logo')
  };

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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

  // ===== Logo: scroll to top without leaving #top in the URL =====
  els.logo.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  // ===== Analytics: count CV downloads (Vercel Web Analytics custom event) =====
  document.querySelectorAll('a[href$=".pdf"]').forEach((a) => {
    a.addEventListener('click', () => {
      if (typeof window.va === 'function') window.va('event', { name: 'cv_download' });
    });
  });

  // ===== Mobile nav (hamburger) =====
  function closeMobileNav() {
    els.navToggle.setAttribute('aria-expanded', 'false');
    els.mobileNav.classList.remove('open');
  }
  els.navToggle.addEventListener('click', () => {
    const open = els.navToggle.getAttribute('aria-expanded') === 'true';
    els.navToggle.setAttribute('aria-expanded', open ? 'false' : 'true');
    els.mobileNav.classList.toggle('open', !open);
  });
  els.mobileNav.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMobileNav));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMobileNav(); });
  document.addEventListener('click', (e) => {
    if (!els.mobileNav.classList.contains('open')) return;
    if (els.mobileNav.contains(e.target) || els.navToggle.contains(e.target)) return;
    closeMobileNav();
  });
  window.addEventListener('resize', () => { if (window.innerWidth > 860) closeMobileNav(); }, { passive: true });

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

  // ===== Scroll: progress bar, header theme, hero fade, photo zoom =====

  const clamp01 = (n) => Math.max(0, Math.min(1, n));
  // Smooth ramp between two progress values, so the veil and grade don't
  // switch on abruptly at the edges of their range.
  const ramp = (n, from, to) => {
    const t = clamp01((n - from) / (to - from));
    return t * t * (3 - 2 * t);
  };

  // Distance from the top of the page to the moment the About email fills the
  // screen. That whole stretch is the pinned stage, so it's also the runway the
  // zoom plays over. Re-measured on resize (vh units change with the viewport).
  let pinEnd = 1;
  function measure() {
    pinEnd = Math.max(1, els.terminalSlot.getBoundingClientRect().top + window.scrollY);
  }

  function onScroll() {
    const y = window.scrollY;
    const docH = Math.max(1, document.body.scrollHeight - window.innerHeight);
    els.progressBar.style.width = (Math.min(1, y / docH) * 100).toFixed(2) + '%';

    // Stage progress: 0 at the top of the hero, 1 when the email is centred.
    // The three beats are deliberately kept apart so they never overlap:
    //   0 → .30  copy is readable, photo starts easing in
    //   .30 → .52  copy fades and lifts away
    //   .55 → .95  dark hero grade gives way to the page-coloured veil
    const sp = clamp01(y / pinEnd);

    // Push in toward her face. Smoothstep rather than ease-out, so the move
    // starts gently under the copy instead of lurching on the first scroll.
    if (!reduceMotion) {
      els.photoWrap.style.setProperty('--zoom', (1 + 0.42 * ramp(sp, 0, 1)).toFixed(4));
    }

    const fade = ramp(sp, 0.30, 0.52);
    els.heroCopy.style.opacity = (1 - fade).toFixed(3);
    els.heroCopy.style.transform = `translateY(${(-fade * 34).toFixed(1)}px)`;
    els.heroHint.style.opacity = (1 - ramp(sp, 0.18, 0.34)).toFixed(3);

    els.stageGrade.style.opacity = (1 - 0.85 * ramp(sp, 0.55, 0.95)).toFixed(3);
    const veil = ramp(sp, 0.55, 0.95);
    els.stageVeil.style.opacity = (0.88 * veil).toFixed(3);
    els.stageFade.style.opacity = veil.toFixed(3);

    // Header flips to its light treatment once the veil has mostly landed.
    const light = sp > 0.8 && document.documentElement.getAttribute('data-theme') !== 'dark';
    els.header.classList.toggle('light', light);
  }

  let ticking = false;
  function requestScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { ticking = false; onScroll(); });
  }
  window.addEventListener('scroll', requestScroll, { passive: true });
  window.addEventListener('resize', () => { measure(); onScroll(); }, { passive: true });
  measure();
  onScroll();
  // The email body only gets its final height once the webfont lands, which
  // moves everything below it — re-measure the runway when that happens.
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => { measure(); onScroll(); });
  }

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

  // ===== Reference quotes: expand the ones that are clamped =====
  // The quotes differ a lot in length, so they're line-clamped to keep the three
  // cards the same height and the section inside one screen. Only the quotes
  // that actually overflow get a toggle.
  const refCards = Array.from(document.querySelectorAll('.ref-card'));
  function refLabel(expanded) {
    const key = expanded ? 'refs.less' : 'refs.more';
    return (window.i18n && window.i18n.t(key)) || (expanded ? 'Show less -' : 'Read full recommendation +');
  }
  function syncRefToggles() {
    refCards.forEach((card) => {
      const quote = card.querySelector('.ref-quote');
      let btn = card.querySelector('.ref-more');
      const expanded = card.classList.contains('is-expanded');
      const overflows = expanded || quote.scrollHeight - quote.clientHeight > 2;
      if (!overflows) {
        if (btn) btn.remove();
        return;
      }
      if (!btn) {
        btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ref-more';
        quote.id = quote.id || 'ref-quote-' + (refCards.indexOf(card) + 1);
        btn.setAttribute('aria-controls', quote.id);
        btn.addEventListener('click', () => {
          card.classList.toggle('is-expanded');
          syncRefToggles();
        });
        card.appendChild(btn);
      }
      btn.textContent = refLabel(expanded);
      btn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    });
  }
  syncRefToggles();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(syncRefToggles);
  window.addEventListener('resize', syncRefToggles, { passive: true });
  document.addEventListener('langchange', () => {
    // New text means new line counts; re-check which quotes still overflow.
    requestAnimationFrame(syncRefToggles);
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
