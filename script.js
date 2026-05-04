/* ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░
   אלינה — interactions & motion
   ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ */

(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── 1. MOBILE MENU ─────────────────────────────────────────── */
  const navToggle = document.getElementById('navToggle');
  const navMenu   = document.getElementById('navMenu');
  const nav       = document.getElementById('nav');

  if (navToggle && navMenu) {
    const closeMenu = () => {
      navMenu.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'פתח תפריט');
      document.body.style.overflow = '';
    };
    const openMenu = () => {
      navMenu.classList.add('is-open');
      navToggle.setAttribute('aria-expanded', 'true');
      navToggle.setAttribute('aria-label', 'סגור תפריט');
      document.body.style.overflow = 'hidden';
    };

    navToggle.addEventListener('click', () => {
      navMenu.classList.contains('is-open') ? closeMenu() : openMenu();
    });

    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('is-open')) closeMenu();
    });
  }

  /* ── 2. NAV SCROLL STATE ────────────────────────────────────── */
  const onScroll = () => {
    if (window.scrollY > 24) nav.classList.add('is-scrolled');
    else nav.classList.remove('is-scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── 3. SCROLL PROGRESS BAR ─────────────────────────────────── */
  const progressEl = document.querySelector('.scroll-progress span');
  if (progressEl) {
    const updateProgress = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
      progressEl.style.width = pct + '%';
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  /* ── 4. INTERSECTION REVEALS ────────────────────────────────── */
  const revealEls = document.querySelectorAll('[data-reveal], .hero__title');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  /* ── 5. STAT COUNTERS ───────────────────────────────────────── */
  const counters = document.querySelectorAll('[data-count]');
  if ('IntersectionObserver' in window && counters.length) {
    const animateCount = (el) => {
      const target = parseInt(el.dataset.count, 10);
      const duration = 1600;
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = Math.floor(target * eased).toLocaleString('he-IL');
        if (t < 1) requestAnimationFrame(tick);
        else el.textContent = target.toLocaleString('he-IL');
      };
      requestAnimationFrame(tick);
    };

    const co = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (reduceMotion) entry.target.textContent = parseInt(entry.target.dataset.count, 10).toLocaleString('he-IL');
          else animateCount(entry.target);
          co.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(el => co.observe(el));
  }

  /* ── 6. TILT CARDS (DESKTOP ONLY) ───────────────────────────── */
  if (!reduceMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const tiltEls = document.querySelectorAll('[data-tilt]');
    tiltEls.forEach(el => {
      let raf = null;
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top)  / r.height - 0.5;
        if (raf) cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          const isHero = el.classList.contains('hero__platter');
          const max = isHero ? 8 : 6;
          el.style.transform = `perspective(900px) rotateX(${-y * max}deg) rotateY(${x * max}deg) ${isHero ? '' : 'translateY(-6px)'}`;
        });
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = '';
      });
    });
  }

  /* ── 7. PARALLAX (subtle, scroll-driven) ────────────────────── */
  if (!reduceMotion) {
    const parallaxEls = document.querySelectorAll('[data-parallax]');
    if (parallaxEls.length) {
      let ticking = false;
      const update = () => {
        parallaxEls.forEach(el => {
          const speed = parseFloat(el.dataset.parallax) || 0.05;
          const r = el.getBoundingClientRect();
          const center = r.top + r.height / 2 - window.innerHeight / 2;
          const offset = -center * speed;
          const img = el.querySelector('img');
          if (img) img.style.transform = `scale(1.12) translateY(${offset}px)`;
        });
        ticking = false;
      };
      window.addEventListener('scroll', () => {
        if (!ticking) { requestAnimationFrame(update); ticking = true; }
      }, { passive: true });
      update();
    }
  }

  /* ── 8. FORM HANDLING ───────────────────────────────────────── */
  const form = document.querySelector('.contact__form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = (data.get('name') || '').toString();
      const phone = (data.get('phone') || '').toString();
      const date = (data.get('date') || '').toString();
      const event = (data.get('event') || '').toString();
      const message = (data.get('message') || '').toString();

      const text =
        `שלום אלינה!%0A%0A` +
        `שם: ${encodeURIComponent(name)}%0A` +
        `טלפון: ${encodeURIComponent(phone)}%0A` +
        (date  ? `תאריך אירוע: ${encodeURIComponent(date)}%0A` : '') +
        (event ? `סוג אירוע: ${encodeURIComponent(event)}%0A` : '') +
        (message ? `%0A${encodeURIComponent(message)}` : '');

      window.open(`https://wa.me/972520000000?text=${text}`, '_blank', 'noopener');

      const btn = form.querySelector('button[type="submit"] span');
      if (btn) {
        const original = btn.textContent;
        btn.textContent = 'נשלח! ✓ נדבר ממש בקרוב';
        form.querySelector('button[type="submit"]').style.background = 'var(--moss)';
        setTimeout(() => {
          btn.textContent = original;
          form.querySelector('button[type="submit"]').style.background = '';
          form.reset();
        }, 2800);
      }
    });
  }

  /* ── 9. YEAR ─────────────────────────────────────────────────── */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ── 10. SMOOTH ANCHOR (instant on reduced motion) ──────────── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const navH = document.getElementById('nav').offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - navH + 4;
      window.scrollTo({
        top,
        behavior: reduceMotion ? 'auto' : 'smooth'
      });
    });
  });

})();
