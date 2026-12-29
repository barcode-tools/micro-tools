(function () {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  const navHTML = `
    <nav class="navbar">
      <div class="navbar-inner">
        <a href="index.html" class="brand">
          <span class="brand-icon">DS</span>
          <span>DevShip Utility Suite</span>
        </a>
        <button class="mobile-toggle" id="mobileMenuBtn" aria-label="Toggle Menu">&#9776;</button>
        <div class="nav-links" id="navLinks">
          <a href="index.html" class="nav-link ${currentPage === 'index.html' ? 'active' : ''}">Home</a>
          <div class="nav-dropdown">
            <button type="button" class="nav-dropdown-btn">Shipping &amp; Barcode &#9662;</button>
            <div class="nav-dropdown-menu">
              <a href="barcode-generator.html" class="${currentPage === 'barcode-generator.html' ? 'active' : ''}">Barcode Generator</a>
              <a href="bulk-barcode-labels.html" class="${currentPage === 'bulk-barcode-labels.html' ? 'active' : ''}">Bulk Label Sheet PDF</a>
              <a href="zpl-viewer.html" class="${currentPage === 'zpl-viewer.html' ? 'active' : ''}">ZPL Label Previewer</a>
              <a href="cbm-calculator.html" class="${currentPage === 'cbm-calculator.html' ? 'active' : ''}">CBM &amp; Weight Calculator</a>
              <a href="carton-fit-calculator.html" class="${currentPage === 'carton-fit-calculator.html' ? 'active' : ''}">Carton &amp; Pallet Fit</a>
            </div>
          </div>
          <div class="nav-dropdown">
            <button type="button" class="nav-dropdown-btn">Developer Tools &#9662;</button>
            <div class="nav-dropdown-menu">
              <a href="json-to-csharp-sql.html" class="${currentPage === 'json-to-csharp-sql.html' ? 'active' : ''}">JSON to C# &amp; SQL</a>
              <a href="sql-formatter.html" class="${currentPage === 'sql-formatter.html' ? 'active' : ''}">SQL Formatter</a>
              <a href="csv-to-sql.html" class="${currentPage === 'csv-to-sql.html' ? 'active' : ''}">CSV to SQL INSERT</a>
              <a href="base64-jwt-tool.html" class="${currentPage === 'base64-jwt-tool.html' ? 'active' : ''}">Base64 &amp; JWT Inspector</a>
              <a href="regex-tester.html" class="${currentPage === 'regex-tester.html' ? 'active' : ''}">Regex Tester</a>
            </div>
          </div>
          <a href="about.html" class="nav-link ${currentPage === 'about.html' ? 'active' : ''}">About</a>
          <a href="contact.html" class="nav-link ${currentPage === 'contact.html' ? 'active' : ''}">Contact</a>
        </div>
      </div>
    </nav>
  `;

  const footerHTML = `
    <footer>
      <div class="footer-inner">
        <p style="margin:0;"><strong>DevShip Utility Suite</strong> &mdash; 100% Client-Side Browser Tools. No user input data is stored or sent to any server.</p>
        <div class="footer-links">
          <a href="index.html">Home</a>
          <a href="about.html">About Us</a>
          <a href="contact.html">Contact</a>
          <a href="privacy-policy.html">Privacy Policy</a>
          <a href="terms.html">Terms &amp; Conditions</a>
        </div>
        <p style="margin:0; opacity:0.7; font-size:0.82rem;">&copy; ${new Date().getFullYear()} DevShip Utility Suite. All rights reserved.</p>
      </div>
    </footer>
  `;

  document.addEventListener('DOMContentLoaded', function () {
    const navMount = document.getElementById('site-navbar');
    if (navMount) navMount.innerHTML = navHTML;

    const footerMount = document.getElementById('site-footer');
    if (footerMount) footerMount.innerHTML = footerHTML;

    const mobileBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    if (mobileBtn && navLinks) {
      mobileBtn.addEventListener('click', function () {
        navLinks.classList.toggle('open');
      });
    }

    document.querySelectorAll('.nav-dropdown-btn').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        const parent = btn.closest('.nav-dropdown');
        parent.classList.toggle('open');
      });
    });

    if (!document.getElementById('app-toast')) {
      const toast = document.createElement('div');
      toast.id = 'app-toast';
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
  });

  window.showToast = function (msg) {
    const toast = document.getElementById('app-toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(function () {
      toast.classList.remove('show');
    }, 2400);
  };

  window.copyTextToClipboard = function (text, label) {
    if (!text) {
      window.showToast('Nothing to copy yet.');
      return;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        window.showToast((label || 'Output') + ' copied to clipboard!');
      }).catch(function () {
        fallbackCopy(text, label);
      });
    } else {
      fallbackCopy(text, label);
    }
  };

  function fallbackCopy(text, label) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    window.showToast((label || 'Output') + ' copied to clipboard!');
  }
})();
