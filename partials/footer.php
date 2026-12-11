  </main>

  <!-- Footer -->
  <footer class="site-footer">
    <div class="container">
      <div class="footer-cta glass-panel reveal">
        <div>
          <p class="footer-cta-label" data-cms="footer.ctaLabel">Ready to start?</p>
          <h2 class="footer-cta-title"><span data-cms="footer.ctaTitlePrefix">Let's shape your next </span><span class="text-liquid" data-cms="footer.ctaTitleHighlight">sheet metal solution.</span></h2>
        </div>
        <a class="btn btn-primary" href="https://mail.google.com/mail/?view=cm&fs=1&to=sales@gilangarthajaya.co.id" target="_blank" rel="noopener noreferrer">
          <span data-cms="footer.ctaEmail">sales@gilangarthajaya.co.id</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </a>
      </div>

      <div class="footer-main">
        <div class="footer-brand">
          <img src="images/logo.png" alt="PT. Gilang Arthajaya Abadi logo" class="footer-logo" width="150" height="65" loading="lazy" />
          <p class="footer-tagline" data-cms="footer.tagline">Innovative sheet metal solution.<br/>Precision you can trust.</p>
          <div class="footer-socials">
            <a class="footer-social" href="https://www.facebook.com/GilangArthajayaAbadi/?locale=id_ID" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.92 3.78-3.92 1.1 0 2.24.2 2.24.2v2.47H15.2c-1.24 0-1.63.78-1.63 1.58v1.88h2.78l-.44 2.91h-2.34V20A10 10 0 0 0 22 12.06Z"/></svg>
            </a>
            <a class="footer-social" href="https://www.instagram.com/gaaofficial.id/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7Zm0 2h10c1.66 0 3 1.34 3 3v10c0 1.66-1.34 3-3 3H7c-1.66 0-3-1.34-3-3V7c0-1.66 1.34-3 3-3Zm11 1.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2ZM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z"/></svg>
            </a>
          </div>
        </div>

        <div class="footer-col">
          <p class="footer-heading">Company</p>
          <ul class="footer-links">
            <li><a href="#about">About Us</a></li>
            <li><a href="#facilities">Equipments &amp; Facilities</a></li>
            <li><a href="#products">Product Spectrum</a></li>
            <li><a href="#sustainability">Sustainability</a></li>
            <li><a href="#clients">Our Clients</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <p class="footer-heading">Contact</p>
          <ul class="footer-links footer-contact-list">
            <li><a href="tel:+622189913178">+62 21 8991 3178 / 79</a></li>
            <li><a href="https://mail.google.com/mail/?view=cm&fs=1&to=sales@gilangarthajaya.co.id" target="_blank" rel="noopener noreferrer">sales@gilangarthajaya.co.id</a></li>
            <li><a class="footer-address footer-address-link" href="https://maps.app.goo.gl/MCCpma5KpFidb746A" target="_blank" rel="noopener noreferrer">Delta Silicon 3, Lippo Cikarang<br/>Bekasi, West Java</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <p class="footer-heading">Plants</p>
          <ul class="footer-links footer-contact-list">
            <li>
              <span class="footer-plant-name">Cikarang Plant</span>
              <a class="footer-address footer-address-link" href="https://maps.app.goo.gl/MCCpma5KpFidb746A" target="_blank" rel="noopener noreferrer">Jl. Sungkai Blok F25-09H, Delta Silicon 3, Lippo Cikarang, Bekasi 17550</a>
            </li>
            <li>
              <span class="footer-plant-name">Cibitung Plant</span>
              <a class="footer-address footer-address-link" href="https://maps.app.goo.gl/crf8iwnoeDY9LgsDA" target="_blank" rel="noopener noreferrer">Jl. Raya Imam Bonjol No.1, Sukadanau, Cikarang Barat, Bekasi 17843</a>
            </li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <p class="footer-copy" data-cms="footer.copy">&copy; 2024 PT. Gilang Arthajaya Abadi. All rights reserved.</p>
        <button class="back-to-top" id="back-to-top" aria-label="Back to top">
          <span>Back to top</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 19V5m0 0-5 5m5-5 5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
      </div>
    </div>
  </footer>

<?php include __DIR__ . '/chatbot.php'; ?>
<?php include __DIR__ . '/admin.php'; ?>

<?php if (!empty($published_data)): ?>
  <script type="application/json" id="gaa-published-data"><?php echo $published_data; ?></script>
<?php endif; ?>

  <script src="script.js?v=<?php echo is_file(__DIR__ . '/../script.js') ? filemtime(__DIR__ . '/../script.js') : '1'; ?>"></script>
</body>
</html>
