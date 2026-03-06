/* ══════════════════════════════════════════════════════════════
   Akshai Va — Portfolio JavaScript
   Smooth scroll · Navbar · Reveal animations · Counter · Skills
   ══════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  // ── DOM cache ──────────────────────────────────────────────
  const navbar      = document.getElementById('navbar');
  const navToggle   = document.getElementById('navToggle');
  const navLinks    = document.getElementById('navLinks');
  const sections    = document.querySelectorAll('.section, #hero');
  const navAnchors  = document.querySelectorAll('.nav-links a');
  const statNumbers = document.querySelectorAll('.stat-number');

  // ── Footer year ────────────────────────────────────────────
  const footerYear = document.getElementById('footerYear');
  if (footerYear) footerYear.textContent = new Date().getFullYear();

  // ── Mobile menu toggle ─────────────────────────────────────
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // close mobile menu on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  // ── Navbar scroll behaviour ────────────────────────────────
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 60);
    lastScroll = y;
  }, { passive: true });

  // ── Active nav link highlight ──────────────────────────────
  const activateNavLink = () => {
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      if (window.scrollY >= top) current = sec.getAttribute('id');
    });
    navAnchors.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  };
  window.addEventListener('scroll', activateNavLink, { passive: true });
  activateNavLink();

  // ── Intersection Observer — reveal on scroll ───────────────
  const revealTargets = document.querySelectorAll(
    '.glass-card, .section-heading, .section-subtitle, .hero-scroll-indicator, .timeline-item'
  );

  revealTargets.forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const delay = entry.target.dataset.delay || 0;
          setTimeout(() => entry.target.classList.add('visible'), +delay);
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealTargets.forEach(el => revealObserver.observe(el));

  // ── Skill progress-bar fill on scroll ───────────────────────
  const skillFills = document.querySelectorAll('.skill-progress-fill');

  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.width = entry.target.dataset.level + '%';
          skillObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  skillFills.forEach(el => skillObserver.observe(el));

  // ── Animated counters ──────────────────────────────────────
  const animateCounter = (el) => {
    const target = +el.dataset.target;
    const duration = 1200;
    const start = performance.now();

    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  };

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  statNumbers.forEach(el => counterObserver.observe(el));

  // ── Cursor glow effect (desktop only) ──────────────────────
  if (window.matchMedia('(pointer:fine)').matches) {
    const glow = document.createElement('div');
    glow.style.cssText = `
      position:fixed;width:320px;height:320px;border-radius:50%;
      pointer-events:none;z-index:9999;
      background:radial-gradient(circle,rgba(23,133,130,.08),transparent 70%);
      transform:translate(-50%,-50%);
      transition:left .15s ease,top .15s ease;
    `;
    document.body.appendChild(glow);

    document.addEventListener('mousemove', (e) => {
      glow.style.left = e.clientX + 'px';
      glow.style.top  = e.clientY + 'px';
    });
  }
})();
