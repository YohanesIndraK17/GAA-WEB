  <!-- Admin (6x logo click) -->
  <div class="admin-overlay" id="admin-overlay" aria-hidden="true">
    <div class="admin-backdrop" id="admin-backdrop"></div>

    <section class="admin-modal admin-auth-modal" id="admin-auth-modal" role="dialog" aria-modal="true" aria-labelledby="admin-auth-title" hidden>
      <header class="admin-modal-head">
        <div class="admin-modal-brand">
          <div class="admin-shield" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 3 19.5 6v5c0 4.5-3 7.5-7.5 9-4.5-1.5-7.5-4.5-7.5-9V6L12 3Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="m9 12 2 2 4-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </div>
          <div>
            <h2 class="admin-modal-title" id="admin-auth-title">Admin Panel GAA</h2>
            <p class="admin-modal-sub">Login untuk mengelola konten website</p>
          </div>
        </div>
        <button type="button" class="admin-close-btn" id="admin-auth-close" aria-label="Tutup">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>
        </button>
      </header>
      <p class="admin-auth-notice" id="admin-auth-notice" role="status" aria-live="polite"></p>
      <form class="admin-auth-form" id="admin-login-form" novalidate>
        <label class="admin-field">
          <span class="admin-label">Username</span>
          <input class="admin-input" type="text" id="admin-username" name="username" autocomplete="username" placeholder="Masukkan username" required />
        </label>
        <label class="admin-field">
          <span class="admin-label">Password</span>
          <input class="admin-input" type="password" id="admin-password" name="password" autocomplete="current-password" placeholder="Masukkan password" required />
        </label>
        <button type="submit" class="btn btn-primary admin-submit-btn">Masuk ke Dashboard</button>
      </form>
    </section>

    <section class="admin-modal admin-dash-modal" id="admin-dash-modal" role="dialog" aria-modal="true" aria-labelledby="admin-dash-title" hidden>
      <header class="admin-modal-head admin-dash-head">
        <div class="admin-modal-brand">
          <div class="admin-shield" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M4 20h4l10.5-10.5a2.1 2.1 0 0 0-3-3L5 17v3Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="m13.5 8.5 3 3" stroke="currentColor" stroke-width="1.7"/></svg>
          </div>
          <div>
            <h2 class="admin-modal-title" id="admin-dash-title">Dashboard Admin GAA</h2>
            <p class="admin-modal-sub">Login sebagai <strong id="admin-active-user">-</strong> &bull; Perubahan disimpan di browser ini</p>
          </div>
        </div>
        <div class="admin-head-actions">
          <button type="button" class="admin-btn-ghost" id="admin-export-btn" title="Download backup JSON">Export</button>
          <button type="button" class="admin-btn-ghost" id="admin-import-btn" title="Import JSON">Import</button>
          <input type="file" id="admin-import-file" accept="application/json" hidden />
          <button type="button" class="admin-btn-ghost admin-btn-danger" id="admin-reset-btn" title="Kembalikan konten awal">Reset</button>
          <button type="button" class="admin-btn-ghost" id="admin-logout-btn">Keluar</button>
          <button type="button" class="admin-close-btn" id="admin-dash-close" aria-label="Tutup dashboard">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>
          </button>
        </div>
      </header>

      <div class="admin-dash-body">
        <p class="admin-help-text">Edit teks/gambar lalu klik <strong>Simpan &amp; Terapkan</strong>. Catatan: karena website ini statis di Vercel, perubahan tersimpan di browser perangkat ini (localStorage). Untuk mengubah konten permanen di semua perangkat, gunakan Export lalu kirimkan ke developer.</p>
        <div class="admin-sec-tabs" id="admin-sec-tabs">
          <button type="button" class="admin-sec-tab active" data-sec="text">Teks Konten</button>
          <button type="button" class="admin-sec-tab" data-sec="images">Gambar</button>
        </div>

        <form class="admin-editor-form" id="admin-editor-form">
          <div class="admin-sec-panel active" data-sec-panel="text">
            <div id="admin-text-fields" class="admin-fields-stack"></div>
          </div>
          <div class="admin-sec-panel" data-sec-panel="images">
            <div id="admin-image-fields" class="admin-fields-stack"></div>
          </div>
          <div class="admin-form-actions">
            <p class="admin-save-status" id="admin-save-status" role="status" aria-live="polite"></p>
            <button type="submit" class="btn btn-primary">Simpan &amp; Terapkan</button>
          </div>
        </form>
      </div>
    </section>
  </div>
