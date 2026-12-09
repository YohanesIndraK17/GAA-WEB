  <!-- Admin Auth & Content Editor Dashboard -->
  <div class="admin-overlay" id="admin-overlay" aria-hidden="true">
    <div class="admin-backdrop" id="admin-backdrop"></div>

    <!-- Auth Dialog -->
    <section
      class="admin-modal admin-auth-modal"
      id="admin-auth-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-auth-title"
      hidden
    >
      <header class="admin-modal-head">
        <div class="admin-modal-brand">
          <div class="admin-shield" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M12 3 19.5 6v5c0 4.5-3 7.5-7.5 9-4.5-1.5-7.5-4.5-7.5-9V6L12 3Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
              <path d="M12 10v4m0-7h.01" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
            </svg>
          </div>
          <div>
            <h2 class="admin-modal-title" id="admin-auth-title">Admin Panel GAA</h2>
            <p class="admin-modal-sub">Akses khusus untuk mengelola konten halaman website</p>
          </div>
        </div>
        <button type="button" class="admin-close-btn" id="admin-auth-close" aria-label="Tutup panel admin">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>
          </svg>
        </button>
      </header>

      <div class="admin-auth-tabs" role="tablist" aria-label="Autentikasi Admin">
        <button type="button" class="admin-auth-tab active" id="tab-login" role="tab" aria-selected="true" data-auth-tab="login">Masuk</button>
        <button type="button" class="admin-auth-tab" id="tab-register" role="tab" aria-selected="false" data-auth-tab="register">Daftar Akun</button>
      </div>

      <p class="admin-auth-notice" id="admin-auth-notice" role="status" aria-live="polite"></p>

      <!-- Login Form -->
      <form class="admin-auth-form" id="admin-login-form" novalidate>
        <label class="admin-field">
          <span class="admin-label">Username</span>
          <input class="admin-input" type="text" name="username" id="login-username" placeholder="Masukkan username" autocomplete="username" required />
        </label>
        <label class="admin-field">
          <span class="admin-label">Password</span>
          <div class="admin-pass-wrap">
            <input class="admin-input" type="password" name="password" id="login-password" placeholder="Masukkan password" autocomplete="current-password" required />
            <button type="button" class="admin-pass-toggle" data-toggle-pass="login-password" aria-label="Tampilkan password">Lihat</button>
          </div>
        </label>
        <button type="submit" class="btn btn-primary admin-submit-btn">Masuk ke Dashboard</button>
      </form>

      <!-- Register Form -->
      <form class="admin-auth-form" id="admin-register-form" novalidate hidden>
        <label class="admin-field">
          <span class="admin-label">Username Baru</span>
          <input class="admin-input" type="text" name="username" id="reg-username" placeholder="Minimal 3 karakter (huruf/angka)" autocomplete="username" required />
        </label>
        <label class="admin-field">
          <span class="admin-label">Password Baru</span>
          <div class="admin-pass-wrap">
            <input class="admin-input" type="password" name="password" id="reg-password" placeholder="Minimal 6 karakter" autocomplete="new-password" required />
            <button type="button" class="admin-pass-toggle" data-toggle-pass="reg-password" aria-label="Tampilkan password">Lihat</button>
          </div>
        </label>
        <label class="admin-field">
          <span class="admin-label">Konfirmasi Password</span>
          <div class="admin-pass-wrap">
            <input class="admin-input" type="password" name="confirmPassword" id="reg-confirm" placeholder="Ulangi password" autocomplete="new-password" required />
            <button type="button" class="admin-pass-toggle" data-toggle-pass="reg-confirm" aria-label="Tampilkan password">Lihat</button>
          </div>
        </label>
        <button type="submit" class="btn btn-primary admin-submit-btn">Daftar &amp; Buat Akun</button>
      </form>
    </section>

    <!-- Dashboard Editor Dialog -->
    <section
      class="admin-modal admin-dash-modal"
      id="admin-dash-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-dash-title"
      hidden
    >
      <header class="admin-modal-head admin-dash-head">
        <div class="admin-modal-brand">
          <div class="admin-shield" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M4 20h4l10.5-10.5a2.1 2.1 0 0 0-3-3L5 17v3Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
              <path d="m13.5 8.5 3 3" stroke="currentColor" stroke-width="1.7"/>
            </svg>
          </div>
          <div>
            <h2 class="admin-modal-title" id="admin-dash-title">Dashboard Admin GAA</h2>
            <p class="admin-modal-sub">Login sebagai <strong id="admin-active-user">admin</strong> &bull; Edit konten website secara langsung</p>
          </div>
        </div>
        <div class="admin-head-actions">
          <button type="button" class="admin-btn-ghost" id="admin-export-btn" title="Download backup JSON">Export</button>
          <button type="button" class="admin-btn-ghost" id="admin-import-btn" title="Import dari file JSON">Import</button>
          <input type="file" id="admin-import-file" accept="application/json" hidden />
          <button type="button" class="admin-btn-ghost admin-btn-danger" id="admin-reset-btn" title="Kembalikan semua teks asli">Reset Awal</button>
          <button type="button" class="admin-btn-ghost" id="admin-logout-btn">Keluar</button>
          <button type="button" class="admin-close-btn" id="admin-dash-close" aria-label="Tutup dashboard">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>
            </svg>
          </button>
        </div>
      </header>

      <div class="admin-dash-body">
        <nav class="admin-sec-tabs" id="admin-sec-tabs" aria-label="Bagian Konten">
          <button type="button" class="admin-sec-tab active" data-sec="hero">Hero</button>
          <button type="button" class="admin-sec-tab" data-sec="images">Gambar</button>
          <button type="button" class="admin-sec-tab" data-sec="about">About &amp; Ribbon</button>
          <button type="button" class="admin-sec-tab" data-sec="facilities">Facilities</button>
          <button type="button" class="admin-sec-tab" data-sec="products">Products</button>
          <button type="button" class="admin-sec-tab" data-sec="sustain">Sustainability</button>
          <button type="button" class="admin-sec-tab" data-sec="clients">Clients</button>
          <button type="button" class="admin-sec-tab" data-sec="contact">Contact &amp; Footer</button>
        </nav>

        <form class="admin-editor-form" id="admin-editor-form">
          <!-- HERO -->
          <div class="admin-sec-panel active" data-sec-panel="hero">
            <h3 class="admin-sec-heading">Bagian Hero (Atas)</h3>
            <div class="admin-grid-2">
              <label class="admin-field">
                <span class="admin-label">Eyebrow Text</span>
                <input class="admin-input" type="text" data-key="hero.eyebrow" />
              </label>
              <label class="admin-field">
                <span class="admin-label">Judul Baris 1</span>
                <input class="admin-input" type="text" data-key="hero.titleTop" />
              </label>
              <label class="admin-field">
                <span class="admin-label">Judul Baris 2 (Awal)</span>
                <input class="admin-input" type="text" data-key="hero.titleMainPrefix" />
              </label>
              <label class="admin-field">
                <span class="admin-label">Judul Highlight (Gradien)</span>
                <input class="admin-input" type="text" data-key="hero.titleHighlight" />
              </label>
            </div>
            <label class="admin-field">
              <span class="admin-label">Deskripsi Hero</span>
              <textarea class="admin-input admin-textarea" rows="3" data-key="hero.lead"></textarea>
            </label>
            <div class="admin-grid-2">
              <label class="admin-field">
                <span class="admin-label">Tombol Utama</span>
                <input class="admin-input" type="text" data-key="hero.ctaPrimary" />
              </label>
              <label class="admin-field">
                <span class="admin-label">Tombol Kedua</span>
                <input class="admin-input" type="text" data-key="hero.ctaSecondary" />
              </label>
            </div>
            <div class="admin-grid-3">
              <label class="admin-field">
                <span class="admin-label">Stat 1 Nilai</span>
                <input class="admin-input" type="text" data-key="hero.stat1Value" />
              </label>
              <label class="admin-field">
                <span class="admin-label">Stat 2 Nilai</span>
                <input class="admin-input" type="text" data-key="hero.stat2Value" />
              </label>
              <label class="admin-field">
                <span class="admin-label">Stat 3 Nilai</span>
                <input class="admin-input" type="text" data-key="hero.stat3Value" />
              </label>
              <label class="admin-field">
                <span class="admin-label">Stat 1 Label</span>
                <input class="admin-input" type="text" data-key="hero.stat1Label" />
              </label>
              <label class="admin-field">
                <span class="admin-label">Stat 2 Label</span>
                <input class="admin-input" type="text" data-key="hero.stat2Label" />
              </label>
              <label class="admin-field">
                <span class="admin-label">Stat 3 Label</span>
                <input class="admin-input" type="text" data-key="hero.stat3Label" />
              </label>
            </div>
            <div class="admin-grid-2">
              <label class="admin-field">
                <span class="admin-label">Kartu Melayang 1 Judul</span>
                <input class="admin-input" type="text" data-key="hero.float1Title" />
              </label>
              <label class="admin-field">
                <span class="admin-label">Kartu Melayang 1 Subjudul</span>
                <input class="admin-input" type="text" data-key="hero.float1Sub" />
              </label>
              <label class="admin-field">
                <span class="admin-label">Kartu Melayang 2 Judul</span>
                <input class="admin-input" type="text" data-key="hero.float2Title" />
              </label>
              <label class="admin-field">
                <span class="admin-label">Kartu Melayang 2 Subjudul</span>
                <input class="admin-input" type="text" data-key="hero.float2Sub" />
              </label>
            </div>
          </div>

          <!-- IMAGES -->
          <div class="admin-sec-panel" data-sec-panel="images">
            <h3 class="admin-sec-heading">Kelola Gambar Website</h3>
            <p class="admin-help-text">Upload gambar baru, ganti, atau edit (zoom, rotasi, balik, dan filter) lalu klik <strong>Simpan &amp; Terapkan</strong>. Perubahan gambar disimpan di browser ini (localStorage). Gunakan gambar yang dioptimasi agar penyimpanan browser tidak penuh.</p>
            <div class="admin-image-groups">
              <div class="admin-image-group">
                <h4 class="admin-image-group-title">Identitas</h4>
                <div class="admin-image-grid">
                  <div class="admin-image-card" data-img-key="img.logo" data-img-default="images/logo.png">
                    <div class="admin-image-preview-wrap">
                      <img class="admin-image-preview" data-img-preview="img.logo" src="images/logo.png" alt="Preview Logo Header (Navbar)" loading="lazy" />
                    </div>
                    <div class="admin-image-meta">
                      <p class="admin-image-name">Logo Header (Navbar)</p>
                      <p class="admin-image-path" data-img-path="img.logo">images/logo.png</p>
                    </div>
                    <div class="admin-image-actions">
                      <label class="admin-btn-ghost admin-btn-small admin-upload-label">
                        <span>Upload/Ganti</span>
                        <input type="file" accept="image/*" class="admin-image-input" data-img-upload="img.logo" hidden />
                      </label>
                      <button type="button" class="admin-btn-ghost admin-btn-small" data-img-edit="img.logo">Edit</button>
                      <button type="button" class="admin-btn-ghost admin-btn-small admin-btn-danger" data-img-reset="img.logo">Reset</button>
                    </div>
                  </div>
                </div>
              </div>
              <div class="admin-image-group">
                <h4 class="admin-image-group-title">Hero &amp; About</h4>
                <div class="admin-image-grid">
                  <div class="admin-image-card" data-img-key="img.hero" data-img-default="images/company.jpg">
                    <div class="admin-image-preview-wrap">
                      <img class="admin-image-preview" data-img-preview="img.hero" src="images/company.jpg" alt="Preview Gambar Hero Utama" loading="lazy" />
                    </div>
                    <div class="admin-image-meta">
                      <p class="admin-image-name">Gambar Hero Utama</p>
                      <p class="admin-image-path" data-img-path="img.hero">images/company.jpg</p>
                    </div>
                    <div class="admin-image-actions">
                      <label class="admin-btn-ghost admin-btn-small admin-upload-label">
                        <span>Upload/Ganti</span>
                        <input type="file" accept="image/*" class="admin-image-input" data-img-upload="img.hero" hidden />
                      </label>
                      <button type="button" class="admin-btn-ghost admin-btn-small" data-img-edit="img.hero">Edit</button>
                      <button type="button" class="admin-btn-ghost admin-btn-small admin-btn-danger" data-img-reset="img.hero">Reset</button>
                    </div>
                  </div>
                  <div class="admin-image-card" data-img-key="img.about" data-img-default="images/company.jpg">
                    <div class="admin-image-preview-wrap">
                      <img class="admin-image-preview" data-img-preview="img.about" src="images/company.jpg" alt="Preview Gambar About" loading="lazy" />
                    </div>
                    <div class="admin-image-meta">
                      <p class="admin-image-name">Gambar About</p>
                      <p class="admin-image-path" data-img-path="img.about">images/company.jpg</p>
                    </div>
                    <div class="admin-image-actions">
                      <label class="admin-btn-ghost admin-btn-small admin-upload-label">
                        <span>Upload/Ganti</span>
                        <input type="file" accept="image/*" class="admin-image-input" data-img-upload="img.about" hidden />
                      </label>
                      <button type="button" class="admin-btn-ghost admin-btn-small" data-img-edit="img.about">Edit</button>
                      <button type="button" class="admin-btn-ghost admin-btn-small admin-btn-danger" data-img-reset="img.about">Reset</button>
                    </div>
                  </div>
                </div>
              </div>
              <div class="admin-image-group">
                <h4 class="admin-image-group-title">Equipments &amp; Facilities</h4>
                <div class="admin-image-grid">
                  <div class="admin-image-card" data-img-key="img.machine1" data-img-default="images/machine-1.jpg">
                    <div class="admin-image-preview-wrap">
                      <img class="admin-image-preview" data-img-preview="img.machine1" src="images/machine-1.jpg" alt="Preview Facility 01 - TRUMPF TruPunch 5000" loading="lazy" />
                    </div>
                    <div class="admin-image-meta">
                      <p class="admin-image-name">Facility 01 - TRUMPF TruPunch 5000</p>
                      <p class="admin-image-path" data-img-path="img.machine1">images/machine-1.jpg</p>
                    </div>
                    <div class="admin-image-actions">
                      <label class="admin-btn-ghost admin-btn-small admin-upload-label">
                        <span>Upload/Ganti</span>
                        <input type="file" accept="image/*" class="admin-image-input" data-img-upload="img.machine1" hidden />
                      </label>
                      <button type="button" class="admin-btn-ghost admin-btn-small" data-img-edit="img.machine1">Edit</button>
                      <button type="button" class="admin-btn-ghost admin-btn-small admin-btn-danger" data-img-reset="img.machine1">Reset</button>
                    </div>
                  </div>
                  <div class="admin-image-card" data-img-key="img.machine2" data-img-default="images/machine-2.jpg">
                    <div class="admin-image-preview-wrap">
                      <img class="admin-image-preview" data-img-preview="img.machine2" src="images/machine-2.jpg" alt="Preview Facility 02 - TRUMPF TruLaser 3030" loading="lazy" />
                    </div>
                    <div class="admin-image-meta">
                      <p class="admin-image-name">Facility 02 - TRUMPF TruLaser 3030</p>
                      <p class="admin-image-path" data-img-path="img.machine2">images/machine-2.jpg</p>
                    </div>
                    <div class="admin-image-actions">
                      <label class="admin-btn-ghost admin-btn-small admin-upload-label">
                        <span>Upload/Ganti</span>
                        <input type="file" accept="image/*" class="admin-image-input" data-img-upload="img.machine2" hidden />
                      </label>
                      <button type="button" class="admin-btn-ghost admin-btn-small" data-img-edit="img.machine2">Edit</button>
                      <button type="button" class="admin-btn-ghost admin-btn-small admin-btn-danger" data-img-reset="img.machine2">Reset</button>
                    </div>
                  </div>
                  <div class="admin-image-card" data-img-key="img.machine3" data-img-default="images/machine-3.jpg">
                    <div class="admin-image-preview-wrap">
                      <img class="admin-image-preview" data-img-preview="img.machine3" src="images/machine-3.jpg" alt="Preview Facility 03 - TRUMPF TruBend 3066" loading="lazy" />
                    </div>
                    <div class="admin-image-meta">
                      <p class="admin-image-name">Facility 03 - TRUMPF TruBend 3066</p>
                      <p class="admin-image-path" data-img-path="img.machine3">images/machine-3.jpg</p>
                    </div>
                    <div class="admin-image-actions">
                      <label class="admin-btn-ghost admin-btn-small admin-upload-label">
                        <span>Upload/Ganti</span>
                        <input type="file" accept="image/*" class="admin-image-input" data-img-upload="img.machine3" hidden />
                      </label>
                      <button type="button" class="admin-btn-ghost admin-btn-small" data-img-edit="img.machine3">Edit</button>
                      <button type="button" class="admin-btn-ghost admin-btn-small admin-btn-danger" data-img-reset="img.machine3">Reset</button>
                    </div>
                  </div>
                  <div class="admin-image-card" data-img-key="img.machine4" data-img-default="images/machine-4.jpg">
                    <div class="admin-image-preview-wrap">
                      <img class="admin-image-preview" data-img-preview="img.machine4" src="images/machine-4.jpg" alt="Preview Facility 04 - TRUMPF TruBend 3100" loading="lazy" />
                    </div>
                    <div class="admin-image-meta">
                      <p class="admin-image-name">Facility 04 - TRUMPF TruBend 3100</p>
                      <p class="admin-image-path" data-img-path="img.machine4">images/machine-4.jpg</p>
                    </div>
                    <div class="admin-image-actions">
                      <label class="admin-btn-ghost admin-btn-small admin-upload-label">
                        <span>Upload/Ganti</span>
                        <input type="file" accept="image/*" class="admin-image-input" data-img-upload="img.machine4" hidden />
                      </label>
                      <button type="button" class="admin-btn-ghost admin-btn-small" data-img-edit="img.machine4">Edit</button>
                      <button type="button" class="admin-btn-ghost admin-btn-small admin-btn-danger" data-img-reset="img.machine4">Reset</button>
                    </div>
                  </div>
                  <div class="admin-image-card" data-img-key="img.machine5" data-img-default="images/machine-5.jpg">
                    <div class="admin-image-preview-wrap">
                      <img class="admin-image-preview" data-img-preview="img.machine5" src="images/machine-5.jpg" alt="Preview Facility 05 - TruTops Software" loading="lazy" />
                    </div>
                    <div class="admin-image-meta">
                      <p class="admin-image-name">Facility 05 - TruTops Software</p>
                      <p class="admin-image-path" data-img-path="img.machine5">images/machine-5.jpg</p>
                    </div>
                    <div class="admin-image-actions">
                      <label class="admin-btn-ghost admin-btn-small admin-upload-label">
                        <span>Upload/Ganti</span>
                        <input type="file" accept="image/*" class="admin-image-input" data-img-upload="img.machine5" hidden />
                      </label>
                      <button type="button" class="admin-btn-ghost admin-btn-small" data-img-edit="img.machine5">Edit</button>
                      <button type="button" class="admin-btn-ghost admin-btn-small admin-btn-danger" data-img-reset="img.machine5">Reset</button>
                    </div>
                  </div>
                  <div class="admin-image-card" data-img-key="img.machine6" data-img-default="images/machine-6.jpg">
                    <div class="admin-image-preview-wrap">
                      <img class="admin-image-preview" data-img-preview="img.machine6" src="images/machine-6.jpg" alt="Preview Facility 06 - Powder Coating Line" loading="lazy" />
                    </div>
                    <div class="admin-image-meta">
                      <p class="admin-image-name">Facility 06 - Powder Coating Line</p>
                      <p class="admin-image-path" data-img-path="img.machine6">images/machine-6.jpg</p>
                    </div>
                    <div class="admin-image-actions">
                      <label class="admin-btn-ghost admin-btn-small admin-upload-label">
                        <span>Upload/Ganti</span>
                        <input type="file" accept="image/*" class="admin-image-input" data-img-upload="img.machine6" hidden />
                      </label>
                      <button type="button" class="admin-btn-ghost admin-btn-small" data-img-edit="img.machine6">Edit</button>
                      <button type="button" class="admin-btn-ghost admin-btn-small admin-btn-danger" data-img-reset="img.machine6">Reset</button>
                    </div>
                  </div>
                </div>
              </div>
              <div class="admin-image-group">
                <h4 class="admin-image-group-title">Product Spectrum</h4>
                <div class="admin-image-grid">
                  <div class="admin-image-card" data-img-key="img.product1" data-img-default="images/product-1.jpg">
                    <div class="admin-image-preview-wrap">
                      <img class="admin-image-preview" data-img-preview="img.product1" src="images/product-1.jpg" alt="Preview Produk 1" loading="lazy" />
                    </div>
                    <div class="admin-image-meta">
                      <p class="admin-image-name">Produk 1</p>
                      <p class="admin-image-path" data-img-path="img.product1">images/product-1.jpg</p>
                    </div>
                    <div class="admin-image-actions">
                      <label class="admin-btn-ghost admin-btn-small admin-upload-label">
                        <span>Upload/Ganti</span>
                        <input type="file" accept="image/*" class="admin-image-input" data-img-upload="img.product1" hidden />
                      </label>
                      <button type="button" class="admin-btn-ghost admin-btn-small" data-img-edit="img.product1">Edit</button>
                      <button type="button" class="admin-btn-ghost admin-btn-small admin-btn-danger" data-img-reset="img.product1">Reset</button>
                    </div>
                  </div>
                  <div class="admin-image-card" data-img-key="img.product2" data-img-default="images/product-2.jpg">
                    <div class="admin-image-preview-wrap">
                      <img class="admin-image-preview" data-img-preview="img.product2" src="images/product-2.jpg" alt="Preview Produk 2" loading="lazy" />
                    </div>
                    <div class="admin-image-meta">
                      <p class="admin-image-name">Produk 2</p>
                      <p class="admin-image-path" data-img-path="img.product2">images/product-2.jpg</p>
                    </div>
                    <div class="admin-image-actions">
                      <label class="admin-btn-ghost admin-btn-small admin-upload-label">
                        <span>Upload/Ganti</span>
                        <input type="file" accept="image/*" class="admin-image-input" data-img-upload="img.product2" hidden />
                      </label>
                      <button type="button" class="admin-btn-ghost admin-btn-small" data-img-edit="img.product2">Edit</button>
                      <button type="button" class="admin-btn-ghost admin-btn-small admin-btn-danger" data-img-reset="img.product2">Reset</button>
                    </div>
                  </div>
                  <div class="admin-image-card" data-img-key="img.product3" data-img-default="images/product-3.jpg">
                    <div class="admin-image-preview-wrap">
                      <img class="admin-image-preview" data-img-preview="img.product3" src="images/product-3.jpg" alt="Preview Produk 3" loading="lazy" />
                    </div>
                    <div class="admin-image-meta">
                      <p class="admin-image-name">Produk 3</p>
                      <p class="admin-image-path" data-img-path="img.product3">images/product-3.jpg</p>
                    </div>
                    <div class="admin-image-actions">
                      <label class="admin-btn-ghost admin-btn-small admin-upload-label">
                        <span>Upload/Ganti</span>
                        <input type="file" accept="image/*" class="admin-image-input" data-img-upload="img.product3" hidden />
                      </label>
                      <button type="button" class="admin-btn-ghost admin-btn-small" data-img-edit="img.product3">Edit</button>
                      <button type="button" class="admin-btn-ghost admin-btn-small admin-btn-danger" data-img-reset="img.product3">Reset</button>
                    </div>
                  </div>
                  <div class="admin-image-card" data-img-key="img.product4" data-img-default="images/product-4.jpg">
                    <div class="admin-image-preview-wrap">
                      <img class="admin-image-preview" data-img-preview="img.product4" src="images/product-4.jpg" alt="Preview Produk 4" loading="lazy" />
                    </div>
                    <div class="admin-image-meta">
                      <p class="admin-image-name">Produk 4</p>
                      <p class="admin-image-path" data-img-path="img.product4">images/product-4.jpg</p>
                    </div>
                    <div class="admin-image-actions">
                      <label class="admin-btn-ghost admin-btn-small admin-upload-label">
                        <span>Upload/Ganti</span>
                        <input type="file" accept="image/*" class="admin-image-input" data-img-upload="img.product4" hidden />
                      </label>
                      <button type="button" class="admin-btn-ghost admin-btn-small" data-img-edit="img.product4">Edit</button>
                      <button type="button" class="admin-btn-ghost admin-btn-small admin-btn-danger" data-img-reset="img.product4">Reset</button>
                    </div>
                  </div>
                  <div class="admin-image-card" data-img-key="img.product5" data-img-default="images/product-5.jpg">
                    <div class="admin-image-preview-wrap">
                      <img class="admin-image-preview" data-img-preview="img.product5" src="images/product-5.jpg" alt="Preview Produk 5" loading="lazy" />
                    </div>
                    <div class="admin-image-meta">
                      <p class="admin-image-name">Produk 5</p>
                      <p class="admin-image-path" data-img-path="img.product5">images/product-5.jpg</p>
                    </div>
                    <div class="admin-image-actions">
                      <label class="admin-btn-ghost admin-btn-small admin-upload-label">
                        <span>Upload/Ganti</span>
                        <input type="file" accept="image/*" class="admin-image-input" data-img-upload="img.product5" hidden />
                      </label>
                      <button type="button" class="admin-btn-ghost admin-btn-small" data-img-edit="img.product5">Edit</button>
                      <button type="button" class="admin-btn-ghost admin-btn-small admin-btn-danger" data-img-reset="img.product5">Reset</button>
                    </div>
                  </div>
                  <div class="admin-image-card" data-img-key="img.product6" data-img-default="images/product-6.jpg">
                    <div class="admin-image-preview-wrap">
                      <img class="admin-image-preview" data-img-preview="img.product6" src="images/product-6.jpg" alt="Preview Produk 6" loading="lazy" />
                    </div>
                    <div class="admin-image-meta">
                      <p class="admin-image-name">Produk 6</p>
                      <p class="admin-image-path" data-img-path="img.product6">images/product-6.jpg</p>
                    </div>
                    <div class="admin-image-actions">
                      <label class="admin-btn-ghost admin-btn-small admin-upload-label">
                        <span>Upload/Ganti</span>
                        <input type="file" accept="image/*" class="admin-image-input" data-img-upload="img.product6" hidden />
                      </label>
                      <button type="button" class="admin-btn-ghost admin-btn-small" data-img-edit="img.product6">Edit</button>
                      <button type="button" class="admin-btn-ghost admin-btn-small admin-btn-danger" data-img-reset="img.product6">Reset</button>
                    </div>
                  </div>
                  <div class="admin-image-card" data-img-key="img.product7" data-img-default="images/product-7.jpg">
                    <div class="admin-image-preview-wrap">
                      <img class="admin-image-preview" data-img-preview="img.product7" src="images/product-7.jpg" alt="Preview Produk 7" loading="lazy" />
                    </div>
                    <div class="admin-image-meta">
                      <p class="admin-image-name">Produk 7</p>
                      <p class="admin-image-path" data-img-path="img.product7">images/product-7.jpg</p>
                    </div>
                    <div class="admin-image-actions">
                      <label class="admin-btn-ghost admin-btn-small admin-upload-label">
                        <span>Upload/Ganti</span>
                        <input type="file" accept="image/*" class="admin-image-input" data-img-upload="img.product7" hidden />
                      </label>
                      <button type="button" class="admin-btn-ghost admin-btn-small" data-img-edit="img.product7">Edit</button>
                      <button type="button" class="admin-btn-ghost admin-btn-small admin-btn-danger" data-img-reset="img.product7">Reset</button>
                    </div>
                  </div>
                  <div class="admin-image-card" data-img-key="img.product8" data-img-default="images/product-8.jpg">
                    <div class="admin-image-preview-wrap">
                      <img class="admin-image-preview" data-img-preview="img.product8" src="images/product-8.jpg" alt="Preview Produk 8" loading="lazy" />
                    </div>
                    <div class="admin-image-meta">
                      <p class="admin-image-name">Produk 8</p>
                      <p class="admin-image-path" data-img-path="img.product8">images/product-8.jpg</p>
                    </div>
                    <div class="admin-image-actions">
                      <label class="admin-btn-ghost admin-btn-small admin-upload-label">
                        <span>Upload/Ganti</span>
                        <input type="file" accept="image/*" class="admin-image-input" data-img-upload="img.product8" hidden />
                      </label>
                      <button type="button" class="admin-btn-ghost admin-btn-small" data-img-edit="img.product8">Edit</button>
                      <button type="button" class="admin-btn-ghost admin-btn-small admin-btn-danger" data-img-reset="img.product8">Reset</button>
                    </div>
                  </div>
                  <div class="admin-image-card" data-img-key="img.product9" data-img-default="images/product-9.jpg">
                    <div class="admin-image-preview-wrap">
                      <img class="admin-image-preview" data-img-preview="img.product9" src="images/product-9.jpg" alt="Preview Produk 9" loading="lazy" />
                    </div>
                    <div class="admin-image-meta">
                      <p class="admin-image-name">Produk 9</p>
                      <p class="admin-image-path" data-img-path="img.product9">images/product-9.jpg</p>
                    </div>
                    <div class="admin-image-actions">
                      <label class="admin-btn-ghost admin-btn-small admin-upload-label">
                        <span>Upload/Ganti</span>
                        <input type="file" accept="image/*" class="admin-image-input" data-img-upload="img.product9" hidden />
                      </label>
                      <button type="button" class="admin-btn-ghost admin-btn-small" data-img-edit="img.product9">Edit</button>
                      <button type="button" class="admin-btn-ghost admin-btn-small admin-btn-danger" data-img-reset="img.product9">Reset</button>
                    </div>
                  </div>
                  <div class="admin-image-card" data-img-key="img.product10" data-img-default="images/product-10.jpg">
                    <div class="admin-image-preview-wrap">
                      <img class="admin-image-preview" data-img-preview="img.product10" src="images/product-10.jpg" alt="Preview Produk 10" loading="lazy" />
                    </div>
                    <div class="admin-image-meta">
                      <p class="admin-image-name">Produk 10</p>
                      <p class="admin-image-path" data-img-path="img.product10">images/product-10.jpg</p>
                    </div>
                    <div class="admin-image-actions">
                      <label class="admin-btn-ghost admin-btn-small admin-upload-label">
                        <span>Upload/Ganti</span>
                        <input type="file" accept="image/*" class="admin-image-input" data-img-upload="img.product10" hidden />
                      </label>
                      <button type="button" class="admin-btn-ghost admin-btn-small" data-img-edit="img.product10">Edit</button>
                      <button type="button" class="admin-btn-ghost admin-btn-small admin-btn-danger" data-img-reset="img.product10">Reset</button>
                    </div>
                  </div>
                  <div class="admin-image-card" data-img-key="img.product11" data-img-default="images/product-11.jpg">
                    <div class="admin-image-preview-wrap">
                      <img class="admin-image-preview" data-img-preview="img.product11" src="images/product-11.jpg" alt="Preview Produk 11" loading="lazy" />
                    </div>
                    <div class="admin-image-meta">
                      <p class="admin-image-name">Produk 11</p>
                      <p class="admin-image-path" data-img-path="img.product11">images/product-11.jpg</p>
                    </div>
                    <div class="admin-image-actions">
                      <label class="admin-btn-ghost admin-btn-small admin-upload-label">
                        <span>Upload/Ganti</span>
                        <input type="file" accept="image/*" class="admin-image-input" data-img-upload="img.product11" hidden />
                      </label>
                      <button type="button" class="admin-btn-ghost admin-btn-small" data-img-edit="img.product11">Edit</button>
                      <button type="button" class="admin-btn-ghost admin-btn-small admin-btn-danger" data-img-reset="img.product11">Reset</button>
                    </div>
                  </div>
                </div>
              </div>
              <div class="admin-image-group">
                <h4 class="admin-image-group-title">Clients</h4>
                <div class="admin-image-grid">
                  <div class="admin-image-card" data-img-key="img.clients" data-img-default="images/clients.jpg">
                    <div class="admin-image-preview-wrap">
                      <img class="admin-image-preview" data-img-preview="img.clients" src="images/clients.jpg" alt="Preview Gambar Daftar Klien" loading="lazy" />
                    </div>
                    <div class="admin-image-meta">
                      <p class="admin-image-name">Gambar Daftar Klien</p>
                      <p class="admin-image-path" data-img-path="img.clients">images/clients.jpg</p>
                    </div>
                    <div class="admin-image-actions">
                      <label class="admin-btn-ghost admin-btn-small admin-upload-label">
                        <span>Upload/Ganti</span>
                        <input type="file" accept="image/*" class="admin-image-input" data-img-upload="img.clients" hidden />
                      </label>
                      <button type="button" class="admin-btn-ghost admin-btn-small" data-img-edit="img.clients">Edit</button>
                      <button type="button" class="admin-btn-ghost admin-btn-small admin-btn-danger" data-img-reset="img.clients">Reset</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <!-- ABOUT & RIBBON -->
          <div class="admin-sec-panel" data-sec-panel="about">
            <h3 class="admin-sec-heading">Bagian About &amp; Running Text</h3>
            <div class="admin-grid-3">
              <label class="admin-field">
                <span class="admin-label">Eyebrow</span>
                <input class="admin-input" type="text" data-key="about.eyebrow" />
              </label>
              <label class="admin-field">
                <span class="admin-label">Angka Badge</span>
                <input class="admin-input" type="text" data-key="about.badgeNumber" />
              </label>
              <label class="admin-field">
                <span class="admin-label">Teks Badge</span>
                <input class="admin-input" type="text" data-key="about.badgeText" />
              </label>
            </div>
            <div class="admin-grid-2">
              <label class="admin-field">
                <span class="admin-label">Judul Awal</span>
                <input class="admin-input" type="text" data-key="about.titlePrefix" />
              </label>
              <label class="admin-field">
                <span class="admin-label">Judul Highlight</span>
                <input class="admin-input" type="text" data-key="about.titleHighlight" />
              </label>
            </div>
            <label class="admin-field">
              <span class="admin-label">Lead Paragraph</span>
              <textarea class="admin-input admin-textarea" rows="3" data-key="about.lead"></textarea>
            </label>
            <label class="admin-field">
              <span class="admin-label">Body Text</span>
              <textarea class="admin-input admin-textarea" rows="4" data-key="about.body"></textarea>
            </label>
            <div class="admin-grid-2">
              <label class="admin-field">
                <span class="admin-label">Judul Vision</span>
                <input class="admin-input" type="text" data-key="about.visionTitle" />
              </label>
              <label class="admin-field">
                <span class="admin-label">Judul Mission</span>
                <input class="admin-input" type="text" data-key="about.missionTitle" />
              </label>
            </div>
            <label class="admin-field">
              <span class="admin-label">Isi Vision</span>
              <textarea class="admin-input admin-textarea" rows="3" data-key="about.visionText"></textarea>
            </label>
            <label class="admin-field">
              <span class="admin-label">Isi Mission</span>
              <textarea class="admin-input admin-textarea" rows="2" data-key="about.missionText"></textarea>
            </label>
            <label class="admin-field">
              <span class="admin-label">Running Text / Ribbon (pisahkan dengan koma)</span>
              <textarea class="admin-input admin-textarea" rows="2" data-key="ribbon.items" placeholder="Sheet Metal Fabrication, Engineering Solutions, ..."></textarea>
            </label>
          </div>

          <!-- FACILITIES -->
          <div class="admin-sec-panel" data-sec-panel="facilities">
            <h3 class="admin-sec-heading">Bagian Equipments &amp; Facilities</h3>
            <div class="admin-grid-3">
              <label class="admin-field">
                <span class="admin-label">Eyebrow</span>
                <input class="admin-input" type="text" data-key="facilities.eyebrow" />
              </label>
              <label class="admin-field">
                <span class="admin-label">Judul Awal</span>
                <input class="admin-input" type="text" data-key="facilities.titlePrefix" />
              </label>
              <label class="admin-field">
                <span class="admin-label">Judul Highlight</span>
                <input class="admin-input" type="text" data-key="facilities.titleHighlight" />
              </label>
            </div>
            <label class="admin-field">
              <span class="admin-label">Deskripsi Fasilitas</span>
              <textarea class="admin-input admin-textarea" rows="2" data-key="facilities.lead"></textarea>
            </label>
            <div class="admin-grid-2">
              <label class="admin-field"><span class="admin-label">Mesin 01 Nama</span><input class="admin-input" type="text" data-key="facilities.item1Name" /></label>
              <label class="admin-field"><span class="admin-label">Mesin 01 Deskripsi</span><input class="admin-input" type="text" data-key="facilities.item1Desc" /></label>
              <label class="admin-field"><span class="admin-label">Mesin 02 Nama</span><input class="admin-input" type="text" data-key="facilities.item2Name" /></label>
              <label class="admin-field"><span class="admin-label">Mesin 02 Deskripsi</span><input class="admin-input" type="text" data-key="facilities.item2Desc" /></label>
              <label class="admin-field"><span class="admin-label">Mesin 03 Nama</span><input class="admin-input" type="text" data-key="facilities.item3Name" /></label>
              <label class="admin-field"><span class="admin-label">Mesin 03 Deskripsi</span><input class="admin-input" type="text" data-key="facilities.item3Desc" /></label>
              <label class="admin-field"><span class="admin-label">Mesin 04 Nama</span><input class="admin-input" type="text" data-key="facilities.item4Name" /></label>
              <label class="admin-field"><span class="admin-label">Mesin 04 Deskripsi</span><input class="admin-input" type="text" data-key="facilities.item4Desc" /></label>
              <label class="admin-field"><span class="admin-label">Mesin 05 Nama</span><input class="admin-input" type="text" data-key="facilities.item5Name" /></label>
              <label class="admin-field"><span class="admin-label">Mesin 05 Deskripsi</span><input class="admin-input" type="text" data-key="facilities.item5Desc" /></label>
              <label class="admin-field"><span class="admin-label">Mesin 06 Nama</span><input class="admin-input" type="text" data-key="facilities.item6Name" /></label>
              <label class="admin-field"><span class="admin-label">Mesin 06 Deskripsi</span><input class="admin-input" type="text" data-key="facilities.item6Desc" /></label>
            </div>
          </div>

          <!-- PRODUCTS -->
          <div class="admin-sec-panel" data-sec-panel="products">
            <h3 class="admin-sec-heading">Bagian Product Spectrum</h3>
            <div class="admin-grid-3">
              <label class="admin-field"><span class="admin-label">Eyebrow</span><input class="admin-input" type="text" data-key="products.eyebrow" /></label>
              <label class="admin-field"><span class="admin-label">Judul Awal</span><input class="admin-input" type="text" data-key="products.titlePrefix" /></label>
              <label class="admin-field"><span class="admin-label">Judul Highlight</span><input class="admin-input" type="text" data-key="products.titleHighlight" /></label>
            </div>
            <label class="admin-field">
              <span class="admin-label">Deskripsi Produk</span>
              <textarea class="admin-input admin-textarea" rows="2" data-key="products.lead"></textarea>
            </label>
            <div class="admin-grid-3">
              <label class="admin-field"><span class="admin-label">Label Produk 1</span><input class="admin-input" type="text" data-key="products.tag1" /></label>
              <label class="admin-field"><span class="admin-label">Label Produk 2</span><input class="admin-input" type="text" data-key="products.tag2" /></label>
              <label class="admin-field"><span class="admin-label">Label Produk 3</span><input class="admin-input" type="text" data-key="products.tag3" /></label>
              <label class="admin-field"><span class="admin-label">Label Produk 4</span><input class="admin-input" type="text" data-key="products.tag4" /></label>
              <label class="admin-field"><span class="admin-label">Label Produk 5</span><input class="admin-input" type="text" data-key="products.tag5" /></label>
              <label class="admin-field"><span class="admin-label">Label Produk 6</span><input class="admin-input" type="text" data-key="products.tag6" /></label>
              <label class="admin-field"><span class="admin-label">Label Produk 7</span><input class="admin-input" type="text" data-key="products.tag7" /></label>
              <label class="admin-field"><span class="admin-label">Label Produk 8</span><input class="admin-input" type="text" data-key="products.tag8" /></label>
              <label class="admin-field"><span class="admin-label">Label Produk 9</span><input class="admin-input" type="text" data-key="products.tag9" /></label>
              <label class="admin-field"><span class="admin-label">Label Produk 10</span><input class="admin-input" type="text" data-key="products.tag10" /></label>
              <label class="admin-field"><span class="admin-label">Label Produk 11</span><input class="admin-input" type="text" data-key="products.tag11" /></label>
              <label class="admin-field"><span class="admin-label">Tombol CTA Produk</span><input class="admin-input" type="text" data-key="products.ctaBtn" /></label>
            </div>
            <div class="admin-grid-2">
              <label class="admin-field"><span class="admin-label">Judul Kartu CTA</span><input class="admin-input" type="text" data-key="products.ctaTitle" /></label>
              <label class="admin-field"><span class="admin-label">Deskripsi Kartu CTA</span><input class="admin-input" type="text" data-key="products.ctaText" /></label>
            </div>
          </div>

          <!-- SUSTAINABILITY -->
          <div class="admin-sec-panel" data-sec-panel="sustain">
            <h3 class="admin-sec-heading">Bagian Sustainability</h3>
            <div class="admin-grid-3">
              <label class="admin-field"><span class="admin-label">Eyebrow</span><input class="admin-input" type="text" data-key="sustain.eyebrow" /></label>
              <label class="admin-field"><span class="admin-label">Judul Awal</span><input class="admin-input" type="text" data-key="sustain.titlePrefix" /></label>
              <label class="admin-field"><span class="admin-label">Judul Highlight</span><input class="admin-input" type="text" data-key="sustain.titleHighlight" /></label>
            </div>
            <label class="admin-field">
              <span class="admin-label">Deskripsi Sustainability</span>
              <textarea class="admin-input admin-textarea" rows="2" data-key="sustain.lead"></textarea>
            </label>
            <div class="admin-grid-2">
              <label class="admin-field"><span class="admin-label">Highlight Angka</span><input class="admin-input" type="text" data-key="sustain.highlightValue" /></label>
              <label class="admin-field"><span class="admin-label">Highlight Keterangan</span><input class="admin-input" type="text" data-key="sustain.highlightText" /></label>
              <label class="admin-field"><span class="admin-label">Label Kartu</span><input class="admin-input" type="text" data-key="sustain.cardLabel" /></label>
              <label class="admin-field"><span class="admin-label">Nama Perusahaan</span><input class="admin-input" type="text" data-key="sustain.cardCompany" /></label>
              <label class="admin-field"><span class="admin-label">Badge Status</span><input class="admin-input" type="text" data-key="sustain.badgeText" /></label>
              <label class="admin-field"><span class="admin-label">Alamat Deklarasi</span><input class="admin-input" type="text" data-key="sustain.address" /></label>
            </div>
            <div class="admin-grid-3">
              <label class="admin-field"><span class="admin-label">Base Year</span><input class="admin-input" type="text" data-key="sustain.baseYear" /></label>
              <label class="admin-field"><span class="admin-label">Scope 1 Base</span><input class="admin-input" type="text" data-key="sustain.scope1Base" /></label>
              <label class="admin-field"><span class="admin-label">Scope 1 Recent</span><input class="admin-input" type="text" data-key="sustain.scope1Recent" /></label>
              <label class="admin-field"><span class="admin-label">Recent Year</span><input class="admin-input" type="text" data-key="sustain.recentYear" /></label>
              <label class="admin-field"><span class="admin-label">Scope 2 Base</span><input class="admin-input" type="text" data-key="sustain.scope2Base" /></label>
              <label class="admin-field"><span class="admin-label">Scope 2 Recent</span><input class="admin-input" type="text" data-key="sustain.scope2Recent" /></label>
            </div>
            <div class="admin-grid-3">
              <label class="admin-field"><span class="admin-label">Pill Penurunan</span><input class="admin-input" type="text" data-key="sustain.scope2Diff" /></label>
              <label class="admin-field"><span class="admin-label">Label Bar</span><input class="admin-input" type="text" data-key="sustain.barLabel" /></label>
              <label class="admin-field"><span class="admin-label">Catatan Bawah</span><input class="admin-input" type="text" data-key="sustain.footNote" /></label>
            </div>
          </div>

          <!-- CLIENTS -->
          <div class="admin-sec-panel" data-sec-panel="clients">
            <h3 class="admin-sec-heading">Bagian Clients</h3>
            <div class="admin-grid-3">
              <label class="admin-field"><span class="admin-label">Eyebrow</span><input class="admin-input" type="text" data-key="clients.eyebrow" /></label>
              <label class="admin-field"><span class="admin-label">Judul Awal</span><input class="admin-input" type="text" data-key="clients.titlePrefix" /></label>
              <label class="admin-field"><span class="admin-label">Judul Highlight</span><input class="admin-input" type="text" data-key="clients.titleHighlight" /></label>
            </div>
            <label class="admin-field">
              <span class="admin-label">Deskripsi Clients</span>
              <textarea class="admin-input admin-textarea" rows="2" data-key="clients.lead"></textarea>
            </label>
            <div class="admin-grid-2">
              <label class="admin-field"><span class="admin-label">Poin 1 Judul</span><input class="admin-input" type="text" data-key="clients.trust1Title" /></label>
              <label class="admin-field"><span class="admin-label">Poin 1 Teks</span><input class="admin-input" type="text" data-key="clients.trust1Text" /></label>
              <label class="admin-field"><span class="admin-label">Poin 2 Judul</span><input class="admin-input" type="text" data-key="clients.trust2Title" /></label>
              <label class="admin-field"><span class="admin-label">Poin 2 Teks</span><input class="admin-input" type="text" data-key="clients.trust2Text" /></label>
              <label class="admin-field"><span class="admin-label">Poin 3 Judul</span><input class="admin-input" type="text" data-key="clients.trust3Title" /></label>
              <label class="admin-field"><span class="admin-label">Poin 3 Teks</span><input class="admin-input" type="text" data-key="clients.trust3Text" /></label>
            </div>
          </div>

          <!-- CONTACT & FOOTER -->
          <div class="admin-sec-panel" data-sec-panel="contact">
            <h3 class="admin-sec-heading">Bagian Contact &amp; Footer</h3>
            <div class="admin-grid-3">
              <label class="admin-field"><span class="admin-label">Eyebrow</span><input class="admin-input" type="text" data-key="contact.eyebrow" /></label>
              <label class="admin-field"><span class="admin-label">Judul Awal</span><input class="admin-input" type="text" data-key="contact.titlePrefix" /></label>
              <label class="admin-field"><span class="admin-label">Judul Highlight</span><input class="admin-input" type="text" data-key="contact.titleHighlight" /></label>
            </div>
            <label class="admin-field">
              <span class="admin-label">Deskripsi Contact</span>
              <textarea class="admin-input admin-textarea" rows="2" data-key="contact.lead"></textarea>
            </label>
            <div class="admin-grid-2">
              <label class="admin-field"><span class="admin-label">Alamat Cikarang Plant</span><textarea class="admin-input admin-textarea" rows="2" data-key="contact.cikarangAddress"></textarea></label>
              <label class="admin-field"><span class="admin-label">Link Maps Cikarang</span><input class="admin-input" type="url" data-key="contact.cikarangMap" /></label>
              <label class="admin-field"><span class="admin-label">Alamat Cibitung Plant</span><textarea class="admin-input admin-textarea" rows="2" data-key="contact.cibitungAddress"></textarea></label>
              <label class="admin-field"><span class="admin-label">Link Maps Cibitung</span><input class="admin-input" type="url" data-key="contact.cibitungMap" /></label>
            </div>
            <div class="admin-grid-3">
              <label class="admin-field"><span class="admin-label">Telepon Utama</span><input class="admin-input" type="text" data-key="contact.phoneMain" /></label>
              <label class="admin-field"><span class="admin-label">Telepon Tambahan</span><input class="admin-input" type="text" data-key="contact.phoneAlt" /></label>
              <label class="admin-field"><span class="admin-label">Email Kontak</span><input class="admin-input" type="email" data-key="contact.email" /></label>
            </div>
            <div class="admin-grid-2">
              <label class="admin-field"><span class="admin-label">Judul Form Pesan</span><input class="admin-input" type="text" data-key="contact.formTitle" /></label>
              <label class="admin-field"><span class="admin-label">Subjudul Form Pesan</span><input class="admin-input" type="text" data-key="contact.formSub" /></label>
            </div>
            <h3 class="admin-sec-heading admin-sec-heading--sub">Footer</h3>
            <div class="admin-grid-3">
              <label class="admin-field"><span class="admin-label">Footer CTA Label</span><input class="admin-input" type="text" data-key="footer.ctaLabel" /></label>
              <label class="admin-field"><span class="admin-label">Footer CTA Judul Awal</span><input class="admin-input" type="text" data-key="footer.ctaTitlePrefix" /></label>
              <label class="admin-field"><span class="admin-label">Footer CTA Highlight</span><input class="admin-input" type="text" data-key="footer.ctaTitleHighlight" /></label>
            </div>
            <div class="admin-grid-2">
              <label class="admin-field"><span class="admin-label">Footer CTA Email</span><input class="admin-input" type="text" data-key="footer.ctaEmail" /></label>
              <label class="admin-field"><span class="admin-label">Footer Tagline</span><input class="admin-input" type="text" data-key="footer.tagline" /></label>
            </div>
            <label class="admin-field">
              <span class="admin-label">Teks Copyright</span>
              <input class="admin-input" type="text" data-key="footer.copy" />
            </label>
          </div>
        </form>
      </div>

      <footer class="admin-dash-foot">
        <p class="admin-save-status" id="admin-save-status" role="status" aria-live="polite"></p>
        <div class="admin-foot-btns">
          <button type="button" class="admin-btn-ghost" id="admin-preview-close">Tutup</button>
          <button type="button" class="btn btn-primary admin-save-btn" id="admin-save-btn">Simpan &amp; Terapkan</button>
        </div>
      </footer>
    </section>

    <!-- Image Editor Modal -->
    <section
      class="admin-modal admin-image-editor-modal"
      id="admin-image-editor-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-image-editor-title"
      hidden
    >
      <header class="admin-modal-head">
        <div class="admin-modal-brand">
          <div class="admin-shield" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M4 7h3l2-2h6l2 2h3v12H4V7Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
              <circle cx="12" cy="13" r="3.5" stroke="currentColor" stroke-width="1.7"/>
            </svg>
          </div>
          <div>
            <h2 class="admin-modal-title" id="admin-image-editor-title">Edit Gambar</h2>
            <p class="admin-modal-sub">Sesuaikan gambar: <strong id="admin-image-editor-name">-</strong></p>
          </div>
        </div>
        <button type="button" class="admin-close-btn" id="admin-image-editor-close" aria-label="Tutup editor gambar">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>
          </svg>
        </button>
      </header>

      <div class="admin-image-editor-body">
        <div class="admin-image-editor-stage" id="admin-image-editor-stage">
          <canvas id="admin-image-editor-canvas" class="admin-image-editor-canvas" width="1200" height="800"></canvas>
          <p class="admin-image-editor-stage-hint" id="admin-image-editor-hint">Drag untuk geser gambar &bull; Scroll/slider untuk zoom</p>
        </div>

        <div class="admin-image-editor-controls">
          <div class="admin-image-editor-row">
            <label class="admin-field admin-field--inline">
              <span class="admin-label">Rasio / Crop</span>
              <select class="admin-input admin-select" id="img-edit-aspect">
                <option value="original">Asli (gambar)</option>
                <option value="free">Bebas (sesuai frame)</option>
                <option value="1:1">1 : 1 (Persegi)</option>
                <option value="4:3">4 : 3</option>
                <option value="16:9">16 : 9</option>
                <option value="3:4">3 : 4 (Portrait)</option>
                <option value="2:1">2 : 1 (Lebar)</option>
              </select>
            </label>
            <div class="admin-field admin-field--inline">
              <span class="admin-label">Rotasi &amp; Balik</span>
              <div class="admin-image-editor-btnrow">
                <button type="button" class="admin-btn-ghost admin-btn-small" id="img-edit-rot-left" title="Putar kiri 90°">&#8634; 90°</button>
                <button type="button" class="admin-btn-ghost admin-btn-small" id="img-edit-rot-right" title="Putar kanan 90°">&#8635; 90°</button>
                <button type="button" class="admin-btn-ghost admin-btn-small" id="img-edit-flip-h" title="Balik horizontal">Flip H</button>
                <button type="button" class="admin-btn-ghost admin-btn-small" id="img-edit-flip-v" title="Balik vertikal">Flip V</button>
              </div>
            </div>
          </div>

          <div class="admin-image-editor-row admin-image-editor-row--sliders">
            <label class="admin-field">
              <span class="admin-label">Zoom <span class="admin-range-val" id="img-edit-zoom-val">100%</span></span>
              <input type="range" class="admin-range" id="img-edit-zoom" min="50" max="300" value="100" />
            </label>
            <label class="admin-field">
              <span class="admin-label">Brightness <span class="admin-range-val" id="img-edit-bright-val">100%</span></span>
              <input type="range" class="admin-range" id="img-edit-bright" min="50" max="150" value="100" />
            </label>
            <label class="admin-field">
              <span class="admin-label">Contrast <span class="admin-range-val" id="img-edit-contrast-val">100%</span></span>
              <input type="range" class="admin-range" id="img-edit-contrast" min="50" max="150" value="100" />
            </label>
            <label class="admin-field">
              <span class="admin-label">Saturasi <span class="admin-range-val" id="img-edit-sat-val">100%</span></span>
              <input type="range" class="admin-range" id="img-edit-sat" min="0" max="200" value="100" />
            </label>
          </div>

          <p class="admin-image-editor-note" id="admin-image-editor-note">Tips: geser gambar di area preview untuk mengatur posisi. Gunakan rasio crop untuk menyesuaikan bentuk.</p>
        </div>
      </div>

      <footer class="admin-dash-foot admin-image-editor-foot">
        <p class="admin-save-status" id="admin-image-editor-status" role="status" aria-live="polite"></p>
        <div class="admin-foot-btns">
          <button type="button" class="admin-btn-ghost" id="img-edit-reset">Reset Edit</button>
          <button type="button" class="admin-btn-ghost" id="img-edit-cancel">Batal</button>
          <button type="button" class="btn btn-primary admin-save-btn" id="img-edit-apply">Terapkan Gambar</button>
        </div>
      </footer>
    </section>
  </div>
