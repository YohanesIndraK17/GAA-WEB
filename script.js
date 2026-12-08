/**
 * PT. Gilang Arthajaya Abadi
 * Liquid Glass Theme - Interactions
 */
(() => {
  'use strict';

  const header = document.getElementById('site-header');
  const toggle = document.getElementById('menu-toggle');
  const menu = document.getElementById('nav-menu');
  const navLinks = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));
  const backToTop = document.getElementById('back-to-top');
  const form = document.getElementById('contact-form');
  const formNote = document.getElementById('form-note');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Header scroll state ---------- */
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 10);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  const openMenu = () => {
    toggle.classList.add('active');
    menu.classList.add('open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Close menu');
    document.body.classList.add('nav-open');
  };

  const closeMenu = () => {
    toggle.classList.remove('active');
    menu.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
    document.body.classList.remove('nav-open');
  };

  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const isOpen = menu.classList.contains('open');
      if (isOpen) closeMenu();
      else openMenu();
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
      if (!menu.classList.contains('open')) return;
      if (header && header.contains(e.target)) return;
      closeMenu();
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.classList.contains('open')) {
        closeMenu();
        toggle.focus();
      }
    });

    // Reset on resize to desktop
    let resizeTimer;
    window.addEventListener('resize', () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (window.innerWidth > 820) {
          closeMenu();
        }
      }, 100);
    });
  }

  /* ---------- Smooth anchor scroll with header offset ---------- */
  const headerOffset = () => (header ? header.offsetHeight + 20 : 80);

  function smoothScrollTo(target) {
    const el = typeof target === 'string' ? document.querySelector(target) : target;
    if (!el) return;
    // Nudge down so the section content (past section padding) sits closer to the header
    const extraNudge = 72;
    const top = el.getBoundingClientRect().top + window.scrollY - headerOffset() + extraNudge;
    window.scrollTo({
      top: Math.max(top, 0),
      behavior: reduceMotion ? 'auto' : 'smooth'
    });
  }

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const href = link.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    closeMenu();
    smoothScrollTo(target);
    // Update hash without jump
    history.pushState(null, '', href);
  });

  /* ---------- Back to top ---------- */
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* ---------- Reveal on scroll ---------- */
  const revealElements = Array.from(document.querySelectorAll('.reveal'));

  const showReveal = (el) => el.classList.add('visible');

  if (!reduceMotion && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          showReveal(entry.target);
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach(showReveal);
  }

  /* ---------- Sustainability bar animation ---------- */
  const barFill = document.querySelector('.sustain-foot-bar-fill');
  if (barFill) {
    const targetWidth = (barFill.style.getPropertyValue('--target') || '54%').trim();

    const animateBar = () => {
      requestAnimationFrame(() => {
        barFill.style.width = targetWidth;
      });
    };

    if (!reduceMotion && 'IntersectionObserver' in window) {
      // Start collapsed, then animate in when visible
      barFill.style.width = '0%';
      const barObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateBar();
            barObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.35 });
      barObserver.observe(barFill);
    } else {
      // No-JS animation path or reduced motion: keep the default width (54%)
      barFill.style.width = targetWidth;
    }
  }

  /* ---------- Active nav link on scroll ---------- */
  const sections = Array.from(document.querySelectorAll('section[id]'));

  const setActiveLink = () => {
    const offset = headerOffset() + 80;
    let currentId = '';

    sections.forEach((section) => {
      const top = section.offsetTop - offset;
      const bottom = top + section.offsetHeight;
      if (window.scrollY >= top && window.scrollY < bottom) {
        currentId = section.id;
      }
    });

    navLinks.forEach((link) => {
      const isActive = link.getAttribute('href') === '#' + currentId;
      link.classList.toggle('active', isActive);
    });
  };

  window.addEventListener('scroll', setActiveLink, { passive: true });
  window.addEventListener('load', setActiveLink);
  setActiveLink();

  /* ---------- Contact form (mailto fallback) ---------- */
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = form.elements['name'];
      const email = form.elements['email'];
      const subject = form.elements['subject'];
      const message = form.elements['message'];

      const fields = [name, email, subject, message];
      let firstInvalid = null;

      // clear previous errors
      fields.forEach((f) => f.classList.remove('has-error'));
      formNote.textContent = '';
      formNote.className = 'form-note';

      const emailValue = (email.value || '').trim();
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue);

      fields.forEach((f) => {
        const val = (f.value || '').trim();
        let invalid = !val;
        if (f === email && val && !emailOk) invalid = true;
        if (invalid) {
          f.classList.add('has-error');
          if (!firstInvalid) firstInvalid = f;
        }
      });

      if (firstInvalid) {
        formNote.textContent = firstInvalid === email && email.value.trim() && !emailOk
          ? 'Please enter a valid email address.'
          : 'Please complete all fields before sending.';
        formNote.classList.add('error');
        firstInvalid.focus();
        return;
      }

      const nameVal = name.value.trim();
      const subjectVal = subject.value.trim();
      const messageVal = message.value.trim();

      const mailSubject = encodeURIComponent('[Website Inquiry] ' + subjectVal);
      const mailBody = encodeURIComponent(
        'Name: ' + nameVal + '\n' +
        'Email: ' + emailValue + '\n\n' +
        'Message:\n' + messageVal + '\n\n' +
        '---\nSent via gilangarthajaya.co.id website contact form'
      );

      const gmailUrl = 'https://mail.google.com/mail/?view=cm&fs=1'
        + '&to=' + encodeURIComponent('sales@gilangarthajaya.co.id')
        + '&su=' + mailSubject
        + '&body=' + mailBody;

      formNote.textContent = 'Membuka Gmail untuk mengirim pesan...';
      formNote.classList.add('success');

      // Small delay so the user sees the feedback
      setTimeout(() => {
        window.open(gmailUrl, '_blank', 'noopener');
      }, 250);

      // Soft reset after triggering Gmail
      setTimeout(() => {
        form.reset();
        formNote.textContent = 'Jika Gmail tidak terbuka, silakan kirim email langsung ke sales@gilangarthajaya.co.id.';
        formNote.className = 'form-note';
      }, 1600);
    });

    // Clear error on input
    Array.from(form.querySelectorAll('.field-input')).forEach((input) => {
      input.addEventListener('input', () => {
        input.classList.remove('has-error');
      });
    });
  }

  /* ---------- Snow cursor particles ---------- */
  const initSnowCursor = () => {
    if (reduceMotion) return;

    const canvas = document.createElement('canvas');
    canvas.className = 'snow-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const particles = [];
    const maxParticles = 180;
    let lastSpawn = 0;
    let lastX = 0;
    let lastY = 0;
    let hasMoved = false;

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const rand = (min, max) => Math.random() * (max - min) + min;

    const spawn = (x, y, count) => {
      for (let i = 0; i < count; i++) {
        if (particles.length >= maxParticles) particles.shift();
        particles.push({
          x: x + rand(-10, 10),
          y: y + rand(-10, 10),
          vx: rand(-0.6, 0.6),
          vy: rand(0.3, 1.2),
          r: rand(1.5, 4.2),
          life: rand(55, 95),
          maxLife: 0, // set below
          alpha: rand(0.55, 0.95),
          sway: rand(0, Math.PI * 2),
          swaySpeed: rand(0.01, 0.035),
          swayAmp: rand(0.2, 0.8)
        });
        particles[particles.length - 1].maxLife = particles[particles.length - 1].life;
      }
    };

    const handleMove = (x, y) => {
      const now = performance.now();
      const dx = x - lastX;
      const dy = y - lastY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (!hasMoved) {
        hasMoved = true;
        lastX = x;
        lastY = y;
        spawn(x, y, 1);
        return;
      }

      // Spawn one particle at a time, lightly throttled
      if (now - lastSpawn > 40 && dist > 6) {
        spawn(x, y, 1);
        lastSpawn = now;
      }

      lastX = x;
      lastY = y;
    };

    window.addEventListener('mousemove', (e) => {
      handleMove(e.clientX, e.clientY);
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
      if (e.touches && e.touches.length > 0) {
        const t = e.touches[0];
        handleMove(t.clientX, t.clientY);
      }
    }, { passive: true });

    window.addEventListener('resize', resize);
    resize();

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life -= 1;
        p.sway += p.swaySpeed;
        p.x += p.vx + Math.sin(p.sway) * p.swayAmp;
        p.y += p.vy;
        p.vy += 0.003; // gentle gravity
        p.vx *= 0.99;

        const t = Math.max(p.life / p.maxLife, 0);
        const a = p.alpha * t;

        if (p.life <= 0 || p.y > h + 20 || p.x < -30 || p.x > w + 30) {
          particles.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.fillStyle = `rgba(255, 248, 242, ${a.toFixed(3)})`;
        ctx.shadowColor = 'rgba(255, 210, 160, 0.55)';
        ctx.shadowBlur = 6;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // reset shadow for perf
      ctx.shadowBlur = 0;
      requestAnimationFrame(draw);
    };

    requestAnimationFrame(draw);
  };

  initSnowCursor();
})();
