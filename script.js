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

  /* ---------- Secret 3x Logo Click -> Admin Auth & Content Editor ---------- */
  const initAdminDashboard = () => {
    const brandLink = document.querySelector('.site-header .brand');
    const overlay = document.getElementById('admin-overlay');
    const backdrop = document.getElementById('admin-backdrop');
    const authModal = document.getElementById('admin-auth-modal');
    const dashModal = document.getElementById('admin-dash-modal');
    const authCloseBtn = document.getElementById('admin-auth-close');
    const dashCloseBtn = document.getElementById('admin-dash-close');
    const previewCloseBtn = document.getElementById('admin-preview-close');

    const loginForm = document.getElementById('admin-login-form');
    const authNotice = document.getElementById('admin-auth-notice');

    const activeUserEl = document.getElementById('admin-active-user');
    const secTabs = document.getElementById('admin-sec-tabs');
    const editorForm = document.getElementById('admin-editor-form');
    const saveBtn = document.getElementById('admin-save-btn');
    const resetBtn = document.getElementById('admin-reset-btn');
    const logoutBtn = document.getElementById('admin-logout-btn');
    const exportBtn = document.getElementById('admin-export-btn');
    const importBtn = document.getElementById('admin-import-btn');
    const importFile = document.getElementById('admin-import-file');
    const saveStatus = document.getElementById('admin-save-status');

    // Image editor refs
    const imageEditorModal = document.getElementById('admin-image-editor-modal');
    const imageEditorClose = document.getElementById('admin-image-editor-close');
    const imageEditorName = document.getElementById('admin-image-editor-name');
    const imageEditorCanvas = document.getElementById('admin-image-editor-canvas');
    const imageEditorStage = document.getElementById('admin-image-editor-stage');
    const imageEditorStatus = document.getElementById('admin-image-editor-status');
    const imgEditAspect = document.getElementById('img-edit-aspect');
    const imgEditZoom = document.getElementById('img-edit-zoom');
    const imgEditBright = document.getElementById('img-edit-bright');
    const imgEditContrast = document.getElementById('img-edit-contrast');
    const imgEditSat = document.getElementById('img-edit-sat');
    const imgEditZoomVal = document.getElementById('img-edit-zoom-val');
    const imgEditBrightVal = document.getElementById('img-edit-bright-val');
    const imgEditContrastVal = document.getElementById('img-edit-contrast-val');
    const imgEditSatVal = document.getElementById('img-edit-sat-val');
    const imgEditRotLeft = document.getElementById('img-edit-rot-left');
    const imgEditRotRight = document.getElementById('img-edit-rot-right');
    const imgEditFlipH = document.getElementById('img-edit-flip-h');
    const imgEditFlipV = document.getElementById('img-edit-flip-v');
    const imgEditReset = document.getElementById('img-edit-reset');
    const imgEditCancel = document.getElementById('img-edit-cancel');
    const imgEditApply = document.getElementById('img-edit-apply');

    if (!brandLink || !overlay || !authModal || !dashModal || !editorForm) return;

    const USERS_KEY = 'gaa_admin_users_v1';
    const SESSION_KEY = 'gaa_admin_session_v1';
    const CONTENT_KEY = 'gaa_site_content_v1';
    const IMAGES_KEY = 'gaa_site_images_v1';
    const GALLERY_KEY = 'gaa_site_gallery_v1';
    const MULTILINE_HTML_KEYS = new Set(['about.badgeText', 'products.ctaTitle', 'footer.tagline']);

    const escapeHtml = (str) => String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

    const toBrHtml = (text) => escapeHtml(text).replace(/\r?\n/g, '<br/>');

    const fromBrHtml = (html) => {
      const tmp = document.createElement('div');
      tmp.innerHTML = (html || '').replace(/<br\s*\/?>/gi, '\n');
      return (tmp.textContent || '').trim();
    };

    /* ----- Default CMS content snapshot from initial DOM ----- */
    const defaultContent = {};
    const defaultImages = {};

    const captureDefaults = () => {
      document.querySelectorAll('[data-cms]').forEach((el) => {
        const key = el.getAttribute('data-cms');
        if (!key) return;
        if (MULTILINE_HTML_KEYS.has(key)) {
          defaultContent[key] = fromBrHtml(el.innerHTML);
        } else {
          defaultContent[key] = (el.textContent || '').replace(/\s+/g, ' ').trim();
        }
      });

      document.querySelectorAll('[data-cms-href]').forEach((el) => {
        const key = el.getAttribute('data-cms-href');
        if (!key) return;
        defaultContent[key] = el.getAttribute('href') || '';
      });

      document.querySelectorAll('[data-cms-img]').forEach((el) => {
        const key = el.getAttribute('data-cms-img');
        if (!key) return;
        defaultImages[key] = el.getAttribute('src') || '';
      });

      const ribbonTrack = document.getElementById('ribbon-track');
      if (ribbonTrack) {
        const items = Array.from(ribbonTrack.querySelectorAll('.ribbon-item'))
          .map((item) => (item.textContent || '').trim())
          .filter(Boolean);
        const half = items.length >= 2 && items.length % 2 === 0
          ? items.slice(0, items.length / 2)
          : items;
        defaultContent['ribbon.items'] = half.join(', ');
      }

      // Capture default product/facility gallery from existing DOM
      const productCards = Array.from(document.querySelectorAll('.product-grid .product-card:not(.product-card--cta)'));
      defaultGallery.products = productCards.map((card, i) => {
        const img = card.querySelector('img');
        const tag = card.querySelector('.product-tag');
        const dataImgKey = img?.getAttribute('data-cms-img') || `img.product${i + 1}`;
        const tagKey = tag?.getAttribute('data-cms') || `products.tag${i + 1}`;
        const image = img?.getAttribute('src') || `images/product-${i + 1}.jpg`;
        const label = (tag?.textContent || '').replace(/\s+/g, ' ').trim() || `Produk ${i + 1}`;
        // Keep old defaults for migration
        if (dataImgKey) defaultImages[dataImgKey] = defaultImages[dataImgKey] || image;
        if (tagKey && !(tagKey in defaultContent)) defaultContent[tagKey] = label;
        return { id: `prd_default_${i + 1}`, image, label, _imgKey: dataImgKey, _tagKey: tagKey };
      });

      const facilityCards = Array.from(document.querySelectorAll('.facility-grid .facility-card'));
      defaultGallery.facilities = facilityCards.map((card, i) => {
        const img = card.querySelector('img');
        const nameEl = card.querySelector('.facility-name');
        const descEl = card.querySelector('.facility-desc');
        const dataImgKey = img?.getAttribute('data-cms-img') || `img.machine${i + 1}`;
        const nameKey = nameEl?.getAttribute('data-cms') || `facilities.item${i + 1}Name`;
        const descKey = descEl?.getAttribute('data-cms') || `facilities.item${i + 1}Desc`;
        const image = img?.getAttribute('src') || `images/machine-${i + 1}.jpg`;
        const name = (nameEl?.textContent || '').replace(/\s+/g, ' ').trim() || `Fasilitas ${i + 1}`;
        const desc = (descEl?.textContent || '').replace(/\s+/g, ' ').trim() || '';
        if (dataImgKey) defaultImages[dataImgKey] = defaultImages[dataImgKey] || image;
        if (nameKey && !(nameKey in defaultContent)) defaultContent[nameKey] = name;
        if (descKey && !(descKey in defaultContent)) defaultContent[descKey] = desc;
        return { id: `fac_default_${i + 1}`, image, name, desc, _imgKey: dataImgKey, _nameKey: nameKey, _descKey: descKey };
      });
    };

    const loadSavedContent = () => {
      try {
        const raw = localStorage.getItem(CONTENT_KEY);
        if (!raw) return {};
        const parsed = JSON.parse(raw);
        return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
      } catch (_) {
        return {};
      }
    };

    const saveContentMap = (data) => {
      localStorage.setItem(CONTENT_KEY, JSON.stringify(data));
    };

    const loadSavedImages = () => {
      try {
        const raw = localStorage.getItem(IMAGES_KEY);
        if (!raw) return {};
        const parsed = JSON.parse(raw);
        return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
      } catch (_) {
        return {};
      }
    };

    const saveImagesMap = (data) => {
      localStorage.setItem(IMAGES_KEY, JSON.stringify(data));
    };

    let imageMap = loadSavedImages();

    const getImageSource = (key) => {
      const val = imageMap && typeof imageMap[key] === 'string' ? imageMap[key] : '';
      return val || defaultImages[key] || '';
    };

    const uid = (prefix) => `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;

    const defaultGallery = { products: [], facilities: [] };
    let galleryData = { products: [], facilities: [] };

    const loadSavedGallery = () => {
      try {
        const raw = localStorage.getItem(GALLERY_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object') return null;
        return parsed;
      } catch (_) {
        return null;
      }
    };

    const saveGallery = (data) => {
      localStorage.setItem(GALLERY_KEY, JSON.stringify(data));
    };

    const normalizeProductItem = (item, index) => {
      const fallback = defaultGallery.products[index] || {};
      const id = String(item?.id || fallback.id || uid('prd'));
      const image = String(item?.image || fallback.image || `images/product-${Math.min(index + 1, 11)}.jpg`);
      const label = String(item?.label ?? fallback.label ?? `Produk ${index + 1}`);
      return { id, image, label };
    };

    const normalizeFacilityItem = (item, index) => {
      const fallback = defaultGallery.facilities[index] || {};
      const id = String(item?.id || fallback.id || uid('fac'));
      const image = String(item?.image || fallback.image || `images/machine-${Math.min(index + 1, 6)}.jpg`);
      const name = String(item?.name ?? fallback.name ?? `Fasilitas ${index + 1}`);
      const desc = String(item?.desc ?? fallback.desc ?? '');
      return { id, image, name, desc };
    };

    const normalizeGallery = (raw) => {
      const src = raw && typeof raw === 'object' ? raw : {};
      const products = Array.isArray(src.products) && src.products.length
        ? src.products.map((it, i) => normalizeProductItem(it, i))
        : defaultGallery.products.map((it, i) => normalizeProductItem(it, i));
      const facilities = Array.isArray(src.facilities) && src.facilities.length
        ? src.facilities.map((it, i) => normalizeFacilityItem(it, i))
        : defaultGallery.facilities.map((it, i) => normalizeFacilityItem(it, i));
      return { products, facilities };
    };

    const applyContentToPage = (contentMap) => {
      const merged = { ...defaultContent, ...(contentMap || {}) };

      document.querySelectorAll('[data-cms]').forEach((el) => {
        const key = el.getAttribute('data-cms');
        if (!key || !(key in merged)) return;
        const val = String(merged[key] ?? '');

        if (MULTILINE_HTML_KEYS.has(key)) {
          el.innerHTML = toBrHtml(val);
        } else {
          el.textContent = val;
        }

        if (key === 'contact.email' || key === 'footer.ctaEmail') {
          const anchor = el.tagName === 'A' ? el : el.closest('a');
          if (anchor && val.includes('@')) {
            anchor.setAttribute('href', 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(val.trim()));
          }
        }

        if (key === 'contact.phoneMain') {
          const cleanDigits = val.replace(/[^+\d]/g, '');
          if (cleanDigits) el.setAttribute('href', 'tel:' + cleanDigits);
        }
      });

      document.querySelectorAll('[data-cms-href]').forEach((el) => {
        const key = el.getAttribute('data-cms-href');
        if (!key || !(key in merged)) return;
        const url = String(merged[key] || '').trim();
        if (/^https?:\/\//i.test(url)) {
          el.setAttribute('href', url);
        }
      });

      if ('ribbon.items' in merged) {
        const ribbonTrack = document.getElementById('ribbon-track');
        if (ribbonTrack) {
          const list = String(merged['ribbon.items'])
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean);
          if (list.length > 0) {
            const doubled = list.concat(list);
            ribbonTrack.innerHTML = doubled
              .map((label) => `<span class="ribbon-item"><span class="ribbon-star"></span>${escapeHtml(label)}</span>`)
              .join('');
          }
        }
      }
    };

    const applyImagesToPage = (map) => {
      const activeMap = map && typeof map === 'object' ? map : {};
      document.querySelectorAll('[data-cms-img]').forEach((el) => {
        const key = el.getAttribute('data-cms-img');
        if (!key) return;
        const src = (typeof activeMap[key] === 'string' && activeMap[key]) || defaultImages[key] || '';
        if (src) el.setAttribute('src', src);
        if (!el.dataset.cmsImgFallback) {
          el.dataset.cmsImgFallback = '1';
          el.addEventListener('error', () => {
            const fallback = defaultImages[key];
            if (fallback && el.getAttribute('src') !== fallback) el.setAttribute('src', fallback);
          });
        }
      });
    };

    const refreshImagePreviews = () => {
      editorForm.querySelectorAll('[data-img-preview]').forEach((img) => {
        const key = img.getAttribute('data-img-preview');
        if (!key) return;
        const src = getImageSource(key);
        if (src) img.setAttribute('src', src);
      });
      editorForm.querySelectorAll('[data-img-path]').forEach((el) => {
        const key = el.getAttribute('data-img-path');
        if (!key) return;
        const src = getImageSource(key);
        if (!src) {
          el.textContent = '-';
          return;
        }
        if (src.startsWith('data:image/')) {
          const approxKb = Math.max(1, Math.round((src.length * 3) / 4 / 1024));
          el.textContent = `Gambar kustom (tersimpan di browser, ~${approxKb} KB)`;
        } else {
          el.textContent = src;
        }
      });
    };

    const setStatus = (msg, isError) => {
      if (!saveStatus) return;
      saveStatus.textContent = msg || '';
      saveStatus.style.color = isError ? '#ffb8b8' : '#b8f7dc';
    };

    const collectContentFromForm = () => {
      // Start from published + saved content so hidden/removed form sections don't wipe values.
      const updated = { ...publishedContent, ...loadSavedContent() };
      editorForm.querySelectorAll('[data-key]').forEach((input) => {
        const key = input.getAttribute('data-key');
        if (!key) return;
        updated[key] = input.value;
      });
      return updated;
    };

    const persistImages = (showMsg) => {
      try {
        saveImagesMap(imageMap);
        if (showMsg) setStatus(showMsg, false);
        return true;
      } catch (err) {
        console.error('Gagal menyimpan gambar:', err);
        setStatus('Gagal menyimpan gambar. Ukuran penyimpanan browser mungkin penuh. Coba gunakan gambar yang lebih kecil.', true);
        return false;
      }
    };

    const buildInitialGallery = (savedContent, savedImages) => {
      const saved = loadSavedGallery();
      if (saved) return normalizeGallery(saved);
      if (publishedGallery) return normalizeGallery(publishedGallery);

      // Migrate from old static/default setup
      const products = defaultGallery.products.map((d, i) => {
        const oldImgKey = d._imgKey || `img.product${i + 1}`;
        const oldTagKey = d._tagKey || `products.tag${i + 1}`;
        return {
          id: d.id || uid('prd'),
          image: (savedImages && savedImages[oldImgKey]) || d.image || `images/product-${i + 1}.jpg`,
          label: (savedContent && typeof savedContent[oldTagKey] === 'string') ? savedContent[oldTagKey] : (d.label || `Produk ${i + 1}`)
        };
      });
      const facilities = defaultGallery.facilities.map((d, i) => {
        const oldImgKey = d._imgKey || `img.machine${i + 1}`;
        const oldNameKey = d._nameKey || `facilities.item${i + 1}Name`;
        const oldDescKey = d._descKey || `facilities.item${i + 1}Desc`;
        return {
          id: d.id || uid('fac'),
          image: (savedImages && savedImages[oldImgKey]) || d.image || `images/machine-${i + 1}.jpg`,
          name: (savedContent && typeof savedContent[oldNameKey] === 'string') ? savedContent[oldNameKey] : (d.name || `Fasilitas ${i + 1}`),
          desc: (savedContent && typeof savedContent[oldDescKey] === 'string') ? savedContent[oldDescKey] : (d.desc || '')
        };
      });
      return normalizeGallery({ products, facilities });
    };

    const renderProductsGallery = () => {
      const grid = document.querySelector('.product-grid');
      if (!grid) return;
      const ctaCard = grid.querySelector('.product-card--cta');

      // Remove existing non-CTA cards
      Array.from(grid.querySelectorAll('.product-card:not(.product-card--cta)')).forEach((el) => el.remove());

      galleryData.products.forEach((item, index) => {
        const fig = document.createElement('figure');
        fig.className = 'product-card glass-panel reveal is-visible';
        fig.setAttribute('data-gallery-product', item.id);
        fig.innerHTML = `
            <div class="product-media">
              <img src="${escapeHtml(item.image || '')}" alt="${escapeHtml(item.label || `Produk ${index + 1}`)}" loading="lazy" decoding="async" />
              <div class="product-overlay">
                <span class="product-tag">${escapeHtml(item.label || `Produk ${index + 1}`)}</span>
              </div>
            </div>`;
        const imgEl = fig.querySelector('img');
        if (imgEl) {
          imgEl.addEventListener('error', () => {
            if (imgEl.dataset.fallback) return;
            imgEl.dataset.fallback = '1';
            imgEl.src = `images/product-${Math.min(index + 1, 11)}.jpg`;
          });
        }
        if (ctaCard) grid.insertBefore(fig, ctaCard);
        else grid.appendChild(fig);
      });

      // If no CTA exists, nothing to do. If CTA exists it stays last.
    };

    const renderFacilitiesGallery = () => {
      const grid = document.querySelector('.facility-grid');
      if (!grid) return;
      grid.innerHTML = '';
      galleryData.facilities.forEach((item, index) => {
        const num = String(index + 1).padStart(2, '0');
        const article = document.createElement('article');
        article.className = 'facility-card glass-panel reveal is-visible';
        article.setAttribute('data-gallery-facility', item.id);
        article.innerHTML = `
            <div class="facility-media">
              <img src="${escapeHtml(item.image || '')}" alt="${escapeHtml(item.name || `Fasilitas ${index + 1}`)}" loading="lazy" decoding="async" width="1200" height="800" />
              <div class="facility-media-sheen" aria-hidden="true"></div>
            </div>
            <div class="facility-body">
              <p class="facility-index">${num}</p>
              <div>
                <h3 class="facility-name">${escapeHtml(item.name || `Fasilitas ${index + 1}`)}</h3>
                <p class="facility-desc">${escapeHtml(item.desc || '')}</p>
              </div>
            </div>`;
        const imgEl = article.querySelector('img');
        if (imgEl) {
          imgEl.addEventListener('error', () => {
            if (imgEl.dataset.fallback) return;
            imgEl.dataset.fallback = '1';
            imgEl.src = `images/machine-${Math.min(index + 1, 6)}.jpg`;
          });
        }
        grid.appendChild(article);
      });
    };

    const renderGalleries = () => {
      renderProductsGallery();
      renderFacilitiesGallery();
    };

    const persistGallery = (showMsg) => {
      try {
        ensureGalleryData();
        saveGallery(galleryData);
        if (showMsg) setStatus(showMsg, false);
        return true;
      } catch (err) {
        console.error('Gagal menyimpan galeri gambar:', err);
        setStatus('Gagal menyimpan data gambar/galeri. Penyimpanan browser mungkin penuh.', true);
        return false;
      }
    };

    const getGalleryItem = (kind, id) => {
      const list = kind === 'facilities' ? galleryData.facilities : galleryData.products;
      return list.find((it) => it.id === id) || null;
    };

    const updateGalleryItem = (kind, id, patch) => {
      const listName = kind === 'facilities' ? 'facilities' : 'products';
      galleryData[listName] = galleryData[listName].map((it) => it.id === id ? { ...it, ...patch } : it);
    };

    const removeGalleryItem = (kind, id) => {
      const listName = kind === 'facilities' ? 'facilities' : 'products';
      const list = galleryData[listName];
      if (list.length <= 1) {
        setStatus('Minimal harus ada 1 item. Anda bisa mengganti gambar/keterangannya tanpa menghapus.', true);
        return false;
      }
      galleryData[listName] = list.filter((it) => it.id !== id);
      return true;
    };

    const renderAdminProductList = () => {
      const wrap = document.getElementById('admin-product-list');
      if (!wrap) return;
      ensureGalleryData();
      wrap.innerHTML = galleryData.products.map((item, index) => `
        <div class="admin-image-card admin-image-card--gallery" data-gallery-kind="products" data-gallery-id="${escapeHtml(item.id)}">
          <div class="admin-image-card-top">
            <span class="admin-image-badge">Produk ${index + 1}</span>
            <button type="button" class="admin-icon-btn danger" data-gallery-delete="products" data-gallery-id="${escapeHtml(item.id)}" aria-label="Hapus produk ${index + 1}" title="Hapus item">✕</button>
          </div>
          <div class="admin-image-preview-wrap">
            <img class="admin-image-preview" data-gallery-preview="products:${escapeHtml(item.id)}" src="${escapeHtml(item.image || '')}" alt="Preview ${escapeHtml(item.label || `Produk ${index + 1}`)}" loading="lazy" />
          </div>
          <div class="admin-image-fields">
            <label class="admin-field admin-field--compact">
              <span class="admin-label">Label / Keterangan Gambar</span>
              <input class="admin-input" type="text" data-gallery-field="products:label:${escapeHtml(item.id)}" value="${escapeHtml(item.label || '')}" placeholder="Contoh: Cover Side" />
            </label>
          </div>
          <div class="admin-image-actions">
            <label class="admin-btn-ghost admin-btn-small admin-upload-label">
              <span>Upload/Ganti</span>
              <input type="file" accept="image/*" class="admin-image-input" data-gallery-upload="products:${escapeHtml(item.id)}" hidden />
            </label>
            <button type="button" class="admin-btn-ghost admin-btn-small" data-gallery-edit="products:${escapeHtml(item.id)}">Edit Gambar</button>
          </div>
        </div>`).join('');
    };

    const renderAdminFacilityList = () => {
      const wrap = document.getElementById('admin-facility-list');
      if (!wrap) return;
      ensureGalleryData();
      wrap.innerHTML = galleryData.facilities.map((item, index) => `
        <div class="admin-image-card admin-image-card--gallery" data-gallery-kind="facilities" data-gallery-id="${escapeHtml(item.id)}">
          <div class="admin-image-card-top">
            <span class="admin-image-badge">Fasilitas ${index + 1}</span>
            <button type="button" class="admin-icon-btn danger" data-gallery-delete="facilities" data-gallery-id="${escapeHtml(item.id)}" aria-label="Hapus fasilitas ${index + 1}" title="Hapus item">✕</button>
          </div>
          <div class="admin-image-preview-wrap">
            <img class="admin-image-preview" data-gallery-preview="facilities:${escapeHtml(item.id)}" src="${escapeHtml(item.image || '')}" alt="Preview ${escapeHtml(item.name || `Fasilitas ${index + 1}`)}" loading="lazy" />
          </div>
          <div class="admin-image-fields">
            <label class="admin-field admin-field--compact">
              <span class="admin-label">Nama Fasilitas</span>
              <input class="admin-input" type="text" data-gallery-field="facilities:name:${escapeHtml(item.id)}" value="${escapeHtml(item.name || '')}" placeholder="Nama fasilitas" />
            </label>
            <label class="admin-field admin-field--compact">
              <span class="admin-label">Keterangan / Deskripsi</span>
              <textarea class="admin-input admin-textarea" rows="2" data-gallery-field="facilities:desc:${escapeHtml(item.id)}" placeholder="Deskripsi fasilitas">${escapeHtml(item.desc || '')}</textarea>
            </label>
          </div>
          <div class="admin-image-actions">
            <label class="admin-btn-ghost admin-btn-small admin-upload-label">
              <span>Upload/Ganti</span>
              <input type="file" accept="image/*" class="admin-image-input" data-gallery-upload="facilities:${escapeHtml(item.id)}" hidden />
            </label>
            <button type="button" class="admin-btn-ghost admin-btn-small" data-gallery-edit="facilities:${escapeHtml(item.id)}">Edit Gambar</button>
          </div>
        </div>`).join('');
    };

    const renderAdminGalleryLists = () => {
      renderAdminProductList();
      renderAdminFacilityList();
    };

    const ensureGalleryData = () => {
      if (!galleryData || !Array.isArray(galleryData.products) || !Array.isArray(galleryData.facilities)) {
        galleryData = normalizeGallery(null);
      }
      if (!galleryData.products.length) galleryData.products = defaultGallery.products.map((it, i) => normalizeProductItem(it, i));
      if (!galleryData.facilities.length) galleryData.facilities = defaultGallery.facilities.map((it, i) => normalizeFacilityItem(it, i));
    };

    /* ----- Published content (hasil Export admin yang di-commit ke repo) ----- */
    let publishedContent = {};
    let publishedImages = {};
    let publishedGallery = null;

    const loadPublishedData = () => {
      try {
        const el = document.getElementById('gaa-published-data');
        if (!el) return;
        const b64 = (el.textContent || '').trim();
        if (!b64) return;
        const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
        const json = new TextDecoder().decode(bytes);
        const parsed = JSON.parse(json);
        if (!parsed || typeof parsed !== 'object') return;
        if (parsed.content && typeof parsed.content === 'object' && !Array.isArray(parsed.content)) {
          publishedContent = parsed.content;
        }
        if (parsed.images && typeof parsed.images === 'object' && !Array.isArray(parsed.images)) {
          publishedImages = parsed.images;
        }
        if (parsed.gallery && typeof parsed.gallery === 'object' && !Array.isArray(parsed.gallery)) {
          publishedGallery = parsed.gallery;
        }
      } catch (err) {
        console.warn('Gagal membaca data publish:', err);
      }
    };

    captureDefaults();
    loadPublishedData();
    imageMap = { ...publishedImages, ...loadSavedImages() };
    const savedContentInitial = { ...publishedContent, ...loadSavedContent() };
    galleryData = buildInitialGallery(savedContentInitial, imageMap);
    applyContentToPage(savedContentInitial);
    applyImagesToPage(imageMap);
    renderGalleries();

    /* ----- Auth helpers ----- */
    const getUsers = () => {
      try {
        const raw = localStorage.getItem(USERS_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
      } catch (_) {
        return [];
      }
    };

    const saveUsers = (users) => {
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
    };

    const getSession = () => {
      try {
        const raw = sessionStorage.getItem(SESSION_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (!parsed || !parsed.username) return null;
        const exists = getUsers().some((u) => u.username.toLowerCase() === parsed.username.toLowerCase());
        return exists ? parsed : null;
      } catch (_) {
        return null;
      }
    };

    const setSession = (username) => {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify({ username, loggedInAt: Date.now() }));
    };

    const clearSession = () => {
      sessionStorage.removeItem(SESSION_KEY);
    };

    const randomSalt = () => {
      if (window.crypto && window.crypto.getRandomValues) {
        const arr = new Uint8Array(12);
        window.crypto.getRandomValues(arr);
        return Array.from(arr, (b) => b.toString(16).padStart(2, '0')).join('');
      }
      return Math.random().toString(36).slice(2) + Date.now().toString(36);
    };

    const hashPassword = async (password, salt) => {
      const payload = `${salt}:${password}`;
      if (window.crypto && window.crypto.subtle && typeof TextEncoder !== 'undefined') {
        const data = new TextEncoder().encode(payload);
        const buf = await window.crypto.subtle.digest('SHA-256', data);
        return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join('');
      }
      // Deterministic fallback for non-secure contexts
      let h1 = 0x811c9dc5;
      let h2 = 0xdeadbeef;
      for (let i = 0; i < payload.length; i++) {
        const c = payload.charCodeAt(i);
        h1 = Math.imul(h1 ^ c, 0x01000193);
        h2 = Math.imul(h2 ^ c, 2654435761);
      }
      return (h1 >>> 0).toString(16) + (h2 >>> 0).toString(16);
    };

    /* ----- UI state helpers ----- */
    const showNotice = (msg, type = 'info') => {
      if (!authNotice) return;
      if (!msg) {
        authNotice.textContent = '';
        authNotice.className = 'admin-auth-notice';
        return;
      }
      authNotice.textContent = msg;
      authNotice.className = `admin-auth-notice show ${type === 'error' ? 'error' : type === 'success' ? 'success' : ''}`;
    };

    const populateEditorFields = () => {
      const current = { ...defaultContent, ...publishedContent, ...loadSavedContent() };
      editorForm.querySelectorAll('[data-key]').forEach((input) => {
        const key = input.getAttribute('data-key');
        if (!key) return;
        input.value = current[key] ?? '';
      });
    };

    const DEFAULT_ADMIN = { username: 'admin', password: 'GAAadmin123' };

    const ensureDefaultAdmin = async () => {
      const users = getUsers();
      if (users.length > 0) return users;
      const salt = randomSalt();
      const hash = await hashPassword(DEFAULT_ADMIN.password, salt);
      const seeded = [{ username: DEFAULT_ADMIN.username, salt, hash, createdAt: Date.now(), seeded: true }];
      saveUsers(seeded);
      return seeded;
    };

    const closeAllModals = () => {
      overlay.classList.remove('open');
      overlay.setAttribute('aria-hidden', 'true');
      authModal.hidden = true;
      dashModal.hidden = true;
      if (imageEditorModal) imageEditorModal.hidden = true;
      document.body.classList.remove('admin-open');
    };

    const closeImageEditor = () => {
      if (imageEditorModal) imageEditorModal.hidden = true;
      if (dashModal) dashModal.hidden = false;
      if (overlay) {
        overlay.classList.add('open');
        overlay.setAttribute('aria-hidden', 'false');
      }
      document.body.classList.add('admin-open');
    };

    const openAuthModal = async () => {
      await ensureDefaultAdmin();
      dashModal.hidden = true;
      if (imageEditorModal) imageEditorModal.hidden = true;
      authModal.hidden = false;
      overlay.classList.add('open');
      overlay.setAttribute('aria-hidden', 'false');
      document.body.classList.add('admin-open');
      showNotice('Masukkan username dan password admin untuk masuk ke Dashboard.', 'info');
      setTimeout(() => document.getElementById('login-username')?.focus(), 80);
    };

    const openDashboard = (username) => {
      authModal.hidden = true;
      if (imageEditorModal) imageEditorModal.hidden = true;
      dashModal.hidden = false;
      overlay.classList.add('open');
      overlay.setAttribute('aria-hidden', 'false');
      document.body.classList.add('admin-open');
      if (activeUserEl) activeUserEl.textContent = username || 'admin';
      setStatus('', false);
      populateEditorFields();
      refreshImagePreviews();
      renderAdminGalleryLists();
    };

    const openAdminEntry = () => {
      const session = getSession();
      if (session) {
        openDashboard(session.username);
      } else {
        openAuthModal();
      }
    };

    /* ----- 3x Click Trigger on Top GAA Logo ----- */
    let logoClicks = 0;
    let logoClickTimer = null;

    brandLink.addEventListener('click', (e) => {
      logoClicks += 1;
      window.clearTimeout(logoClickTimer);

      if (logoClicks >= 3) {
        e.preventDefault();
        e.stopPropagation();
        logoClicks = 0;
        openAdminEntry();
        return;
      }

      logoClickTimer = window.setTimeout(() => {
        logoClicks = 0;
      }, 1100);
    }, true);

    /* ----- Auth Events ----- */
    authModal.querySelectorAll('[data-toggle-pass]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-toggle-pass');
        const input = targetId ? document.getElementById(targetId) : null;
        if (!input) return;
        const show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        btn.textContent = show ? 'Tutup' : 'Lihat';
      });
    });

    if (loginForm) {
      loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const users = await ensureDefaultAdmin();
        const username = (document.getElementById('login-username')?.value || '').trim();
        const password = document.getElementById('login-password')?.value || '';

        if (!username || !password) {
          showNotice('Harap isi username dan password.', 'error');
          return;
        }

        const matched = users.find((u) => u.username.toLowerCase() === username.toLowerCase());
        if (!matched) {
          showNotice('Akun tidak terdaftar. Hanya akun admin yang sudah terdaftar yang bisa masuk.', 'error');
          return;
        }

        const inputHash = await hashPassword(password, matched.salt);
        if (inputHash !== matched.hash) {
          showNotice('Password salah. Silakan coba lagi.', 'error');
          return;
        }

        loginForm.reset();
        showNotice('');
        setSession(matched.username);
        openDashboard(matched.username);
      });
    }

    /* ----- Image Manager & Editor ----- */
    const readFileAsDataURL = (file) => new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
      reader.readAsDataURL(file);
    });

    const loadImageElement = (src) => new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('Gambar tidak bisa dimuat.'));
      img.src = src;
    });

    const optimizeImageDataUrl = async (src, options = {}) => {
      const maxDim = options.maxDim || 1600;
      const mime = options.mime || 'image/jpeg';
      const quality = options.quality || 0.86;
      const img = await loadImageElement(src);
      let w = img.naturalWidth || img.width;
      let h = img.naturalHeight || img.height;
      if (!w || !h) throw new Error('Dimensi gambar tidak valid.');

      const scale = Math.min(1, maxDim / Math.max(w, h));
      const outW = Math.max(1, Math.round(w * scale));
      const outH = Math.max(1, Math.round(h * scale));

      const canvas = document.createElement('canvas');
      canvas.width = outW;
      canvas.height = outH;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas tidak tersedia.');
      if (mime === 'image/jpeg') {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, outW, outH);
      }
      ctx.drawImage(img, 0, 0, outW, outH);
      return canvas.toDataURL(mime, quality);
    };

    const pickOutputMime = (file, dataUrl) => {
      const type = (file && file.type) || '';
      const src = dataUrl || '';
      if (type === 'image/png' || src.startsWith('data:image/png')) return 'image/png';
      if (type === 'image/webp' || src.startsWith('data:image/webp')) return 'image/webp';
      return 'image/jpeg';
    };

    const cssEscape = (value) => {
      if (window.CSS && typeof window.CSS.escape === 'function') return window.CSS.escape(value);
      return String(value).replace(/[^a-zA-Z0-9_\-]/g, (m) => '\\' + m);
    };

    const getImageLabel = (key) => {
      const card = editorForm.querySelector(`[data-img-key="${cssEscape(key)}"]`);
      const label = card ? card.querySelector('.admin-image-name') : null;
      return label ? label.textContent.trim() : key;
    };

    const setImageForKey = async (key, dataUrl, statusMsg) => {
      imageMap[key] = dataUrl;
      applyImagesToPage(imageMap);
      refreshImagePreviews();
      const ok = persistImages(statusMsg || 'Gambar berhasil diperbarui dan disimpan.');
      if (!ok) {
        // Keep it applied in-memory for preview, but warn user it wasn't persisted.
      }
    };

    const handleImageUpload = async (key, file) => {
      if (!file) return;
      if (!file.type || !file.type.startsWith('image/')) {
        setStatus('File harus berupa gambar.', true);
        return;
      }
      setStatus('Memproses gambar...', false);
      try {
        const rawDataUrl = await readFileAsDataURL(file);
        const mime = pickOutputMime(file, rawDataUrl);
        // Keep PNG/WebP as PNG to preserve transparency; JPEG for others.
        const outputMime = mime === 'image/webp' ? 'image/png' : mime;
        const optimized = await optimizeImageDataUrl(rawDataUrl, {
          maxDim: 1600,
          mime: outputMime,
          quality: outputMime === 'image/jpeg' ? 0.86 : undefined
        });
        await setImageForKey(key, optimized, `Gambar "${getImageLabel(key)}" berhasil diupload dan diterapkan.`);
      } catch (err) {
        console.error(err);
        setStatus('Gagal memproses gambar. Coba file lain.', true);
      }
    };

    const handleGalleryImageUpload = async (kind, id, file) => {
      if (!file) return;
      if (!file.type || !file.type.startsWith('image/')) {
        setStatus('File harus berupa gambar.', true);
        return;
      }
      setStatus('Memproses gambar...', false);
      try {
        const rawDataUrl = await readFileAsDataURL(file);
        const mime = pickOutputMime(file, rawDataUrl);
        const outputMime = mime === 'image/webp' ? 'image/png' : mime;
        const optimized = await optimizeImageDataUrl(rawDataUrl, {
          maxDim: 1600,
          mime: outputMime,
          quality: outputMime === 'image/jpeg' ? 0.86 : undefined
        });
        updateGalleryItem(kind, id, { image: optimized });
        renderGalleries();
        renderAdminGalleryLists();
        persistGallery(`Gambar ${kind === 'facilities' ? 'fasilitas' : 'produk'} berhasil diupload dan diterapkan.`);
      } catch (err) {
        console.error(err);
        setStatus('Gagal memproses gambar. Coba file lain.', true);
      }
    };

    editorForm.addEventListener('change', (e) => {
      const galleryInput = e.target.closest('[data-gallery-upload]');
      if (galleryInput) {
        const raw = galleryInput.getAttribute('data-gallery-upload') || '';
        const [kind, ...rest] = raw.split(':');
        const id = rest.join(':');
        const file = galleryInput.files && galleryInput.files[0];
        if (!kind || !id || !file) return;
        handleGalleryImageUpload(kind, id, file).finally(() => { galleryInput.value = ''; });
        return;
      }

      const input = e.target.closest('[data-img-upload]');
      if (!input) return;
      const key = input.getAttribute('data-img-upload');
      const file = input.files && input.files[0];
      if (!key || !file) return;
      handleImageUpload(key, file).finally(() => {
        input.value = '';
      });
    });

    editorForm.addEventListener('input', (e) => {
      const el = e.target.closest('[data-gallery-field]');
      if (!el) return;
      const raw = el.getAttribute('data-gallery-field') || '';
      const [kind, field, ...rest] = raw.split(':');
      const id = rest.join(':');
      if (!kind || !field || !id) return;
      if (!['label', 'name', 'desc'].includes(field)) return;
      updateGalleryItem(kind, id, { [field]: el.value });
    });

    editorForm.addEventListener('click', (e) => {
      const galleryDelete = e.target.closest('[data-gallery-delete]');
      if (galleryDelete) {
        const kind = galleryDelete.getAttribute('data-gallery-delete');
        const id = galleryDelete.getAttribute('data-gallery-id');
        if (!kind || !id) return;
        const item = getGalleryItem(kind, id);
        const label = kind === 'facilities' ? (item?.name || 'fasilitas ini') : (item?.label || 'produk ini');
        if (!window.confirm(`Hapus "${label}" dari ${kind === 'facilities' ? 'daftar fasilitas' : 'galeri produk'}?`)) return;
        if (removeGalleryItem(kind, id)) {
          renderGalleries();
          renderAdminGalleryLists();
          persistGallery('Item berhasil dihapus.');
        }
        return;
      }

      const galleryEdit = e.target.closest('[data-gallery-edit]');
      if (galleryEdit) {
        const raw = galleryEdit.getAttribute('data-gallery-edit') || '';
        const [kind, ...rest] = raw.split(':');
        const id = rest.join(':');
        if (!kind || !id) return;
        openGalleryImageEditor(kind, id);
        return;
      }

      const resetBtnEl = e.target.closest('[data-img-reset]');
      if (resetBtnEl) {
        const key = resetBtnEl.getAttribute('data-img-reset');
        if (!key) return;
        if (!window.confirm(`Reset gambar "${getImageLabel(key)}" ke gambar asli bawaan?`)) return;
        delete imageMap[key];
        applyImagesToPage(imageMap);
        refreshImagePreviews();
        persistImages(`Gambar "${getImageLabel(key)}" dikembalikan ke default.`);
        return;
      }

      const editBtnEl = e.target.closest('[data-img-edit]');
      if (editBtnEl) {
        const key = editBtnEl.getAttribute('data-img-edit');
        if (!key) return;
        openImageEditor(key);
      }
    });

    /* ----- Image Editor ----- */
    const editorState = {
      key: '',
      target: null, // {type:'static', key} | {type:'gallery', kind, id}
      label: '',
      sourceSrc: '',
      image: null,
      natW: 0,
      natH: 0,
      zoom: 100,
      offsetX: 0,
      offsetY: 0,
      rotation: 0,
      flipH: false,
      flipV: false,
      brightness: 100,
      contrast: 100,
      saturate: 100,
      aspect: 'original',
      dragging: false,
      dragStartX: 0,
      dragStartY: 0,
      dragOriginX: 0,
      dragOriginY: 0
    };

    const getAspectRatioValue = () => {
      const mode = editorState.aspect;
      if (mode === 'original' || mode === 'free') {
        const rot = ((editorState.rotation % 360) + 360) % 360;
        const swapped = rot === 90 || rot === 270;
        const w = swapped ? (editorState.natH || 1) : (editorState.natW || 1);
        const h = swapped ? (editorState.natW || 1) : (editorState.natH || 1);
        return w / h;
      }
      if (mode === '1:1') return 1;
      if (mode === '4:3') return 4 / 3;
      if (mode === '16:9') return 16 / 9;
      if (mode === '3:4') return 3 / 4;
      if (mode === '2:1') return 2 / 1;
      return 4 / 3;
    };

    const getOutputSize = () => {
      const ratio = getAspectRatioValue() || 1;
      const maxW = 1400;
      const maxH = 1400;
      let w = maxW;
      let h = Math.round(w / ratio);
      if (h > maxH) {
        h = maxH;
        w = Math.round(h * ratio);
      }
      return { w: Math.max(1, w), h: Math.max(1, h) };
    };

    const clampEditorOffsets = () => {
      // Soft clamp to avoid losing image completely
      const { w, h } = getOutputSize();
      const limitX = w;
      const limitY = h;
      editorState.offsetX = Math.max(-limitX, Math.min(limitX, editorState.offsetX));
      editorState.offsetY = Math.max(-limitY, Math.min(limitY, editorState.offsetY));
    };

    const drawImageEditor = () => {
      if (!imageEditorCanvas) return;
      const ctx = imageEditorCanvas.getContext('2d');
      if (!ctx) return;

      const { w, h } = getOutputSize();
      if (imageEditorCanvas.width !== w || imageEditorCanvas.height !== h) {
        imageEditorCanvas.width = w;
        imageEditorCanvas.height = h;
      }

      ctx.save();
      ctx.clearRect(0, 0, w, h);

      // Fill background for JPEG exports (transparent areas become white); keep PNG transparent.
      const srcLower = String(editorState.sourceSrc || '').toLowerCase();
      const isPngLike = srcLower.startsWith('data:image/png') || srcLower.endsWith('.png')
        || srcLower.startsWith('data:image/webp') || srcLower.endsWith('.webp');
      if (!isPngLike) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, w, h);
      }

      if (!editorState.image) {
        ctx.restore();
        return;
      }

      const img = editorState.image;
      const rot = ((editorState.rotation % 360) + 360) % 360;
      const swapped = rot === 90 || rot === 270;
      const srcW = editorState.natW || img.naturalWidth || 1;
      const srcH = editorState.natH || img.naturalHeight || 1;
      const fitW = swapped ? srcH : srcW;
      const fitH = swapped ? srcW : srcH;
      const baseScale = Math.max(w / fitW, h / fitH);
      const scale = baseScale * (editorState.zoom / 100);

      ctx.translate(w / 2 + editorState.offsetX, h / 2 + editorState.offsetY);
      ctx.rotate((rot * Math.PI) / 180);
      ctx.scale(editorState.flipH ? -1 : 1, editorState.flipV ? -1 : 1);
      ctx.filter = `brightness(${editorState.brightness}%) contrast(${editorState.contrast}%) saturate(${editorState.saturate}%)`;
      ctx.drawImage(img, -srcW / 2, -srcH / 2, srcW, srcH);
      ctx.restore();
    };

    const syncEditorControls = () => {
      if (imgEditZoom) imgEditZoom.value = String(editorState.zoom);
      if (imgEditBright) imgEditBright.value = String(editorState.brightness);
      if (imgEditContrast) imgEditContrast.value = String(editorState.contrast);
      if (imgEditSat) imgEditSat.value = String(editorState.saturate);
      if (imgEditAspect) imgEditAspect.value = editorState.aspect;
      if (imgEditZoomVal) imgEditZoomVal.textContent = `${editorState.zoom}%`;
      if (imgEditBrightVal) imgEditBrightVal.textContent = `${editorState.brightness}%`;
      if (imgEditContrastVal) imgEditContrastVal.textContent = `${editorState.contrast}%`;
      if (imgEditSatVal) imgEditSatVal.textContent = `${editorState.saturate}%`;
    };

    const resetEditorAdjustments = () => {
      editorState.zoom = 100;
      editorState.offsetX = 0;
      editorState.offsetY = 0;
      editorState.rotation = 0;
      editorState.flipH = false;
      editorState.flipV = false;
      editorState.brightness = 100;
      editorState.contrast = 100;
      editorState.saturate = 100;
      editorState.aspect = 'original';
      syncEditorControls();
      drawImageEditor();
    };

    const openImageEditor = async (key) => {
      const src = getImageSource(key);
      if (!src) {
        setStatus('Sumber gambar tidak ditemukan.', true);
        return;
      }

      try {
        setStatus('Membuka editor gambar...', false);
        const img = await loadImageElement(src);
        editorState.key = key;
        editorState.target = { type: 'static', key };
        editorState.label = getImageLabel(key);
        editorState.sourceSrc = src;
        editorState.image = img;
        editorState.natW = img.naturalWidth || img.width || 1;
        editorState.natH = img.naturalHeight || img.height || 1;
        editorState.zoom = 100;
        editorState.offsetX = 0;
        editorState.offsetY = 0;
        editorState.rotation = 0;
        editorState.flipH = false;
        editorState.flipV = false;
        editorState.brightness = 100;
        editorState.contrast = 100;
        editorState.saturate = 100;
        editorState.aspect = 'original';

        if (imageEditorName) imageEditorName.textContent = editorState.label;
        if (imageEditorStatus) imageEditorStatus.textContent = '';
        syncEditorControls();
        drawImageEditor();

        if (dashModal) dashModal.hidden = true;
        if (imageEditorModal) imageEditorModal.hidden = false;
        overlay.classList.add('open');
        overlay.setAttribute('aria-hidden', 'false');
        document.body.classList.add('admin-open');
        setStatus('', false);
      } catch (err) {
        console.error(err);
        setStatus('Gagal membuka editor gambar.', true);
      }
    };

    const openGalleryImageEditor = async (kind, id) => {
      ensureGalleryData();
      const item = getGalleryItem(kind, id);
      if (!item || !item.image) {
        setStatus('Sumber gambar galeri tidak ditemukan.', true);
        return;
      }
      const labelPrefix = kind === 'facilities' ? 'Fasilitas' : 'Produk';
      const label = kind === 'facilities' ? (item.name || labelPrefix) : (item.label || labelPrefix);
      try {
        setStatus('Membuka editor gambar...', false);
        const img = await loadImageElement(item.image);
        editorState.key = '';
        editorState.target = { type: 'gallery', kind, id };
        editorState.label = label;
        editorState.sourceSrc = item.image;
        editorState.image = img;
        editorState.natW = img.naturalWidth || img.width || 1;
        editorState.natH = img.naturalHeight || img.height || 1;
        editorState.zoom = 100;
        editorState.offsetX = 0;
        editorState.offsetY = 0;
        editorState.rotation = 0;
        editorState.flipH = false;
        editorState.flipV = false;
        editorState.brightness = 100;
        editorState.contrast = 100;
        editorState.saturate = 100;
        editorState.aspect = 'original';

        if (imageEditorName) imageEditorName.textContent = editorState.label;
        if (imageEditorStatus) imageEditorStatus.textContent = '';
        syncEditorControls();
        drawImageEditor();

        if (dashModal) dashModal.hidden = true;
        if (imageEditorModal) imageEditorModal.hidden = false;
        overlay.classList.add('open');
        overlay.setAttribute('aria-hidden', 'false');
        document.body.classList.add('admin-open');
        setStatus('', false);
      } catch (err) {
        console.error(err);
        setStatus('Gagal membuka editor gambar.', true);
      }
    };

    const applyEditedImage = async () => {
      if ((!editorState.key && !editorState.target) || !editorState.image || !imageEditorCanvas) return;
      try {
        if (imageEditorStatus) {
          imageEditorStatus.style.color = '#b8f7dc';
          imageEditorStatus.textContent = 'Menerapkan gambar...';
        }
        drawImageEditor();
        // Determine output mime based on source (preserve PNG transparency)
        const src = editorState.sourceSrc || '';
        const srcLower = src.toLowerCase();
        const isPng = srcLower.startsWith('data:image/png') || srcLower.endsWith('.png');
        const isWebp = srcLower.startsWith('data:image/webp') || srcLower.endsWith('.webp');
        const outMime = (isPng || isWebp) ? 'image/png' : 'image/jpeg';
        const dataUrl = imageEditorCanvas.toDataURL(outMime, outMime === 'image/jpeg' ? 0.9 : undefined);

        if (editorState.target && editorState.target.type === 'gallery') {
          updateGalleryItem(editorState.target.kind, editorState.target.id, { image: dataUrl });
          renderGalleries();
          renderAdminGalleryLists();
          persistGallery(`Gambar "${editorState.label}" berhasil diedit dan diterapkan.`);
        } else {
          imageMap[editorState.key] = dataUrl;
          applyImagesToPage(imageMap);
          refreshImagePreviews();
          persistImages(`Gambar "${editorState.label}" berhasil diedit dan diterapkan.`);
        }
        closeImageEditor();
      } catch (err) {
        console.error(err);
        if (imageEditorStatus) {
          imageEditorStatus.style.color = '#ffb8b8';
          imageEditorStatus.textContent = 'Gagal menerapkan gambar. Coba lagi.';
        }
      }
    };

    // Editor control wiring
    const bindRange = (input, key, valueEl, suffix = '%') => {
      if (!input) return;
      input.addEventListener('input', () => {
        editorState[key] = Number(input.value);
        if (valueEl) valueEl.textContent = `${input.value}${suffix}`;
        drawImageEditor();
      });
    };
    bindRange(imgEditZoom, 'zoom', imgEditZoomVal);
    bindRange(imgEditBright, 'brightness', imgEditBrightVal);
    bindRange(imgEditContrast, 'contrast', imgEditContrastVal);
    bindRange(imgEditSat, 'saturate', imgEditSatVal);

    if (imgEditAspect) {
      imgEditAspect.addEventListener('change', () => {
        editorState.aspect = imgEditAspect.value || 'original';
        clampEditorOffsets();
        drawImageEditor();
      });
    }

    if (imgEditRotLeft) imgEditRotLeft.addEventListener('click', () => { editorState.rotation = (editorState.rotation + 270) % 360; drawImageEditor(); });
    if (imgEditRotRight) imgEditRotRight.addEventListener('click', () => { editorState.rotation = (editorState.rotation + 90) % 360; drawImageEditor(); });
    if (imgEditFlipH) imgEditFlipH.addEventListener('click', () => { editorState.flipH = !editorState.flipH; drawImageEditor(); });
    if (imgEditFlipV) imgEditFlipV.addEventListener('click', () => { editorState.flipV = !editorState.flipV; drawImageEditor(); });
    if (imgEditReset) imgEditReset.addEventListener('click', resetEditorAdjustments);
    if (imgEditCancel) imgEditCancel.addEventListener('click', closeImageEditor);
    if (imgEditApply) imgEditApply.addEventListener('click', applyEditedImage);
    if (imageEditorClose) imageEditorClose.addEventListener('click', closeImageEditor);

    // Drag to pan
    if (imageEditorCanvas) {
      imageEditorCanvas.addEventListener('pointerdown', (e) => {
        if (!editorState.image) return;
        editorState.dragging = true;
        editorState.dragStartX = e.clientX;
        editorState.dragStartY = e.clientY;
        editorState.dragOriginX = editorState.offsetX;
        editorState.dragOriginY = editorState.offsetY;
        imageEditorCanvas.classList.add('dragging');
        imageEditorCanvas.setPointerCapture(e.pointerId);
      });

      imageEditorCanvas.addEventListener('pointermove', (e) => {
        if (!editorState.dragging) return;
        const rect = imageEditorCanvas.getBoundingClientRect();
        const scaleX = imageEditorCanvas.width / Math.max(1, rect.width);
        const scaleY = imageEditorCanvas.height / Math.max(1, rect.height);
        editorState.offsetX = editorState.dragOriginX + (e.clientX - editorState.dragStartX) * scaleX;
        editorState.offsetY = editorState.dragOriginY + (e.clientY - editorState.dragStartY) * scaleY;
        clampEditorOffsets();
        drawImageEditor();
      });

      const endDrag = (e) => {
        if (!editorState.dragging) return;
        editorState.dragging = false;
        imageEditorCanvas.classList.remove('dragging');
        try { imageEditorCanvas.releasePointerCapture(e.pointerId); } catch (_) {}
      };
      imageEditorCanvas.addEventListener('pointerup', endDrag);
      imageEditorCanvas.addEventListener('pointercancel', endDrag);
      imageEditorCanvas.addEventListener('pointerleave', (e) => { if (editorState.dragging) endDrag(e); });

      // Wheel to zoom
      imageEditorCanvas.addEventListener('wheel', (e) => {
        if (!editorState.image) return;
        e.preventDefault();
        const delta = e.deltaY < 0 ? 5 : -5;
        editorState.zoom = Math.max(50, Math.min(300, editorState.zoom + delta));
        syncEditorControls();
        drawImageEditor();
      }, { passive: false });
    }

    const addProductBtn = document.getElementById('admin-add-product');
    const addFacilityBtn = document.getElementById('admin-add-facility');

    if (addProductBtn) {
      addProductBtn.addEventListener('click', () => {
        ensureGalleryData();
        const nextIndex = galleryData.products.length + 1;
        galleryData.products.push(normalizeProductItem({
          id: uid('prd'),
          image: 'images/product-1.jpg',
          label: `Produk ${nextIndex}`
        }, galleryData.products.length));
        renderAdminProductList();
        renderProductsGallery();
        setStatus('Item produk baru ditambahkan. Upload gambar & isi keterangan, lalu klik Simpan & Terapkan.', false);
      });
    }

    if (addFacilityBtn) {
      addFacilityBtn.addEventListener('click', () => {
        ensureGalleryData();
        const nextIndex = galleryData.facilities.length + 1;
        galleryData.facilities.push(normalizeFacilityItem({
          id: uid('fac'),
          image: 'images/machine-1.jpg',
          name: `Fasilitas Baru ${nextIndex}`,
          desc: 'Deskripsi fasilitas.'
        }, galleryData.facilities.length));
        renderAdminFacilityList();
        renderFacilitiesGallery();
        setStatus('Item fasilitas baru ditambahkan. Upload gambar & isi keterangan, lalu klik Simpan & Terapkan.', false);
      });
    }

    if (secTabs) {
      secTabs.addEventListener('click', (e) => {
        const btn = e.target.closest('.admin-sec-tab');
        if (!btn) return;
        const sec = btn.getAttribute('data-sec');
        if (!sec) return;

        secTabs.querySelectorAll('.admin-sec-tab').forEach((t) => {
          t.classList.toggle('active', t === btn);
        });
        editorForm.querySelectorAll('.admin-sec-panel').forEach((panel) => {
          panel.classList.toggle('active', panel.getAttribute('data-sec-panel') === sec);
        });
      });
    }

    if (saveBtn) {
      saveBtn.addEventListener('click', () => {
        const updated = collectContentFromForm();
        ensureGalleryData();
        // Sync any gallery field edits that may not have fired input (defensive)
        document.querySelectorAll('[data-gallery-field]').forEach((el) => {
          const raw = el.getAttribute('data-gallery-field') || '';
          const [kind, field, ...rest] = raw.split(':');
          const id = rest.join(':');
          if (!kind || !field || !id) return;
          if (!['label', 'name', 'desc'].includes(field)) return;
          updateGalleryItem(kind, id, { [field]: el.value });
        });
        galleryData = normalizeGallery(galleryData);
        try {
          saveContentMap(updated);
          saveImagesMap(imageMap);
          saveGallery(galleryData);
        } catch (err) {
          console.error('Gagal menyimpan:', err);
          setStatus('Gagal menyimpan. Penyimpanan browser mungkin penuh (terutama jika gambar besar). Coba kecilkan gambar lalu simpan lagi.', true);
          return;
        }
        applyContentToPage(updated);
        applyImagesToPage(imageMap);
        renderGalleries();
        refreshImagePreviews();
        renderAdminGalleryLists();
        setStatus('Perubahan teks, gambar, dan galeri berhasil disimpan dan diterapkan ke halaman!', false);
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (!window.confirm('Kembalikan seluruh teks dan gambar halaman ke pengaturan asli bawaan?')) return;
        localStorage.removeItem(CONTENT_KEY);
        localStorage.removeItem(IMAGES_KEY);
        localStorage.removeItem(GALLERY_KEY);
        imageMap = { ...publishedImages };
        galleryData = publishedGallery
          ? normalizeGallery(publishedGallery)
          : normalizeGallery({
            products: defaultGallery.products.map((d, i) => ({ id: d.id || uid('prd'), image: d.image, label: d.label })),
            facilities: defaultGallery.facilities.map((d, i) => ({ id: d.id || uid('fac'), image: d.image, name: d.name, desc: d.desc }))
          });
        applyContentToPage(publishedContent);
        applyImagesToPage(imageMap);
        renderGalleries();
        populateEditorFields();
        refreshImagePreviews();
        renderAdminGalleryLists();
        setStatus('Perubahan lokal direset. Halaman kembali ke versi published (atau bawaan).', false);
      });
    }

    if (exportBtn) {
      exportBtn.addEventListener('click', () => {
        // sync gallery fields from DOM before export
        document.querySelectorAll('[data-gallery-field]').forEach((el) => {
          const raw = el.getAttribute('data-gallery-field') || '';
          const [kind, field, ...rest] = raw.split(':');
          const id = rest.join(':');
          if (!kind || !field || !id) return;
          if (!['label', 'name', 'desc'].includes(field)) return;
          updateGalleryItem(kind, id, { [field]: el.value });
        });
        const payload = {
          __format: 'gaa-admin-backup-v3',
          exportedAt: new Date().toISOString(),
          content: { ...defaultContent, ...publishedContent, ...loadSavedContent(), ...collectContentFromForm() },
          images: { ...imageMap },
          gallery: normalizeGallery(galleryData)
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'gaa-website-backup.json';
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        setStatus('File backup JSON (teks + gambar) berhasil diunduh.', false);
      });
    }

    if (importBtn && importFile) {
      importBtn.addEventListener('click', () => importFile.click());
      importFile.addEventListener('change', () => {
        const file = importFile.files && importFile.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result || '{}'));
            if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
              throw new Error('Format JSON tidak valid');
            }

            let contentData = null;
            let imagesData = null;
            let galleryDataImport = null;

            if (parsed.__format === 'gaa-admin-backup-v3' || parsed.__format === 'gaa-admin-backup-v2' || parsed.content || parsed.images || parsed.gallery) {
              contentData = (parsed.content && typeof parsed.content === 'object' && !Array.isArray(parsed.content)) ? parsed.content : {};
              imagesData = (parsed.images && typeof parsed.images === 'object' && !Array.isArray(parsed.images)) ? parsed.images : {};
              galleryDataImport = (parsed.gallery && typeof parsed.gallery === 'object' && !Array.isArray(parsed.gallery)) ? parsed.gallery : null;
            } else {
              // Legacy format: flat content map
              contentData = parsed;
              imagesData = { ...imageMap };
              galleryDataImport = null;
            }

            saveContentMap(contentData);
            imageMap = { ...imagesData };
            saveImagesMap(imageMap);
            if (galleryDataImport) {
              galleryData = normalizeGallery(galleryDataImport);
              saveGallery(galleryData);
            } else {
              // Legacy backup (no gallery): migrate from imported content/image keys
              const migratedProducts = defaultGallery.products.map((d, i) => {
                const oldImgKey = d._imgKey || `img.product${i + 1}`;
                const oldTagKey = d._tagKey || `products.tag${i + 1}`;
                return {
                  id: d.id || uid('prd'),
                  image: (imageMap && imageMap[oldImgKey]) || d.image || `images/product-${i + 1}.jpg`,
                  label: (contentData && typeof contentData[oldTagKey] === 'string') ? contentData[oldTagKey] : (d.label || `Produk ${i + 1}`)
                };
              });
              const migratedFacilities = defaultGallery.facilities.map((d, i) => {
                const oldImgKey = d._imgKey || `img.machine${i + 1}`;
                const oldNameKey = d._nameKey || `facilities.item${i + 1}Name`;
                const oldDescKey = d._descKey || `facilities.item${i + 1}Desc`;
                return {
                  id: d.id || uid('fac'),
                  image: (imageMap && imageMap[oldImgKey]) || d.image || `images/machine-${i + 1}.jpg`,
                  name: (contentData && typeof contentData[oldNameKey] === 'string') ? contentData[oldNameKey] : (d.name || `Fasilitas ${i + 1}`),
                  desc: (contentData && typeof contentData[oldDescKey] === 'string') ? contentData[oldDescKey] : (d.desc || '')
                };
              });
              galleryData = normalizeGallery({ products: migratedProducts, facilities: migratedFacilities });
              saveGallery(galleryData);
            }
            applyContentToPage(contentData);
            applyImagesToPage(imageMap);
            renderGalleries();
            populateEditorFields();
            refreshImagePreviews();
            renderAdminGalleryLists();
            setStatus('Backup berhasil di-import dan diterapkan (teks, gambar, galeri).', false);
          } catch (err) {
            console.error('Import gagal:', err);
            setStatus('Gagal membaca file JSON. Pastikan format backup valid.', true);
          }
          importFile.value = '';
        };
        reader.readAsText(file);
      });
    }

    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        clearSession();
        openAuthModal();
        showNotice('Anda telah keluar dari Dashboard Admin.', 'info');
      });
    }

    [authCloseBtn, dashCloseBtn, previewCloseBtn].forEach((el) => {
      if (el) el.addEventListener('click', closeAllModals);
    });

    if (backdrop) {
      backdrop.addEventListener('click', () => {
        if (imageEditorModal && !imageEditorModal.hidden) {
          closeImageEditor();
          return;
        }
        closeAllModals();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && overlay.classList.contains('open')) {
        if (imageEditorModal && !imageEditorModal.hidden) {
          closeImageEditor();
          return;
        }
        closeAllModals();
      }
    });
  };

  initAdminDashboard();
})();
