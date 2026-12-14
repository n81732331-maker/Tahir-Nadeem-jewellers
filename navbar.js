/* =========================================================
   TNJ NAVBAR — navbar.js
   Injects navbar HTML into #tnjHeader + drawer logic
========================================================= */

(function () {
  'use strict';

  var host = document.getElementById('tnjHeader');
  if (!host) return;

  /* ---------- Config ---------- */
  var CONFIG = {
    logo:    'https://certain-palevioletred-finch-70.hostingersite.com/wp-content/uploads/2026/12/cd9d85ce-6a48-4198-9460-2a5ad20f1e97.png',
    phone:   '+923131701029',
    phoneLabel: '0313 1701029',
    facebook: 'https://www.facebook.com/p/Tahir-Nadeem-Jewellers-TNJ-100057260208189',
    whatsapp: 'https://wa.me/923131701029'
  };

  /* ---------- Styles ---------- */
  var STYLES = `
  .tnj-header{
    position:sticky;top:0;z-index:1000;
    background:rgba(255,255,255,.92);
    backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);
    border-bottom:1px solid #e6e2d8;
  }
  .tnj-header .tnj-wrap{
    max-width:1240px;margin:0 auto;padding:14px 24px;
    display:grid;grid-template-columns:auto 1fr auto;align-items:center;
    gap:22px;
  }
  .tnj-logo{display:flex;align-items:center;gap:12px;text-decoration:none;}
  .tnj-logo img{height:46px;width:auto;object-fit:contain;}
  .tnj-logo .fallback{
    font-family:'Cormorant Garamond',Georgia,serif;font-size:1.5rem;color:#0b1f4b;
    line-height:1;letter-spacing:.04em;
  }
  .tnj-logo .fallback small{
    display:block;font-family:'Montserrat';font-size:8.5px;letter-spacing:.34em;
    color:#c9a44c;text-transform:uppercase;margin-top:3px;
  }
  .tnj-nav{display:flex;justify-content:center;gap:30px;}
  .tnj-nav a{
    font-size:12px;letter-spacing:.16em;text-transform:uppercase;
    color:#0b1f4b;font-weight:500;position:relative;padding:6px 0;
    transition:color .25s ease;text-decoration:none;
  }
  .tnj-nav a::after{
    content:"";position:absolute;left:0;bottom:0;height:1px;width:0;
    background:#c9a44c;transition:width .3s ease;
  }
  .tnj-nav a:hover{color:#c9a44c;}
  .tnj-nav a:hover::after{width:100%;}

  .tnj-head-cta{display:flex;align-items:center;gap:12px;}
  .tnj-head-cta .btn-call{
    display:inline-flex;align-items:center;gap:9px;
    background:#0b1f4b;color:#fff;padding:11px 18px;border-radius:999px;
    font-size:11.5px;letter-spacing:.14em;text-transform:uppercase;font-weight:500;
    transition:all .3s ease;white-space:nowrap;text-decoration:none;
  }
  .tnj-head-cta .btn-call:hover{background:#c9a44c;color:#0b1f4b;}
  .tnj-burger{
    display:none;background:none;border:1px solid #e6e2d8;border-radius:10px;
    width:44px;height:44px;align-items:center;justify-content:center;
    font-size:18px;color:#0b1f4b;cursor:pointer;
  }

  .tnj-mobile{
    position:fixed;inset:0 0 0 auto;width:min(86vw,340px);background:#fff;
    transform:translateX(100%);transition:transform .4s cubic-bezier(.22,.61,.36,1);
    z-index:1100;padding:26px 24px;overflow-y:auto;
    box-shadow:-20px 0 60px rgba(0,0,0,.18);
  }
  .tnj-mobile.open{transform:translateX(0);}
  .tnj-mobile .close{
    background:none;border:none;font-size:22px;color:#0b1f4b;
    float:right;cursor:pointer;
  }
  .tnj-mobile nav{display:flex;flex-direction:column;gap:4px;margin-top:26px;}
  .tnj-mobile nav a{
    padding:14px 0;border-bottom:1px solid #e6e2d8;
    font-size:12px;letter-spacing:.18em;text-transform:uppercase;
    color:#0b1f4b;font-weight:500;text-decoration:none;
  }
  .tnj-mobile .m-call{
    margin-top:26px;display:flex;flex-direction:column;gap:10px;
  }
  .tnj-mobile .m-call a{
    display:flex;align-items:center;gap:10px;padding:13px 16px;border-radius:10px;
    background:#0b1f4b;color:#fff;font-size:12px;letter-spacing:.1em;
    text-decoration:none;
  }
  .tnj-mobile .m-call a.wa{background:#25D366;}
  .tnj-scrim{
    position:fixed;inset:0;background:rgba(11,31,75,.5);opacity:0;visibility:hidden;
    transition:.3s ease;z-index:1090;
  }
  .tnj-scrim.show{opacity:1;visibility:visible;}

  @media (max-width:1080px){
    .tnj-nav{display:none;}
    .tnj-burger{display:inline-flex;}
    .tnj-head-cta .btn-call span{display:none;}
    .tnj-head-cta .btn-call{padding:11px 13px;}
  }
  `;

  /* ---------- Inject styles once ---------- */
  if (!document.getElementById('tnj-navbar-styles')) {
    var styleEl = document.createElement('style');
    styleEl.id = 'tnj-navbar-styles';
    styleEl.textContent = STYLES;
    document.head.appendChild(styleEl);
  }

  /* ---------- Markup ---------- */
  host.innerHTML = `
  <header class="tnj-header">
    <div class="tnj-wrap">
      <a href="#top" class="tnj-logo" aria-label="Tahir Nadeem Jewellers Home">
        <img src="${CONFIG.logo}" alt="Tahir Nadeem Jewellers"
             onerror="this.style.display='none';this.nextElementSibling.style.display='block';">
        <span class="fallback" style="display:none;">Tahir Nadeem<small>Jewellers · TNJ</small></span>
      </a>

      <nav class="tnj-nav" aria-label="Primary">
        <a href="#collections">Collections</a>
        <a href="#about">About</a>
        <a href="#exchange">Old Gold Exchange</a>
        <a href="#reviews">Reviews</a>
        <a href="#visit">Visit Us</a>
      </nav>

      <div class="tnj-head-cta">
        <a href="tel:${CONFIG.phone}" class="btn-call">
          <i class="fa-solid fa-phone"></i><span>${CONFIG.phoneLabel}</span>
        </a>
        <button class="tnj-burger" id="tnjBurger" aria-label="Open menu" aria-expanded="false">
          <i class="fa-solid fa-bars"></i>
        </button>
      </div>
    </div>
  </header>

  <div class="tnj-scrim" id="tnjScrim"></div>
  <aside class="tnj-mobile" id="tnjMobile" aria-hidden="true" aria-label="Mobile menu">
    <button class="close" id="tnjClose" aria-label="Close menu"><i class="fa-solid fa-xmark"></i></button>
    <nav>
      <a href="#collections">Collections</a>
      <a href="#about">About Us</a>
      <a href="#exchange">Old Gold Exchange</a>
      <a href="#reviews">Reviews</a>
      <a href="#visit">Visit Us</a>
      <a href="${CONFIG.facebook}" target="_blank" rel="noopener">Facebook</a>
    </nav>
    <div class="m-call">
      <a href="tel:${CONFIG.phone}"><i class="fa-solid fa-phone"></i> Call ${CONFIG.phoneLabel}</a>
      <a class="wa" href="${CONFIG.whatsapp}" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp"></i> WhatsApp Us</a>
    </div>
  </aside>
  `;

  /* ---------- Drawer logic ---------- */
  var burger   = document.getElementById('tnjBurger');
  var closeBtn = document.getElementById('tnjClose');
  var drawer   = document.getElementById('tnjMobile');
  var scrim    = document.getElementById('tnjScrim');
  if (!burger || !closeBtn || !drawer || !scrim) return;

  function openDrawer() {
    drawer.classList.add('open');
    scrim.classList.add('show');
    drawer.setAttribute('aria-hidden', 'false');
    burger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    drawer.classList.remove('open');
    scrim.classList.remove('show');
    drawer.setAttribute('aria-hidden', 'true');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  burger.addEventListener('click', openDrawer);
  closeBtn.addEventListener('click', closeDrawer);
  scrim.addEventListener('click', closeDrawer);

  drawer.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { setTimeout(closeDrawer, 100); });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drawer.classList.contains('open')) closeDrawer();
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 1080) closeDrawer();
  });
})();
