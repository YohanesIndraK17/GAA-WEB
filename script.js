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

    const tabLogin = document.getElementById('tab-login');
    const tabRegister = document.getElementById('tab-register');
    const loginForm = document.getElementById('admin-login-form');
    const registerForm = document.getElementById('admin-register-form');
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

    if (!brandLink || !overlay || !authModal || !dashModal || !editorForm) return;

    const USERS_KEY = 'gaa_admin_users_v1';
    const SESSION_KEY = 'gaa_admin_session_v1';
    const CONTENT_KEY = 'gaa_site_content_v1';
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
    };

    const loadSavedContent = () => {
      try {
        const raw = localStorage.getItem(CONTENT_KEY);
        if (!raw) return {};
        const parsed = JSON.parse(raw);
        return parsed && typeof parsed === 'object' ? parsed : {};
      } catch (_) {
        return {};
      }
    };

    const saveContentMap = (data) => {
      localStorage.setItem(CONTENT_KEY, JSON.stringify(data));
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

    captureDefaults();
    applyContentToPage(loadSavedContent());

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

    const switchAuthTab = (tabName) => {
      const isLogin = tabName === 'login';
      if (tabLogin && tabRegister) {
        tabLogin.classList.toggle('active', isLogin);
        tabLogin.setAttribute('aria-selected', isLogin ? 'true' : 'false');
        tabRegister.classList.toggle('active', !isLogin);
        tabRegister.setAttribute('aria-selected', !isLogin ? 'true' : 'false');
      }
      if (loginForm) loginForm.hidden = !isLogin;
      if (registerForm) registerForm.hidden = isLogin;
    };

    const populateEditorFields = () => {
      const current = { ...defaultContent, ...loadSavedContent() };
      editorForm.querySelectorAll('[data-key]').forEach((input) => {
        const key = input.getAttribute('data-key');
        if (!key) return;
        input.value = current[key] ?? '';
      });
    };

    const closeAllModals = () => {
      overlay.classList.remove('open');
      overlay.setAttribute('aria-hidden', 'true');
      authModal.hidden = true;
      dashModal.hidden = true;
      document.body.classList.remove('admin-open');
    };

    const openAuthModal = () => {
      const users = getUsers();
      dashModal.hidden = true;
      authModal.hidden = false;
      overlay.classList.add('open');
      overlay.setAttribute('aria-hidden', 'false');
      document.body.classList.add('admin-open');

      if (users.length === 0) {
        switchAuthTab('register');
        showNotice('Belum ada akun admin terdaftar. Silakan buat username dan password terlebih dahulu.', 'info');
        setTimeout(() => document.getElementById('reg-username')?.focus(), 80);
      } else {
        switchAuthTab('login');
        showNotice('Masukkan username dan password untuk masuk ke Dashboard Admin.', 'info');
        setTimeout(() => document.getElementById('login-username')?.focus(), 80);
      }
    };

    const openDashboard = (username) => {
      authModal.hidden = true;
      dashModal.hidden = false;
      overlay.classList.add('open');
      overlay.setAttribute('aria-hidden', 'false');
      document.body.classList.add('admin-open');
      if (activeUserEl) activeUserEl.textContent = username || 'admin';
      if (saveStatus) saveStatus.textContent = '';
      populateEditorFields();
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
    if (tabLogin) {
      tabLogin.addEventListener('click', () => {
        switchAuthTab('login');
        if (getUsers().length === 0) {
          showNotice('Belum ada akun admin. Silakan daftar di tab Daftar Akun terlebih dahulu.', 'info');
        } else {
          showNotice('');
        }
      });
    }

    if (tabRegister) {
      tabRegister.addEventListener('click', () => {
        switchAuthTab('register');
        showNotice('Buat username & password baru untuk mengakses Dashboard Admin.', 'info');
      });
    }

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

    if (registerForm) {
      registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const username = (document.getElementById('reg-username')?.value || '').trim();
        const password = document.getElementById('reg-password')?.value || '';
        const confirm = document.getElementById('reg-confirm')?.value || '';

        if (!/^[a-zA-Z0-9._-]{3,32}$/.test(username)) {
          showNotice('Username minimal 3 karakter (hanya huruf, angka, titik, garis bawah, atau tanda hubung).', 'error');
          document.getElementById('reg-username')?.focus();
          return;
        }
        if (password.length < 6) {
          showNotice('Password minimal 6 karakter.', 'error');
          document.getElementById('reg-password')?.focus();
          return;
        }
        if (password !== confirm) {
          showNotice('Konfirmasi password tidak cocok.', 'error');
          document.getElementById('reg-confirm')?.focus();
          return;
        }

        const users = getUsers();
        if (users.some((u) => u.username.toLowerCase() === username.toLowerCase())) {
          showNotice('Username sudah terdaftar. Silakan gunakan username lain atau langsung Masuk.', 'error');
          return;
        }

        const salt = randomSalt();
        const hash = await hashPassword(password, salt);
        users.push({ username, salt, hash, createdAt: Date.now() });
        saveUsers(users);

        registerForm.reset();
        switchAuthTab('login');
        const loginUserInput = document.getElementById('login-username');
        const loginPassInput = document.getElementById('login-password');
        if (loginUserInput) loginUserInput.value = username;
        showNotice('Pendaftaran berhasil! Silakan masukkan password Anda untuk masuk ke Dashboard.', 'success');
        loginPassInput?.focus();
      });
    }

    if (loginForm) {
      loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const users = getUsers();
        if (users.length === 0) {
          switchAuthTab('register');
          showNotice('Belum ada akun terdaftar. Anda harus mendaftar username & password terlebih dahulu.', 'error');
          return;
        }

        const username = (document.getElementById('login-username')?.value || '').trim();
        const password = document.getElementById('login-password')?.value || '';

        if (!username || !password) {
          showNotice('Harap isi username dan password.', 'error');
          return;
        }

        const matched = users.find((u) => u.username.toLowerCase() === username.toLowerCase());
        if (!matched) {
          showNotice('Username tidak ditemukan. Periksa kembali atau daftar akun baru.', 'error');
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

    /* ----- Dashboard Events ----- */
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
        const updated = {};
        editorForm.querySelectorAll('[data-key]').forEach((input) => {
          const key = input.getAttribute('data-key');
          if (!key) return;
          updated[key] = input.value;
        });
        saveContentMap(updated);
        applyContentToPage(updated);
        if (saveStatus) {
          saveStatus.textContent = 'Perubahan berhasil disimpan & diterapkan ke halaman!';
        }
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (!window.confirm('Kembalikan seluruh teks halaman ke konten asli bawaan?')) return;
        localStorage.removeItem(CONTENT_KEY);
        applyContentToPage(defaultContent);
        populateEditorFields();
        if (saveStatus) {
          saveStatus.textContent = 'Semua konten telah dikembalikan ke pengaturan awal.';
        }
      });
    }

    if (exportBtn) {
      exportBtn.addEventListener('click', () => {
        const data = { ...defaultContent, ...loadSavedContent() };
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'gaa-website-content.json';
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        if (saveStatus) saveStatus.textContent = 'File backup JSON berhasil diunduh.';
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
            saveContentMap(parsed);
            applyContentToPage(parsed);
            populateEditorFields();
            if (saveStatus) saveStatus.textContent = 'Konten berhasil di-import dan diterapkan!';
          } catch (_) {
            if (saveStatus) saveStatus.textContent = 'Gagal membaca file JSON. Pastikan format valid.';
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

    [authCloseBtn, dashCloseBtn, previewCloseBtn, backdrop].forEach((el) => {
      if (el) el.addEventListener('click', closeAllModals);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && overlay.classList.contains('open')) {
        closeAllModals();
      }
    });
  };

  initAdminDashboard();
})();
