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

  /* ---------- Contact form (send to sales@, Gmail compose fallback) ---------- */
  if (form) {
    form.addEventListener('submit', async (e) => {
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
        'Full Name: ' + nameVal + '\n' +
        'Email Address: ' + emailValue + '\n' +
        'Subject: ' + subjectVal + '\n\n' +
        'Message:\n' + messageVal + '\n\n' +
        '---\nSent via gilangarthajaya.co.id website contact form'
      );

      const gmailUrl = 'https://mail.google.com/mail/?view=cm&fs=1'
        + '&to=' + encodeURIComponent('sales@gilangarthajaya.co.id')
        + '&su=' + mailSubject
        + '&body=' + mailBody;

      const openGmailFallback = () => {
        formNote.textContent = 'Membuka Gmail untuk mengirim pesan...';
        formNote.className = 'form-note success';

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
      };

      formNote.textContent = 'Mengirim pesan...';
      formNote.className = 'form-note success';

      // Try to send through the serverless endpoint first (/api/contact).
      // On static previews (file://) this fails and we fall back to Gmail compose.
      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: nameVal,
            email: emailValue,
            subject: subjectVal,
            message: messageVal,
          }),
        });
        const data = await response.json().catch(() => null);

        if (response.ok && data && data.mode === 'sent') {
          form.reset();
          formNote.textContent = 'Pesan berhasil dikirim ke sales@gilangarthajaya.co.id. Tim kami akan segera menghubungi Anda.';
          formNote.className = 'form-note success';
          return;
        }

        if (response.ok && data && data.mode === 'invalid') {
          formNote.textContent = data.error || 'Mohon lengkapi data dengan benar.';
          formNote.className = 'form-note error';
          return;
        }
      } catch (_) {
        /* API not available (static preview) -> use Gmail fallback */
      }

      openGmailFallback();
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
    let lastScrollY = window.scrollY || 0;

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

    const spawn = (x, y, count, initialVy) => {
      for (let i = 0; i < count; i++) {
        if (particles.length >= maxParticles) particles.shift();
        particles.push({
          x: x + rand(-10, 10),
          y: y + rand(-10, 10),
          vx: rand(-0.6, 0.6),
          vy: typeof initialVy === 'number' ? initialVy : rand(0.3, 1.2),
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

    window.addEventListener('wheel', (e) => {
      if (typeof e.clientX === 'number' && typeof e.clientY === 'number') {
        lastX = e.clientX;
        lastY = e.clientY;
        hasMoved = true;
      }
    }, { passive: true });

    window.addEventListener('scroll', () => {
      const currentY = window.scrollY || 0;
      const rawDelta = currentY - lastScrollY;
      lastScrollY = currentY;

      if (Math.abs(rawDelta) < 2) return;

      // Scroll down (rawDelta > 0) -> snow moves up; scroll up (rawDelta < 0) -> snow moves down
      const step = Math.max(-45, Math.min(45, rawDelta));
      const shiftY = -step * 0.55;
      const kickVy = Math.max(-1.6, Math.min(1.6, -step * 0.04));

      for (let i = 0; i < particles.length; i++) {
        particles[i].y += shiftY;
        particles[i].vy = Math.max(-2.6, Math.min(2.6, particles[i].vy * 0.8 + kickVy));
      }

      if (Math.abs(rawDelta) < 4) return;

      const now = performance.now();
      if (now - lastSpawn > 45) {
        const sx = hasMoved ? lastX : w * 0.5;
        const sy = hasMoved ? lastY : h * 0.35;
        const initialVy = rawDelta > 0 ? rand(-1.9, -0.8) : rand(0.9, 2.0);
        spawn(sx, sy, 1, initialVy);
        lastSpawn = now;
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

        if (p.life <= 0 || p.y > h + 20 || p.y < -60 || p.x < -30 || p.x > w + 30) {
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

  /* ---------- AI Chatbot Widget ---------- */
  const initChatbot = () => {
    const root = document.getElementById('gaa-chatbot');
    const toggleBtn = document.getElementById('chatbot-toggle');
    const closeBtn = document.getElementById('chatbot-close');
    const clearBtn = document.getElementById('chatbot-clear');
    const win = document.getElementById('chatbot-window');
    const messagesEl = document.getElementById('chatbot-messages');
    const chipsEl = document.getElementById('chatbot-chips');
    const chatForm = document.getElementById('chatbot-form');
    const chatInput = document.getElementById('chatbot-input');
    const sendBtn = document.getElementById('chatbot-send');
    const modeLabel = document.getElementById('chatbot-mode-label');

    if (!root || !toggleBtn || !win || !messagesEl || !chatForm || !chatInput) return;

    const STORAGE_KEY = 'gaa_chat_history_v1';
    const GMAIL_BASE = 'https://mail.google.com/mail/?view=cm&fs=1&to=sales@gilangarthajaya.co.id';
    const MAPS_CIKARANG = 'https://maps.app.goo.gl/MCCpma5KpFidb746A';
    const MAPS_CIBITUNG = 'https://maps.app.goo.gl/crf8iwnoeDY9LgsDA';

    let isBusy = false;
    let history = [];

    const defaultGreeting = {
      role: 'assistant',
      content: 'Halo! Saya **GAA AI Assistant** dari **PT. Gilang Arthajaya Abadi**.\n\nAda yang bisa saya bantu seputar fabrikasi sheet metal, mesin TRUMPF, lokasi pabrik, sustainability, atau permintaan penawaran (RFQ)?',
      actions: [
        { label: 'Lihat Produk', href: '#products' },
        { label: 'Kirim Email (Gmail)', href: GMAIL_BASE, external: true }
      ]
    };

    const escapeHtml = (str) => String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

    const formatReplyHtml = (text) => {
      const escaped = escapeHtml(text || '');
      const withLinks = escaped.replace(
        /(https?:\/\/[^\s<]+)/g,
        (url) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${url}</a>`
      );
      const withBold = withLinks.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

      const lines = withBold.split(/\r?\n/);
      let html = '';
      let inList = false;

      lines.forEach((line) => {
        const trimmed = line.trim();
        const bulletMatch = trimmed.match(/^[-•*]\s+(.+)/);
        if (bulletMatch) {
          if (!inList) {
            html += '<ul>';
            inList = true;
          }
          html += `<li>${bulletMatch[1]}</li>`;
        } else {
          if (inList) {
            html += '</ul>';
            inList = false;
          }
          if (trimmed === '') {
            // paragraph spacer handled cleanly
          } else {
            html += `<p>${trimmed}</p>`;
          }
        }
      });

      if (inList) html += '</ul>';
      return html || '<p></p>';
    };

    const saveHistory = () => {
      try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(history.slice(-20)));
      } catch (_) {
        // ignore storage errors
      }
    };

    const loadHistory = () => {
      try {
        const raw = sessionStorage.getItem(STORAGE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      } catch (_) {
        // ignore
      }
      return null;
    };

    const scrollToBottom = () => {
      requestAnimationFrame(() => {
        messagesEl.scrollTop = messagesEl.scrollHeight;
      });
    };

    const appendMessageEl = (msg) => {
      const wrapper = document.createElement('div');
      wrapper.className = `chatbot-msg ${msg.role === 'user' ? 'chatbot-msg--user' : 'chatbot-msg--bot'}`;

      const bubble = document.createElement('div');
      bubble.className = 'chatbot-bubble';
      if (msg.role === 'user') {
        bubble.textContent = msg.content;
      } else {
        bubble.innerHTML = formatReplyHtml(msg.content);
        if (Array.isArray(msg.actions) && msg.actions.length > 0) {
          const actionsWrap = document.createElement('div');
          actionsWrap.className = 'chatbot-actions';
          msg.actions.forEach((act) => {
            const a = document.createElement('a');
            a.className = 'chatbot-action-link';
            a.href = act.href;
            a.textContent = act.label;
            if (act.external) {
              a.target = '_blank';
              a.rel = 'noopener noreferrer';
            }
            actionsWrap.appendChild(a);
          });
          bubble.appendChild(actionsWrap);
        }
      }

      wrapper.appendChild(bubble);
      messagesEl.appendChild(wrapper);
      scrollToBottom();
    };

    const renderAll = () => {
      messagesEl.innerHTML = '';
      history.forEach(appendMessageEl);
    };

    const showTyping = () => {
      const el = document.createElement('div');
      el.className = 'chatbot-msg chatbot-msg--bot';
      el.id = 'chatbot-typing-row';
      el.innerHTML = '<div class="chatbot-bubble chatbot-typing" aria-label="Sedang mengetik"><span></span><span></span><span></span></div>';
      messagesEl.appendChild(el);
      scrollToBottom();
    };

    const hideTyping = () => {
      const el = document.getElementById('chatbot-typing-row');
      if (el) el.remove();
    };

    const detectEnglish = (q) => /\b(what|where|how|who|price|quote|rfq|machine|location|plant|address|product|about|contact|email|hello|hi)\b/i.test(q);

    const buildContextualActions = (text) => {
      const q = text.toLowerCase();
      const actions = [];
      if (/(lokasi|alamat|pabrik|plant|maps|cikarang|cibitung|where|address)/.test(q)) {
        actions.push({ label: 'Maps Cikarang', href: MAPS_CIKARANG, external: true });
        actions.push({ label: 'Maps Cibitung', href: MAPS_CIBITUNG, external: true });
      }
      if (/(mesin|fasilitas|trumpf|laser|punch|bend|coating|machine|equipment)/.test(q)) {
        actions.push({ label: 'Lihat Fasilitas', href: '#facilities' });
      }
      if (/(produk|layanan|custom|racking|display|enclosure|interior|product)/.test(q)) {
        actions.push({ label: 'Lihat Produk', href: '#products' });
      }
      if (/(sustain|karbon|carbon|co2|emisi|lingkungan)/.test(q)) {
        actions.push({ label: 'Lihat Sustainability', href: '#sustainability' });
      }
      if (/(harga|penawaran|order|pesan|beli|rfq|quote|kontak|email|hubungi|contact|sales)/.test(q)) {
        const mailUrl = `${GMAIL_BASE}&su=${encodeURIComponent('[AI Chat Inquiry] Permintaan Informasi / Penawaran')}&body=${encodeURIComponent('Halo Tim Sales PT. Gilang Arthajaya Abadi,\n\nSaya ingin menanyakan mengenai:\n' + text + '\n')}`;
        actions.push({ label: 'Email Tim Sales (Gmail)', href: mailUrl, external: true });
      }
      return actions.slice(0, 3);
    };

    const generateSmartLocalReply = (userText) => {
      const q = userText.toLowerCase();
      const isEn = detectEnglish(userText);

      if (/^(halo|hai|hi|hello|hey|pagi|siang|sore|malam|permisi)\b/i.test(q.trim())) {
        return {
          content: isEn
            ? 'Hello! Welcome to **PT. Gilang Arthajaya Abadi**. I can help you with information about our sheet metal fabrication services, TRUMPF machinery, plant locations, sustainability commitment, or quotation requests. What would you like to know?'
            : 'Halo! Selamat datang di **PT. Gilang Arthajaya Abadi**. Saya siap membantu Anda mengetahui layanan fabrikasi sheet metal, mesin produksi TRUMPF, lokasi pabrik, data sustainability, atau cara meminta penawaran harga. Ada yang ingin ditanyakan?',
          actions: [
            { label: 'Produk & Layanan', href: '#products' },
            { label: 'Hubungi Sales', href: GMAIL_BASE, external: true }
          ]
        };
      }

      if (/(mesin|fasilitas|alat|teknologi|trumpf|laser|punch|bend|powder|coating|trutops|machine|equipment|facility)/.test(q)) {
        return {
          content: isEn
            ? '**PT. Gilang Arthajaya Abadi** operates advanced **TRUMPF** machinery and an integrated finishing line:\n- **TRUMPF TruPunch 5000** — high-speed precision CNC punching\n- **TRUMPF TruLaser 3030** — clean, flexible precision laser cutting\n- **TRUMPF TruBend 3066 & TruBend 3100** — accurate, consistent bending\n- **TruTops Software** — integrated programming & production workflow\n- **Powder Coating Line** — durable, high-quality surface finishing'
            : 'Produksi **PT. Gilang Arthajaya Abadi** didukung teknologi **TRUMPF** dan lini finishing terintegrasi:\n- **TRUMPF TruPunch 5000** — punching CNC berkecepatan dan akurasi tinggi\n- **TRUMPF TruLaser 3030** — pemotongan laser presisi dengan hasil tepi rapi\n- **TRUMPF TruBend 3066 & TruBend 3100** — pembengkokan (bending) presisi & konsisten\n- **TruTops Software** — pemrograman dan alur kerja produksi terintegrasi\n- **Powder Coating Line** — finishing cat powder yang kuat dan berkualitas tinggi',
          actions: [{ label: 'Lihat Bagian Facilities', href: '#facilities' }]
        };
      }

      if (/(produk|product|jasa|layanan|buat|bikin|custom|racking|display|enclosure|panel|interior|fabrikasi|sheet metal)/.test(q)) {
        return {
          content: isEn
            ? 'We deliver end-to-end **Sheet Metal Fabrication & Engineering Solutions**, including:\n- **Marketing Display**\n- **Racking Systems**\n- **Electrical Enclosure**\n- **Design Interior** (metal elements)\n- **Customized Products** tailored to your technical drawings and requirements'
            : 'Kami melayani **Sheet Metal Fabrication & Engineering Solutions** dari desain hingga produk jadi:\n- **Marketing Display**\n- **Racking Systems**\n- **Electrical Enclosure**\n- **Design Interior**\n- **Customized Products** sesuai kebutuhan dan gambar teknik pelanggan',
          actions: [
            { label: 'Lihat Product Spectrum', href: '#products' },
            { label: 'Konsultasi Custom Order', href: GMAIL_BASE, external: true }
          ]
        };
      }

      if (/(alamat|lokasi|dimana|di mana|pabrik|plant|cikarang|cibitung|bekasi|maps|peta|where|location|address)/.test(q)) {
        return {
          content: isEn
            ? 'We operate **2 production plants** in Bekasi, West Java:\n- **Cikarang Plant:** Jl. Sungkai Blok F25-09H, Kawasan Industri Delta Silicon 3, Lippo Cikarang, Bekasi 17550\n- **Cibitung Plant:** Jl. Raya Imam Bonjol No.1, RT.007/RW.08, Sukadanau, Kec. Cikarang Barat, Kabupaten Bekasi 17843'
            : 'Kami memiliki **2 lokasi pabrik produksi** di Bekasi, Jawa Barat:\n- **Cikarang Plant:** Jl. Sungkai Blok F25-09H, Kawasan Industri Delta Silicon 3, Lippo Cikarang, Bekasi 17550\n- **Cibitung Plant:** Jl. Raya Imam Bonjol No.1, RT.007/RW.08, Sukadanau, Kec. Cikarang Barat, Kabupaten Bekasi 17843',
          actions: [
            { label: 'Google Maps Cikarang', href: MAPS_CIKARANG, external: true },
            { label: 'Google Maps Cibitung', href: MAPS_CIBITUNG, external: true }
          ]
        };
      }

      if (/(harga|biaya|tarif|penawaran|quotation|quote|rfq|order|pesan|kontak|contact|telepon|telp|phone|wa|whatsapp|email|gmail|sales)/.test(q)) {
        const mailUrl = `${GMAIL_BASE}&su=${encodeURIComponent('[RFQ / Website Inquiry] Permintaan Penawaran')}&body=${encodeURIComponent('Halo Tim Sales PT. Gilang Arthajaya Abadi,\n\nSaya tertarik untuk menanyakan penawaran / kerja sama:\n' + userText + '\n\nNama:\nPerusahaan:\nNo. Telepon:\n')}`;
        return {
          content: isEn
            ? 'For quotations (RFQ), custom drawings, or project consultations, please reach our team directly:\n- **Email:** sales@gilangarthajaya.co.id\n- **Phone:** +62 21 8991 3178 / 79\n\nYou can also send your project details directly via our Contact form or Gmail button below.'
            : 'Untuk permintaan penawaran harga (**RFQ**), pengiriman gambar teknik, atau konsultasi proyek, silakan hubungi tim sales kami:\n- **Email:** sales@gilangarthajaya.co.id\n- **Telepon:** +62 21 8991 3178 / 79\n\nAnda dapat langsung membuka Gmail dengan format pesan siap kirim melalui tombol di bawah atau mengisi form di bagian Contact.',
          actions: [
            { label: 'Kirim Penawaran via Gmail', href: mailUrl, external: true },
            { label: 'Buka Form Kontak', href: '#contact' }
          ]
        };
      }

      if (/(sustain|karbon|carbon|co2|emisi|ramah lingkungan|hijau|scope|environment)/.test(q)) {
        return {
          content: isEn
            ? 'Our **Carbon Footprint Declaration (2021–2024)** shows measurable environmental progress:\n- **54% reduction** in CO₂ intensity per unit of sales (2021 to 2024)\n- **Scope 1 (Direct emissions):** 0 tons (2021 & 2024)\n- **Scope 2 (Indirect emissions):** 422 tons (2021) → **313 tons (2024)** (**-26%**)'
            : 'Komitmen **Sustainability** PT. Gilang Arthajaya Abadi (periode 2021–2024):\n- Penurunan intensitas emisi **CO₂ per unit penjualan sebesar 54%**\n- **Scope 1 (Emisi langsung):** 0 ton (2021 & 2024)\n- **Scope 2 (Emisi tidak langsung):** 422 ton (2021) → **313 ton (2024)** (**turun 26%**)',
          actions: [{ label: 'Lihat Bagian Sustainability', href: '#sustainability' }]
        };
      }

      if (/(tentang|profil|sejarah|berdiri|visi|misi|about|company|profile|vision|mission|klien|client|siapa)/.test(q)) {
        return {
          content: isEn
            ? '**PT. Gilang Arthajaya Abadi** was established in **January 2017** as an experienced sheet metal work provider delivering fast, competitive, high-quality engineering solutions.\n- **Vision:** To be the most trusted and advanced sheet metal company in Indonesia.\n- **Mission:** To be the most innovative and advanced sheet metal company in Indonesia.'
            : '**PT. Gilang Arthajaya Abadi** berdiri sejak **Januari 2017** sebagai penyedia solusi sheet metal dan engineering yang mengutamakan presisi, kecepatan, dan keandalan.\n- **Visi:** Menjadi perusahaan sheet metal paling tepercaya dan maju di Indonesia dengan produk berkualitas tinggi dan efisiensi biaya.\n- **Misi:** Menjadi perusahaan sheet metal paling inovatif dan maju di Indonesia.',
          actions: [
            { label: 'Tentang Kami', href: '#about' },
            { label: 'Lihat Klien', href: '#clients' }
          ]
        };
      }

      if (/(terima kasih|makasih|thanks|thank you|oke|ok|siap)/.test(q)) {
        return {
          content: isEn
            ? 'You are very welcome! Feel free to ask anytime or reach out to **sales@gilangarthajaya.co.id** whenever you are ready to discuss your project.'
            : 'Sama-sama! Jika ada pertanyaan lain seputar fabrikasi sheet metal atau ingin konsultasi proyek, silakan tanyakan kapan saja atau hubungi **sales@gilangarthajaya.co.id**.',
          actions: [{ label: 'Hubungi via Gmail', href: GMAIL_BASE, external: true }]
        };
      }

      return {
        content: isEn
          ? 'Thank you for your question! I can share details about **PT. Gilang Arthajaya Abadi** regarding:\n- **Products & Custom Fabrication** (displays, racking, enclosures, interiors)\n- **TRUMPF Machinery & Powder Coating**\n- **Cikarang & Cibitung Plant Locations**\n- **Sustainability & Carbon Footprint**\n- **Quotation / Contact (+62 21 8991 3178)**'
          : 'Terima kasih atas pertanyaannya! Saya dapat membantu Anda dengan informasi mengenai **PT. Gilang Arthajaya Abadi**, seperti:\n- **Produk & Fabrikasi Custom** (display, racking, electrical enclosure, interior)\n- **Mesin TRUMPF & Powder Coating Line**\n- **Lokasi Pabrik Cikarang & Cibitung**\n- **Data Sustainability / Emisi CO₂**\n- **Penawaran Harga & Kontak (+62 21 8991 3178)**',
        actions: [
          { label: 'Tanya Tim Sales (Gmail)', href: `${GMAIL_BASE}&su=${encodeURIComponent('[Website Inquiry] Pertanyaan')}&body=${encodeURIComponent(userText)}`, external: true },
          { label: 'Ke Form Kontak', href: '#contact' }
        ]
      };
    };

    const setOpen = (open) => {
      root.setAttribute('data-open', open ? 'true' : 'false');
      toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggleBtn.setAttribute('aria-label', open ? 'Close GAA AI Assistant' : 'Open GAA AI Assistant');
      win.setAttribute('aria-hidden', open ? 'false' : 'true');
      if (open) {
        setTimeout(() => {
          chatInput.focus();
          scrollToBottom();
        }, 120);
      }
    };

    const sendUserMessage = async (rawText) => {
      const text = (rawText || '').trim();
      if (!text || isBusy) return;

      isBusy = true;
      if (sendBtn) sendBtn.disabled = true;

      const userMsg = { role: 'user', content: text };
      history.push(userMsg);
      appendMessageEl(userMsg);
      saveHistory();

      chatInput.value = '';
      chatInput.style.height = 'auto';
      chatInput.style.overflowY = 'hidden';
      showTyping();

      let botReplyText = null;
      let usedLiveAi = false;

      try {
        const apiMessages = history
          .slice(-10)
          .map((m) => ({ role: m.role, content: m.content }));

        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: apiMessages })
        });

        if (res.ok) {
          const data = await res.json();
          if (data && data.mode === 'ai' && typeof data.reply === 'string' && data.reply.trim()) {
            botReplyText = data.reply.trim();
            usedLiveAi = true;
            if (modeLabel && data.provider) {
              const providerName = data.provider.charAt(0).toUpperCase() + data.provider.slice(1);
              modeLabel.textContent = `AI Live (${providerName}) • Online`;
            }
          }
        }
      } catch (_) {
        // Network / static file preview -> fallback smoothly
      }

      hideTyping();

      let botMsg;
      if (usedLiveAi && botReplyText) {
        botMsg = {
          role: 'assistant',
          content: botReplyText,
          actions: buildContextualActions(text + ' ' + botReplyText)
        };
      } else {
        const local = generateSmartLocalReply(text);
        botMsg = {
          role: 'assistant',
          content: local.content,
          actions: local.actions
        };
      }

      history.push(botMsg);
      appendMessageEl(botMsg);
      saveHistory();

      isBusy = false;
      if (sendBtn) sendBtn.disabled = false;
      chatInput.focus();
    };

    // Initialize conversation
    const saved = loadHistory();
    history = saved || [defaultGreeting];
    renderAll();

    // Events
    toggleBtn.addEventListener('click', () => {
      const currentlyOpen = root.getAttribute('data-open') === 'true';
      setOpen(!currentlyOpen);
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', () => setOpen(false));
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        history = [defaultGreeting];
        saveHistory();
        renderAll();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && root.getAttribute('data-open') === 'true') {
        setOpen(false);
        toggleBtn.focus();
      }
    });

    if (chipsEl) {
      chipsEl.addEventListener('click', (e) => {
        const chip = e.target.closest('.chatbot-chip');
        if (!chip) return;
        const prompt = chip.getAttribute('data-prompt') || chip.textContent;
        sendUserMessage(prompt);
      });
    }

    messagesEl.addEventListener('click', (e) => {
      const actionLink = e.target.closest('a.chatbot-action-link[href^="#"]');
      if (actionLink && window.innerWidth <= 640) {
        setOpen(false);
      }
    });

    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      sendUserMessage(chatInput.value);
    });

    chatInput.addEventListener('input', () => {
      chatInput.style.height = 'auto';
      const nextHeight = Math.min(chatInput.scrollHeight, 92);
      chatInput.style.height = nextHeight + 'px';
      chatInput.style.overflowY = chatInput.scrollHeight > 92 ? 'auto' : 'hidden';
    });

    chatInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendUserMessage(chatInput.value);
      }
    });
  };

  initChatbot();

})();
/* ---------- Admin dashboard (secret 6x logo click) ---------- */
const initAdminDashboard = () => {
  const brand = document.querySelector('.brand');
  const overlay = document.getElementById('admin-overlay');
  const backdrop = document.getElementById('admin-backdrop');
  const authModal = document.getElementById('admin-auth-modal');
  const dashModal = document.getElementById('admin-dash-modal');
  const loginForm = document.getElementById('admin-login-form');
  const authNotice = document.getElementById('admin-auth-notice');
  const authClose = document.getElementById('admin-auth-close');
  const dashClose = document.getElementById('admin-dash-close');
  const logoutBtn = document.getElementById('admin-logout-btn');
  const resetBtn = document.getElementById('admin-reset-btn');
  const exportBtn = document.getElementById('admin-export-btn');
  const importBtn = document.getElementById('admin-import-btn');
  const importFile = document.getElementById('admin-import-file');
  const activeUserEl = document.getElementById('admin-active-user');
  const textWrap = document.getElementById('admin-text-fields');
  const imageWrap = document.getElementById('admin-image-fields');
  const editorForm = document.getElementById('admin-editor-form');
  const saveStatus = document.getElementById('admin-save-status');
  const secTabs = document.getElementById('admin-sec-tabs');

  if (!brand || !overlay || !authModal || !dashModal || !loginForm) return;

  const ADMIN_USER = 'indrut';
  const ADMIN_PASS = 'indrut1';
  const SESSION_KEY = 'gaa_admin_session_v1';
  const CONTENT_KEY = 'gaa_admin_content_v1';
  const IMAGES_KEY = 'gaa_admin_images_v1';

  const showNotice = (msg, type) => {
    if (!authNotice) return;
    authNotice.textContent = msg || '';
    authNotice.className = 'admin-auth-notice ' + (type || '');
  };

  const setStatus = (msg, isError) => {
    if (!saveStatus) return;
    saveStatus.textContent = msg || '';
    saveStatus.className = 'admin-save-status' + (isError ? ' error' : msg ? ' success' : '');
  };

  const readJSON = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : fallback;
    } catch (_) {
      return fallback;
    }
  };

  const writeJSON = (key, value) => localStorage.setItem(key, JSON.stringify(value));

  const getSession = () => {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      const s = JSON.parse(raw);
      return s && s.username ? s : null;
    } catch (_) { return null; }
  };
  const setSession = (username) => sessionStorage.setItem(SESSION_KEY, JSON.stringify({ username, at: Date.now() }));
  const clearSession = () => sessionStorage.removeItem(SESSION_KEY);

  const openOverlay = () => {
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('admin-open');
  };
  const closeOverlay = () => {
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('admin-open');
    authModal.hidden = true;
    dashModal.hidden = true;
    showNotice('', '');
    setStatus('', false);
  };

  const getTextNodes = () => Array.from(document.querySelectorAll('[data-cms]'));
  const getImageNodes = () => Array.from(document.querySelectorAll('[data-cms-img]'));

  const applyContent = (content) => {
    const data = content && typeof content === 'object' ? content : {};
    getTextNodes().forEach((el) => {
      const key = el.getAttribute('data-cms');
      if (!key) return;
      if (!(key in el.dataset)) el.dataset.cmsDefault = el.textContent;
      const val = Object.prototype.hasOwnProperty.call(data, key) ? data[key] : el.dataset.cmsDefault;
      if (typeof val === 'string') el.textContent = val;
    });
  };

  const applyImages = (images) => {
    const data = images && typeof images === 'object' ? images : {};
    getImageNodes().forEach((el) => {
      const key = el.getAttribute('data-cms-img');
      if (!key) return;
      if (!el.dataset.cmsImgDefault) el.dataset.cmsImgDefault = el.getAttribute('src') || '';
      const val = Object.prototype.hasOwnProperty.call(data, key) ? data[key] : el.dataset.cmsImgDefault;
      if (typeof val === 'string' && val.trim()) el.setAttribute('src', val);
    });
  };

  const collectDefaults = () => {
    const content = {};
    getTextNodes().forEach((el) => {
      const key = el.getAttribute('data-cms');
      if (key) content[key] = el.dataset.cmsDefault ?? el.textContent ?? '';
    });
    const images = {};
    getImageNodes().forEach((el) => {
      const key = el.getAttribute('data-cms-img');
      if (key) images[key] = el.dataset.cmsImgDefault ?? el.getAttribute('src') ?? '';
    });
    return { content, images };
  };

  const labelize = (key) => key
    .replace(/^img\./, 'Gambar: ')
    .replace(/[._-]+/g, ' ')
    .replace(/\b\w/g, (m) => m.toUpperCase());

  const buildTextFields = () => {
    if (!textWrap) return;
    const saved = readJSON(CONTENT_KEY, {});
    const nodes = getTextNodes();
    const seen = new Set();
    textWrap.innerHTML = '';
    nodes.forEach((el) => {
      const key = el.getAttribute('data-cms');
      if (!key || seen.has(key)) return;
      seen.add(key);
      const def = el.dataset.cmsDefault ?? el.textContent ?? '';
      const val = typeof saved[key] === 'string' ? saved[key] : def;
      const isLong = val.length > 90 || /lead|body|text|desc|address|foot|note/i.test(key);
      const field = document.createElement('label');
      field.className = 'admin-field';
      const span = document.createElement('span');
      span.className = 'admin-label';
      span.textContent = labelize(key);
      field.appendChild(span);
      const input = isLong ? document.createElement('textarea') : document.createElement('input');
      input.className = 'admin-input' + (isLong ? ' admin-textarea' : '');
      if (!isLong) input.type = 'text';
      if (isLong) input.rows = 3;
      input.value = val;
      input.dataset.adminContentKey = key;
      field.appendChild(input);
      textWrap.appendChild(field);
    });
  };

  const buildImageFields = () => {
    if (!imageWrap) return;
    const saved = readJSON(IMAGES_KEY, {});
    const nodes = getImageNodes();
    const seen = new Set();
    imageWrap.innerHTML = '';
    nodes.forEach((el) => {
      const key = el.getAttribute('data-cms-img');
      if (!key || seen.has(key)) return;
      seen.add(key);
      const def = el.dataset.cmsImgDefault ?? el.getAttribute('src') ?? '';
      const val = typeof saved[key] === 'string' && saved[key].trim() ? saved[key] : def;
      const card = document.createElement('div');
      card.className = 'admin-image-edit-card';
      card.innerHTML = `
        <div class="admin-image-edit-preview"><img src="${val.replace(/"/g, '&quot;')}" alt="${labelize(key)}" data-admin-img-preview="${key}"></div>
        <div class="admin-image-edit-meta">
          <label class="admin-field" style="margin:0">
            <span class="admin-label">${labelize(key)}</span>
            <input class="admin-input" type="text" value="${val.replace(/"/g, '&quot;')}" data-admin-image-key="${key}" placeholder="images/... atau URL gambar">
          </label>
          <div class="admin-image-actions">
            <label class="admin-btn-ghost admin-btn-small admin-upload-label"><span>Upload</span><input type="file" accept="image/*" data-admin-image-upload="${key}" hidden></label>
            <button type="button" class="admin-btn-ghost admin-btn-small admin-btn-danger" data-admin-image-reset="${key}">Reset</button>
          </div>
        </div>`;
      imageWrap.appendChild(card);
    });

    imageWrap.querySelectorAll('[data-admin-image-upload]').forEach((input) => {
      input.addEventListener('change', () => {
        const file = input.files && input.files[0];
        const key = input.getAttribute('data-admin-image-upload');
        if (!file || !key) return;
        const reader = new FileReader();
        reader.onload = () => {
          const result = typeof reader.result === 'string' ? reader.result : '';
          const textInput = imageWrap.querySelector(`[data-admin-image-key="${CSS.escape(key)}"]`);
          const preview = imageWrap.querySelector(`[data-admin-img-preview="${CSS.escape(key)}"]`);
          if (textInput) textInput.value = result;
          if (preview) preview.src = result;
          setStatus('Gambar siap disimpan. Klik "Simpan & Terapkan".', false);
        };
        reader.readAsDataURL(file);
        input.value = '';
      });
    });

    imageWrap.querySelectorAll('[data-admin-image-reset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-admin-image-reset');
        if (!key) return;
        const node = document.querySelector(`[data-cms-img="${CSS.escape(key)}"]`);
        const def = node?.dataset.cmsImgDefault || node?.getAttribute('src') || '';
        const textInput = imageWrap.querySelector(`[data-admin-image-key="${CSS.escape(key)}"]`);
        const preview = imageWrap.querySelector(`[data-admin-img-preview="${CSS.escape(key)}"]`);
        if (textInput) textInput.value = def;
        if (preview) preview.src = def;
      });
    });

    imageWrap.querySelectorAll('[data-admin-image-key]').forEach((input) => {
      input.addEventListener('input', () => {
        const key = input.getAttribute('data-admin-image-key');
        const preview = imageWrap.querySelector(`[data-admin-img-preview="${CSS.escape(key)}"]`);
        if (preview && input.value.trim()) preview.src = input.value.trim();
      });
    });
  };

  const openAuth = () => {
    dashModal.hidden = true;
    authModal.hidden = false;
    openOverlay();
    showNotice('Masukkan username dan password admin.', 'info');
    setTimeout(() => document.getElementById('admin-username')?.focus(), 60);
  };

  const openDashboard = (username) => {
    authModal.hidden = true;
    dashModal.hidden = false;
    openOverlay();
    if (activeUserEl) activeUserEl.textContent = username || ADMIN_USER;
    buildTextFields();
    buildImageFields();
    setStatus('', false);
  };

  const openEntry = () => {
    const session = getSession();
    if (session && session.username === ADMIN_USER) openDashboard(session.username);
    else openAuth();
  };

  // Apply saved content/images on load
  applyContent(readJSON(CONTENT_KEY, {}));
  applyImages(readJSON(IMAGES_KEY, {}));

  // Secret trigger: 6 clicks on top GAA logo
  let clicks = 0;
  let clickTimer = null;
  brand.addEventListener('click', (e) => {
    clicks += 1;
    clearTimeout(clickTimer);
    if (clicks >= 6) {
      e.preventDefault();
      e.stopPropagation();
      clicks = 0;
      openEntry();
      return;
    }
    clickTimer = setTimeout(() => { clicks = 0; }, 1200);
  }, true);

  authClose?.addEventListener('click', closeOverlay);
  dashClose?.addEventListener('click', closeOverlay);
  backdrop?.addEventListener('click', closeOverlay);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('open')) closeOverlay();
  });

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = (document.getElementById('admin-username')?.value || '').trim();
    const password = (document.getElementById('admin-password')?.value || '').trim();
    if (username !== ADMIN_USER || password !== ADMIN_PASS) {
      showNotice('Username atau password salah.', 'error');
      return;
    }
    setSession(ADMIN_USER);
    loginForm.reset();
    openDashboard(ADMIN_USER);
  });

  logoutBtn?.addEventListener('click', () => {
    clearSession();
    closeOverlay();
    openAuth();
  });

  secTabs?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-sec]');
    if (!btn) return;
    const sec = btn.getAttribute('data-sec');
    secTabs.querySelectorAll('[data-sec]').forEach((b) => b.classList.toggle('active', b === btn));
    document.querySelectorAll('[data-sec-panel]').forEach((p) => p.classList.toggle('active', p.getAttribute('data-sec-panel') === sec));
  });

  editorForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const content = {};
    editorForm.querySelectorAll('[data-admin-content-key]').forEach((input) => {
      const key = input.getAttribute('data-admin-content-key');
      if (key) content[key] = input.value;
    });
    const images = {};
    editorForm.querySelectorAll('[data-admin-image-key]').forEach((input) => {
      const key = input.getAttribute('data-admin-image-key');
      if (key && input.value.trim()) images[key] = input.value.trim();
    });
    writeJSON(CONTENT_KEY, content);
    writeJSON(IMAGES_KEY, images);
    applyContent(content);
    applyImages(images);
    setStatus('Tersimpan & diterapkan di browser ini.', false);
  });

  resetBtn?.addEventListener('click', () => {
    if (!confirm('Kembalikan semua konten/gambar ke tampilan awal?')) return;
    localStorage.removeItem(CONTENT_KEY);
    localStorage.removeItem(IMAGES_KEY);
    const defaults = collectDefaults();
    applyContent({});
    applyImages({});
    buildTextFields();
    buildImageFields();
    setStatus('Konten dikembalikan ke default.', false);
  });

  exportBtn?.addEventListener('click', () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      content: readJSON(CONTENT_KEY, {}),
      images: readJSON(IMAGES_KEY, {}),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'gaa-admin-content.json';
    a.click();
    URL.revokeObjectURL(a.href);
  });

  importBtn?.addEventListener('click', () => importFile?.click());
  importFile?.addEventListener('change', async () => {
    const file = importFile.files && importFile.files[0];
    if (!file) return;
    try {
      const text = await file.text();
      const data = JSON.parse(text);
      const content = data.content && typeof data.content === 'object' ? data.content : {};
      const images = data.images && typeof data.images === 'object' ? data.images : {};
      writeJSON(CONTENT_KEY, content);
      writeJSON(IMAGES_KEY, images);
      applyContent(content);
      applyImages(images);
      buildTextFields();
      buildImageFields();
      setStatus('Import berhasil diterapkan.', false);
    } catch (_) {
      setStatus('File JSON tidak valid.', true);
    }
    importFile.value = '';
  });
};

try { initAdminDashboard(); } catch (err) { console.error('Admin init error:', err); }
