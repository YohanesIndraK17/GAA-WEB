  <!-- AI Chatbot Widget -->
  <div class="chatbot" id="gaa-chatbot" data-open="false">
    <button
      type="button"
      class="chatbot-fab"
      id="chatbot-toggle"
      aria-label="Open GAA AI Assistant"
      aria-expanded="false"
      aria-controls="chatbot-window"
    >
      <span class="chatbot-fab-ring" aria-hidden="true"></span>
      <span class="chatbot-fab-icon" aria-hidden="true">
        <svg class="chatbot-icon-spark" width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M12 3l1.9 4.7L18.6 9.6l-4.7 1.9L12 16.2l-1.9-4.7-4.7-1.9 4.7-1.9L12 3Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
          <path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
        </svg>
        <svg class="chatbot-icon-close" width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>
        </svg>
      </span>
      <span class="chatbot-fab-label">Tanya GAA</span>
    </button>

    <section
      class="chatbot-window"
      id="chatbot-window"
      role="dialog"
      aria-label="GAA AI Assistant"
      aria-hidden="true"
    >
      <header class="chatbot-head">
        <div class="chatbot-identity">
          <div class="chatbot-avatar" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M12 3l1.9 4.7L18.6 9.6l-4.7 1.9L12 16.2l-1.9-4.7-4.7-1.9 4.7-1.9L12 3Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
            </svg>
          </div>
          <div class="chatbot-identity-text">
            <h3 class="chatbot-title">GAA AI Assistant</h3>
            <p class="chatbot-status">
              <span class="chatbot-status-dot" aria-hidden="true"></span>
              <span class="chatbot-status-text" id="chatbot-mode-label">AI Terintegrasi &bull; Siap Membantu</span>
            </p>
          </div>
        </div>
        <div class="chatbot-head-actions">
          <button type="button" class="chatbot-icon-btn" id="chatbot-clear" aria-label="Reset percakapan" title="Mulai ulang chat">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M3 12a9 9 0 1 0 3-6.7L3 8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M3 3v5h5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
          <button type="button" class="chatbot-icon-btn" id="chatbot-close" aria-label="Tutup chat" title="Tutup">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>
            </svg>
          </button>
        </div>
      </header>

      <div class="chatbot-messages" id="chatbot-messages" aria-live="polite"></div>

      <div class="chatbot-chips" id="chatbot-chips" aria-label="Pertanyaan cepat">
        <button type="button" class="chatbot-chip" data-prompt="Apa saja layanan dan produk PT. Gilang Arthajaya Abadi?">Produk &amp; Layanan</button>
        <button type="button" class="chatbot-chip" data-prompt="Mesin dan fasilitas produksi apa saja yang dimiliki GAA?">Mesin TRUMPF</button>
        <button type="button" class="chatbot-chip" data-prompt="Di mana alamat pabrik Cikarang dan Cibitung?">Lokasi Pabrik</button>
        <button type="button" class="chatbot-chip" data-prompt="Bagaimana cara meminta penawaran harga (RFQ)?">Minta Penawaran</button>
      </div>

      <form class="chatbot-form" id="chatbot-form" autocomplete="off">
        <label class="sr-only" for="chatbot-input">Tulis pesan untuk GAA AI Assistant</label>
        <div class="chatbot-input-box">
          <textarea
            id="chatbot-input"
            class="chatbot-input"
            rows="1"
            placeholder="Ketik pertanyaan Anda..."
            maxlength="1000"
          ></textarea>
          <button type="submit" class="chatbot-send" id="chatbot-send" aria-label="Kirim pesan">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
        </div>
      </form>
    </section>
  </div>
