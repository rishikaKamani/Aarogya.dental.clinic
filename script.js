/* ══════════════════════════════════════════════════
   AAROGYA DENTAL STUDIO — Interactive JS
   ══════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── PRELOADER ─────────────────────────────────── */
  const preloader = document.getElementById('preloader');

  const hidePreloader = () => {
    if (preloader) preloader.classList.add('hidden');
  };

  if (document.readyState === 'complete') {
    setTimeout(hidePreloader, 800);
  } else {
    window.addEventListener('load', () => setTimeout(hidePreloader, 800));
  }
  // Hard fallback
  setTimeout(hidePreloader, 3500);


  /* ── CUSTOM CURSOR ─────────────────────────────── */
  const cursor     = document.getElementById('cursor');
  const cursorRing = document.getElementById('cursorFollower');

  if (cursor && cursorRing && window.matchMedia('(hover:hover)').matches) {
    let mx = 0, my = 0, rx = 0, ry = 0;

    document.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      cursor.style.left = mx + 'px';
      cursor.style.top  = my + 'px';
    });

    const tick = () => {
      rx += (mx - rx) * 0.13;
      ry += (my - ry) * 0.13;
      cursorRing.style.left = rx + 'px';
      cursorRing.style.top  = ry + 'px';
      requestAnimationFrame(tick);
    };
    tick();

    const hoverEls = document.querySelectorAll('a, button, .svc-card, .why-card, .filter-btn, input, select, textarea');
    hoverEls.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.style.transform     = 'translate(-50%,-50%) scale(2.2)';
        cursorRing.style.transform = 'translate(-50%,-50%) scale(1.5)';
        cursorRing.style.borderColor = 'var(--c-teal)';
        cursorRing.style.background  = 'rgba(0,168,143,.06)';
      });
      el.addEventListener('mouseleave', () => {
        cursor.style.transform     = 'translate(-50%,-50%) scale(1)';
        cursorRing.style.transform = 'translate(-50%,-50%) scale(1)';
        cursorRing.style.borderColor = 'var(--c-gold)';
        cursorRing.style.background  = 'transparent';
      });
    });
  }


  /* ── STICKY NAVBAR ─────────────────────────────── */
  const navbar = document.getElementById('navbar');
  const btt    = document.getElementById('btt');

  const onScroll = () => {
    const y = window.scrollY;
    if (navbar) navbar.classList.toggle('is-scrolled', y > 60);
    if (btt)    btt.classList.toggle('show', y > 500);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run on load in case page is pre-scrolled


  /* ── BACK TO TOP ───────────────────────────────── */
  if (btt) {
    btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }


  /* ── MOBILE HAMBURGER ──────────────────────────── */
  const nbHam    = document.getElementById('nbHam');
  const nbDrawer = document.getElementById('nbDrawer');

  if (nbHam && nbDrawer) {
    nbHam.addEventListener('click', () => {
      const open = nbHam.classList.toggle('is-open');
      nbDrawer.classList.toggle('is-open', open);
      nbHam.setAttribute('aria-expanded', String(open));
      nbDrawer.setAttribute('aria-hidden', String(!open));
    });

    // Close on any drawer link click
    nbDrawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nbHam.classList.remove('is-open');
        nbDrawer.classList.remove('is-open');
        nbHam.setAttribute('aria-expanded', 'false');
        nbDrawer.setAttribute('aria-hidden', 'true');
      });
    });

    // Close on outside click
    document.addEventListener('click', e => {
      if (!navbar.contains(e.target)) {
        nbHam.classList.remove('is-open');
        nbDrawer.classList.remove('is-open');
      }
    });
  }


  /* ── SMOOTH SCROLL (internal anchors) ─────────── */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
      const id = this.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--navbar-h')) || 82;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });


  /* ── ACTIVE NAV LINK (IntersectionObserver) ─────── */
  const sections  = document.querySelectorAll('section[id], footer[id]');
  const navLinks  = document.querySelectorAll('.nb-link');

  const linkObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { threshold: 0.35, rootMargin: '-80px 0px -40% 0px' });

  sections.forEach(s => linkObserver.observe(s));


  /* ── COUNTER ANIMATION ─────────────────────────── */
  const counters = document.querySelectorAll('.counter');
  let countersRan = false;

  const animateCounters = () => {
    counters.forEach(counter => {
      const target   = parseInt(counter.dataset.target, 10);
      const duration = 2200;
      const start    = performance.now();

      const step = now => {
        const elapsed  = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased    = progress * (2 - progress); // ease-out quad
        const value    = Math.floor(eased * target);
        counter.textContent = target >= 1000
          ? value.toLocaleString('en-IN')
          : value;
        if (progress < 1) requestAnimationFrame(step);
        else counter.textContent = target >= 1000
          ? target.toLocaleString('en-IN')
          : target;
      };
      requestAnimationFrame(step);
    });
  };

  // Trigger when hero stats come into view
  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) {
    new IntersectionObserver((entries, obs) => {
      if (entries[0].isIntersecting && !countersRan) {
        countersRan = true;
        animateCounters();
        obs.disconnect();
      }
    }, { threshold: 0.3 }).observe(heroStats);
  } else {
    animateCounters();
  }


  /* ── SCROLL REVEAL ─────────────────────────────── */
  // Mark elements that should animate in
  const revealSelectors = [
    '.hero-content',
    '.hero-visual',
    '.svc-card',
    '.about-visual',
    '.about-content',
    '.why-card',
    '.ap-item',
    '.sec-header',
    '.sec-head',
    '.svc-cta-row',
    '.cta-text',
    '.cta-actions',
    '.fc-brand',
    '.fc-col',
    '.fc-contact-col',
  ];

  // Assign reveal classes where not already set
  revealSelectors.forEach(sel => {
    document.querySelectorAll(sel).forEach((el, i) => {
      if (!el.classList.contains('reveal') &&
          !el.classList.contains('reveal-left') &&
          !el.classList.contains('reveal-right')) {
        el.classList.add('reveal');
        el.style.transitionDelay = `${i * 0.06}s`;
      }
    });
  });

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
    revealObserver.observe(el);
  });


  /* ── NAVBAR BRAND REVEAL ON HERO SCROLL ─────────── */
  // Hero content starts transparent on dark bg,
  // then navbar brand becomes fully visible after scroll
  // (handled purely by is-scrolled class above)


  /* ── SERVICE CARD TILT (subtle, desktop only) ─── */
  if (window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    document.querySelectorAll('.svc-card').forEach(card => {
      card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const cx   = rect.left + rect.width / 2;
        const cy   = rect.top  + rect.height / 2;
        const dx   = (e.clientX - cx) / (rect.width / 2);
        const dy   = (e.clientY - cy) / (rect.height / 2);
        card.style.transform = `translateY(-6px) rotateX(${-dy * 3}deg) rotateY(${dx * 3}deg)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }


  /* ── WHY CARD STAGGERED ENTRANCE ────────────────── */
  const whyCards = document.querySelectorAll('.why-card');
  whyCards.forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.07}s`;
  });


  /* ── FLOATING CARDS ANIMATION (hero) ────────────── */
  // Pure CSS animation handles the float, but we add
  // a slight parallax nudge on desktop scroll
  const floatCards = document.querySelectorAll('.hv-float');
  if (floatCards.length && window.matchMedia('(hover:hover)').matches) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      floatCards.forEach((card, i) => {
        const dir    = i % 2 === 0 ? -1 : 1;
        const speed  = .06 + i * .02;
        const offset = y * speed * dir;
        card.style.setProperty('--parallax', `${offset}px`);
        // Note: animation is still driven by CSS keyframes
        // this just shifts the baseline position
      });
    }, { passive: true });
  }


  /* ── TOPBAR HIDE ON SCROLL DOWN ─────────────────── */
  const topbar = document.getElementById('topbar');
  let lastY = 0;

  if (topbar) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y > 120 && y > lastY) {
        topbar.style.marginTop = `-${topbar.offsetHeight}px`;
        topbar.style.transition = 'margin-top 0.4s ease';
      } else if (y < lastY) {
        topbar.style.marginTop = '0';
      }
      lastY = y;
    }, { passive: true });
  }

});


/* ══════════════════════════════════════════════════
   APPOINTMENT FORM
══════════════════════════════════════════════════ */
(function () {

  const form      = document.getElementById('apptForm');
  const submitBtn = document.getElementById('apptSubmit');
  const successEl = document.getElementById('apptSuccess');
  const resetBtn  = document.getElementById('apptReset');
  const detailsEl = document.getElementById('apptSuccessDetails');
  const dateInput = document.getElementById('afDate');

  if (!form) return;

  // Set min date to today (no past dates)
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  // ── Field validation rules ──────────────────────
  const validators = {
    afName: {
      el: () => document.getElementById('afName'),
      err: () => document.getElementById('errName'),
      check: v => v.trim().length >= 2,
    },
    afPhone: {
      el: () => document.getElementById('afPhone'),
      err: () => document.getElementById('errPhone'),
      check: v => /^[6-9][0-9]{9}$/.test(v.trim().replace(/\s+/g, '')),
    },
    afEmail: {
      el: () => document.getElementById('afEmail'),
      err: () => document.getElementById('errEmail'),
      check: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
    },
    afTreatment: {
      el: () => document.getElementById('afTreatment'),
      err: () => document.getElementById('errTreatment'),
      check: v => v !== '',
    },
    afDate: {
      el: () => document.getElementById('afDate'),
      err: () => document.getElementById('errDate'),
      check: v => {
        if (!v) return false;
        const picked = new Date(v);
        const today  = new Date();
        today.setHours(0, 0, 0, 0);
        return picked >= today;
      },
    },
  };

  // Validate a single field, toggle error visibility
  const validateField = (key) => {
    const rule   = validators[key];
    const input  = rule.el();
    const errMsg = rule.err();
    if (!input) return true;

    const valid = rule.check(input.value);
    input.classList.toggle('is-error', !valid);
    if (errMsg) errMsg.classList.toggle('show', !valid);
    return valid;
  };

  // Live validation on blur for each field
  Object.keys(validators).forEach(key => {
    const input = validators[key].el();
    if (input) {
      input.addEventListener('blur', () => validateField(key));
      input.addEventListener('input', () => {
        // Clear error as soon as user types again
        if (input.classList.contains('is-error')) validateField(key);
      });
    }
  });

  // ── Submit ──────────────────────────────────────
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Validate all fields
    let allValid = true;
    Object.keys(validators).forEach(key => {
      if (!validateField(key)) allValid = false;
    });

    if (!allValid) {
      // Scroll to first error
      const firstErr = form.querySelector('.is-error');
      if (firstErr) firstErr.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    // Show loading state
    submitBtn.classList.add('is-loading');
    submitBtn.disabled = true;

    // Gather values for success summary
    const name      = document.getElementById('afName').value.trim();
    const phone     = document.getElementById('afPhone').value.trim();
    const treatment = document.getElementById('afTreatment').value;
    const date      = document.getElementById('afDate').value;
    const branch    = document.getElementById('afBranch').value || 'Any branch';

    // Format date nicely
    const prettyDate = date
      ? new Date(date).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
      : '—';

    // Simulate async submission (replace with real API call if needed)
    setTimeout(() => {
      submitBtn.classList.remove('is-loading');
      submitBtn.disabled = false;

      // Populate success summary
      if (detailsEl) {
        detailsEl.innerHTML = `
          <strong>Booking Summary</strong><br>
          👤 <strong>Name:</strong> ${name}<br>
          📞 <strong>Phone:</strong> ${phone}<br>
          🦷 <strong>Treatment:</strong> ${treatment}<br>
          📅 <strong>Date:</strong> ${prettyDate}<br>
          📍 <strong>Branch:</strong> ${branch}
        `;
      }

      // Hide form, show success
      form.style.display = 'none';
      if (successEl) {
        successEl.classList.add('show');
        successEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 1400);
  });

  // ── Reset / Book Another ────────────────────────
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      form.style.display = 'flex';
      form.style.flexDirection = 'column';
      if (successEl) successEl.classList.remove('show');

      // Clear all error states
      Object.keys(validators).forEach(key => {
        const input = validators[key].el();
        const err   = validators[key].err && validators[key].err();
        if (input) input.classList.remove('is-error');
        if (err)   err.classList.remove('show');
      });

      form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

})();
