/* =========================================================
   TNJ FOOTER — footer.js
   Navy + Gold theme
   - Footer markup inject karta hai (agar page par #tnjFooter nahi hai)
   - Current year auto-update
   - Back-to-top button
========================================================= */

(function () {
  'use strict';

  /* ---------- Config ---------- */
  const CONFIG = {
    brand:      'Tahir Nadeem Jewellers',
    tagline:    'Chakwal\'s House of Gold & Diamonds',
    phone:      '+923001234567',
    phoneLabel: '+92 300 1234567',
    whatsapp:   '923001234567',
    email:      'info@tnjewellers.com',
    address:    'Sarafa Bazar, Chakwal, Punjab, Pakistan',
    hours:      'Mon – Sat: 10:00 AM – 9:00 PM',
    mapUrl:     'https://maps.google.com/?q=Sarafa+Bazar+Chakwal',
    since:      1995
  };

  /* =========================================================
     STYLES — inject once
  ========================================================= */
  const STYLES = `
  .tnj-footer{
    --navy:#021530;
    --navy-2:#000c20;
    --gold:#d9a441;
    --gold-2:#f6cf72;
    --gold-soft:#f8e3ae;
    --line:rgba(217,164,65,.22);
    background:var(--navy);
    color:var(--gold-soft);
    font-family:'Montserrat',system-ui,-apple-system,sans-serif;
    font-size:13px;
    line-height:1.7;
    margin-top:0;
    position:relative;
    overflow:hidden;
  }
  .tnj-footer *{box-sizing:border-box;}
  .tnj-footer a{color:var(--gold-soft);text-decoration:none;transition:color .25s ease;}
  .tnj-footer a:hover{color:var(--gold-2);}

  .tnj-footer::before{
    content:"";
    position:absolute;inset:0;
    background:
      radial-gradient(circle at 15% 0%, rgba(217,164,65,.10), transparent 45%),
      radial-gradient(circle at 85% 100%, rgba(217,164,65,.08), transparent 45%);
    pointer-events:none;
  }

  .tnj-footer-wrap{
    max-width:1240px;margin:0 auto;padding:0 24px;
    position:relative;z-index:1;
  }

  /* ---------- Top strip ---------- */
  .tnj-footer-top{
    border-bottom:1px solid var(--line);
    padding:26px 0;
    display:flex;align-items:center;justify-content:space-between;
    gap:20px;flex-wrap:wrap;
  }
  .tnj-footer-brand{
    font-family:'Cormorant Garamond',Georgia,serif;
    font-size:1.8rem;line-height:1;letter-spacing:.03em;
    color:var(--gold-2);
  }
  .tnj-footer-brand small{
    display:block;
    font-family:'Montserrat',sans-serif;
    font-size:9px;letter-spacing:.36em;text-transform:uppercase;
    color:var(--gold);margin-top:6px;font-weight:500;
  }
  .tnj-footer-social{display:flex;gap:10px;}
  .tnj-footer-social a{
    width:38px;height:38px;border-radius:50%;
    display:inline-flex;align-items:center;justify-content:center;
    border:1px solid var(--line);
    color:var(--gold-soft);font-size:14px;
    transition:all .3s ease;
  }
  .tnj-footer-social a:hover{
    background:linear-gradient(135deg,#f8da8a,#d9a441 55%,#b67a1e);
    color:var(--navy);border-color:transparent;
    transform:translateY(-2px);
  }

  /* ---------- Grid ---------- */
  .tnj-footer-grid{
    display:grid;
    grid-template-columns:1.4fr 1fr 1fr 1.3fr;
    gap:40px;
    padding:48px 0 40px;
  }

  .tnj-footer-col h4{
    font-family:'Cormorant Garamond',Georgia,serif;
    font-size:1.25rem;font-weight:500;letter-spacing:.02em;
    color:var(--gold-2);
    margin:0 0 18px;
    position:relative;padding-bottom:12px;
  }
  .tnj-footer-col h4::after{
    content:"";position:absolute;left:0;bottom:0;
    width:34px;height:1px;background:var(--gold);
  }

  .tnj-footer-about p{
    color:rgba(248,227,174,.78);
    margin:0 0 16px;font-size:12.5px;
  }
  .tnj-footer-badge{
    display:inline-flex;align-items:center;gap:8px;
    font-size:10.5px;letter-spacing:.18em;text-transform:uppercase;
    color:var(--gold);border:1px solid var(--line);
    padding:7px 12px;border-radius:999px;
  }

  /* ---------- Link list ---------- */
  .tnj-footer-links{list-style:none;margin:0;padding:0;}
  .tnj-footer-links li{margin-bottom:10px;}
  .tnj-footer-links a{
    display:inline-flex;align-items:center;gap:8px;
    font-size:12.5px;color:rgba(248,227,174,.82);
  }
  .tnj-footer-links a::before{
    content:"";width:0;height:1px;background:var(--gold);
    transition:width .3s ease;
  }
  .tnj-footer-links a:hover{color:var(--gold-2);}
  .tnj-footer-links a:hover::before{width:14px;}

  /* ---------- Contact ---------- */
  .tnj-footer-contact{list-style:none;margin:0;padding:0;}
  .tnj-footer-contact li{
    display:flex;gap:12px;align-items:flex-start;
    margin-bottom:14px;font-size:12.5px;
    color:rgba(248,227,174,.82);
  }
  .tnj-footer-contact i{
    color:var(--gold);font-size:13px;margin-top:3px;flex:none;
  }

  /* ---------- Bottom bar ---------- */
  .tnj-footer-bottom{
    border-top:1px solid var(--line);
    padding:18px 0;
    display:flex;align-items:center;justify-content:space-between;
    gap:14px;flex-wrap:wrap;
    font-size:11.5px;letter-spacing:.05em;
    color:rgba(248,227,174,.65);
  }
  .tnj-footer-bottom a{color:var(--gold-soft);}
  .tnj-footer-bottom a:hover{color:var(--gold-2);}

  /* ---------- Back to top ---------- */
  .tnj-top-btn{
    position:fixed;right:22px;bottom:22px;
    width:46px;height:46px;border-radius:50%;
    background:linear-gradient(135deg,#f8da8a,#d9a441 55%,#b67a1e);
    color:var(--navy);border:none;cursor:pointer;
    display:inline-flex;align-items:center;justify-content:center;
    font-size:15px;
    box-shadow:0 10px 26px rgba(1,19,46,.35);
    opacity:0;visibility:hidden;transform:translateY(12px);
    transition:all .35s ease;
    z-index:900;
  }
  .tnj-top-btn.show{opacity:1;visibility:visible;transform:translateY(0);}
  .tnj-top-btn:hover{filter:brightness(1.12);transform:translateY(-2px);}

  /* ---------- Responsive ---------- */
  @media (max-width:1024px){
    .tnj-footer-grid{grid-template-columns:1fr 1fr;gap:34px;}
  }
  @media (max-width:640px){
    .tnj-footer-grid{grid-template-columns:1fr;gap:30px;padding:38px 0 30px;}
    .tnj-footer-top{flex-direction:column;align-items:flex-start;gap:18px;}
    .tnj-footer-bottom{flex-direction:column;align-items:flex-start;text-align:left;}
    .tnj-footer-brand{font-size:1.55rem;}
  }
  `;

  function injectStyles() {
    if (document.getElementById('tnj-footer-styles')) return;
    const style = document.createElement('style');
    style.id = 'tnj-footer-styles';
    style.textContent = STYLES;
    document.head.appendChild(style);
  }

  /* =========================================================
     MARKUP
  ========================================================= */
  function buildFooterHTML() {
    const year = new Date().getFullYear();
    const waLink = 'https://wa.me/' + CONFIG.whatsapp;

    return `
    <footer class="tnj-footer" role="contentinfo">
      <div class="tnj-footer-wrap">

        <!-- Top strip -->
        <div class="tnj-footer-top">
          <div class="tnj-footer-brand">
            ${CONFIG.brand}
            <small>Since ${CONFIG.since}</small>
          </div>
          <div class="tnj-footer-social" aria-label="Social media">
            <a href="#" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
            <a href="#" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
            <a href="${waLink}" aria-label="WhatsApp" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp"></i></a>
            <a href="#" aria-label="TikTok"><i class="fa-brands fa-tiktok"></i></a>
          </div>
        </div>

        <!-- Grid -->
        <div class="tnj-footer-grid">

          <!-- About -->
          <div class="tnj-footer-col tnj-footer-about">
            <h4>Our Story</h4>
            <p>${CONFIG.tagline}. For over ${year - CONFIG.since} years we have crafted
            21K &amp; 22K gold, certified diamonds and bespoke bridal sets for the families of Chakwal.</p>
            <span class="tnj-footer-badge">
              <i class="fa-solid fa-shield-halved"></i> Hallmark Certified
            </span>
          </div>

          <!-- Links -->
          <div class="tnj-footer-col">
            <h4>Explore</h4>
            <ul class="tnj-footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#collections">Collections</a></li>
              <li><a href="#bridal">Bridal</a></li>
              <li><a href="#diamond">Diamonds</a></li>
              <li><a href="#exchange">Old Gold Exchange</a></li>
            </ul>
          </div>

          <!-- Services -->
          <div class="tnj-footer-col">
            <h4>Services</h4>
            <ul class="tnj-footer-links">
              <li><a href="#exchange">Old Gold Exchange</a></li>
              <li><a href="#custom">Custom Design</a></li>
              <li><a href="#repair">Jewellery Repair</a></li>
              <li><a href="#valuation">Gold Valuation</a></li>
              <li><a href="#contact">Book an Appointment</a></li>
            </ul>
          </div>

          <!-- Contact -->
          <div class="tnj-footer-col">
            <h4>Visit Us</h4>
            <ul class="tnj-footer-contact">
              <li>
                <i class="fa-solid fa-location-dot"></i>
                <span>${CONFIG.address}</span>
              </li>
              <li>
                <i class="fa-solid fa-phone"></i>
                <a href="tel:${CONFIG.phone}">${CONFIG.phoneLabel}</a>
              </li>
              <li>
                <i class="fa-brands fa-whatsapp"></i>
                <a href="${waLink}" target="_blank" rel="noopener">WhatsApp Us</a>
              </li>
              <li>
                <i class="fa-solid fa-envelope"></i>
                <a href="mailto:${CONFIG.email}">${CONFIG.email}</a>
              </li>
              <li>
                <i class="fa-regular fa-clock"></i>
                <span>${CONFIG.hours}</span>
              </li>
            </ul>
          </div>

        </div>

        <!-- Bottom -->
        <div class="tnj-footer-bottom">
          <div>&copy; ${year} ${CONFIG.brand}. All rights reserved.</div>
          <div>
            <a href="#privacy">Privacy Policy</a> &nbsp;·&nbsp;
            <a href="#terms">Terms</a>
          </div>
        </div>

      </div>
    </footer>

    <button class="tnj-top-btn" id="tnjTopBtn" aria-label="Back to top">
      <i class="fa-solid fa-arrow-up"></i>
    </button>
    `;
  }

  /* =========================================================
     INIT
  ========================================================= */
  function init() {
    injectStyles();

    /* Footer inject karo agar page par #tnjFooter nahi hai */
    if (!document.getElementById('tnjFooter')) {
      const holder = document.createElement('div');
      holder.id = 'tnjFooter';
      holder.innerHTML = buildFooterHTML();
      document.body.appendChild(holder);
    }

    /* Back to top */
    const topBtn = document.getElementById('tnjTopBtn');
    if (topBtn) {
      const onScroll = function () {
        if (window.scrollY > 400) topBtn.classList.add('show');
        else topBtn.classList.remove('show');
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();

      topBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  /* DOM ready hone par chalao */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
