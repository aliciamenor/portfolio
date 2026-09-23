(() => {
  'use strict';

  const H1 = "Hi, I'm Alicia";
  const TERM = [
    '$ whoami',
    'alicia menor gómez — product manager',
    '',
    '$ connect business user tech',
    '> output: products with impact',
    '',
    '$ achievements',
    '✓ Mahou San Miguel: led growth nationwide, 2× ecommerce sales in 6 months',
    '✓ 1st place, NoCode4Culture Hackathon (2025)',
    '✓ 2nd place, Cabify Product + AI Hackathon (2026)',
    '',
    '$ howIwork',
    '> Prioritize impact over noise',
    '> Validate before building',
    '> Retention before growth',
    '> Align teams, unblock delivery',
    '',
    '$ background',
    'marketing & innovation',
    '',
    '$ status',
    'open to talk._'
  ].join('\n');

  const els = {
    progressBar: document.getElementById('progressBar'),
    header: document.getElementById('siteHeader'),
    h1Text: document.getElementById('h1Text'),
    caret: document.getElementById('caret'),
    startBtn: document.getElementById('startBtn'),
    terminalSlot: document.getElementById('terminalSlot'),
    terminal: document.getElementById('terminal'),
    terminalBar: document.getElementById('terminalBar'),
    terminalClose: document.getElementById('terminalClose'),
    terminalClock: document.getElementById('terminalClock'),
    terminalBody: document.getElementById('terminalBody'),
    termText: document.getElementById('termText'),
    heroHint: document.getElementById('heroHint'),
    contactGlow: document.getElementById('contactGlow')
  };

  let h1n = 0;
  let termn = 0;
  let termOpen = false;
  let termTyperStarted = false;
  let tickCount = 0;

  function updateClock() {
    els.terminalClock.textContent = new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
  }

  // ===== H1 typewriter =====
  function h1Tick() {
    tickCount += 1;
    if (tickCount < 6) return;
    if (h1n < H1.length) {
      h1n += 1;
      els.h1Text.textContent = H1.slice(0, h1n);
      if (h1n >= H1.length) {
        els.heroHint.classList.add('show');
        clearInterval(h1Interval);
      }
    }
  }
  const h1Interval = setInterval(h1Tick, 58);

  // ===== About terminal =====
  let termInterval = null;
  function termTick() {
    if (termn < TERM.length) {
      termn = Math.min(TERM.length, termn + 3);
      els.termText.textContent = TERM.slice(0, termn);
      els.terminalBody.scrollTop = els.terminalBody.scrollHeight;
    } else {
      els.caret.style.opacity = '0.35';
      clearInterval(termInterval);
    }
  }

  function openTerminal() {
    termOpen = true;
    els.terminal.classList.add('show');
    els.startBtn.classList.remove('show');
    if (!termTyperStarted) {
      termTyperStarted = true;
      termInterval = setInterval(termTick, 58);
    }
  }
  function closeTerminal() {
    termOpen = false;
    els.terminal.classList.remove('show');
    els.startBtn.classList.add('show');
    // Reset back into its slot so reopening always starts from the inline position.
    if (els.terminal.classList.contains('floating')) {
      els.terminal.classList.remove('floating');
      els.terminal.style.left = '';
      els.terminal.style.top = '';
      els.terminalSlot.appendChild(els.terminal);
    }
  }

  els.startBtn.addEventListener('click', openTerminal);
  els.terminalClose.addEventListener('click', closeTerminal);

  setInterval(updateClock, 1000);
  updateClock();

  // Auto-open the terminal only once the visitor actually scrolls the About
  // section into view, so the typewriter effect is seen, not pre-finished.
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

  // ===== Draggable terminal =====
  function dragStart(e) {
    e.preventDefault();
    const startX = e.clientX, startY = e.clientY;
    const box = els.terminal.getBoundingClientRect();
    const baseLeft = box.left, baseTop = box.top;

    // Detach from the About grid into a fixed, freely-draggable panel.
    if (!els.terminal.classList.contains('floating')) {
      document.body.appendChild(els.terminal);
      els.terminal.classList.add('floating');
    }
    els.terminal.style.left = baseLeft + 'px';
    els.terminal.style.top = baseTop + 'px';
    els.terminalBar.classList.add('dragging');

    function move(ev) {
      const left = baseLeft + (ev.clientX - startX);
      const top = baseTop + (ev.clientY - startY);
      els.terminal.style.left = left + 'px';
      els.terminal.style.top = top + 'px';
    }
    function up() {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      els.terminalBar.classList.remove('dragging');
    }
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  }
  els.terminalBar.addEventListener('pointerdown', dragStart);

  // ===== Scroll: progress bar, header theme, hero fade, counters =====
  function onScroll() {
    const y = window.scrollY;
    const vh = window.innerHeight;
    const docH = Math.max(1, document.body.scrollHeight - vh);
    const progressPct = Math.min(1, y / docH) * 100;
    els.progressBar.style.width = progressPct.toFixed(2) + '%';

    const light = y > vh * 0.85;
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
