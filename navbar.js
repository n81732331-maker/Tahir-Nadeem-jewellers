/* =========================================================
   TNJ NAVBAR - navbar.js
   Injects navbar HTML into #tnjHeader + drawer logic
   Theme: Logo navy + gold
========================================================= */

(function () {
  'use strict';

  var host = document.getElementById('tnjHeader');
  if (!host) {
    host = document.createElement('div');
    host.id = 'tnjHeader';
    document.body.insertBefore(host, document.body.firstChild);
  }
  host.style.display = 'contents';

  /* ---------- Config ---------- */
  var CONFIG = {
    logo:       'https://ambassadorexecutive.online/wp-content/uploads/2026/12/logo.jpeg',
    phone:      '+923131701029',
    phoneLabel: '0313 1701029',
    facebook:   'https://www.facebook.com/p/Tahir-Nadeem-Jewellers-TNJ-100057260208189',
    whatsapp:   'https://wa.me/923131701029'
  };

  /* ---------- Styles ---------- */
  var STYLES = `
  :root{
    --tnj-navy:#0b1f4b;
    --tnj-navy-deep:#071433;
    --tnj-gold:#c9a44c;
    --tnj-gold-light:#e2c47a;
  }
  .tnj-header{
    position:sticky;top:0;z-index:1000;
    background:linear-gradient(180deg,#0e2556 0%,#0b1f4b 55%,#081738 100%);
    box-shadow:0 6px 24px rgba(3,10,30,.35);
    transition:box-shadow .3s ease;
  }
  .tnj-header::after{
    content:"";position:absolute;left:0;right:0;bottom:0;height:1px;
    background:linear-gradient(90deg,transparent,var(--tnj-gold) 20%,var(--tnj-gold-light) 50%,var(--tnj-gold) 80%,transparent);
  }
  .tnj-header .tnj-wrap{
    max-width:1280px;margin:0 auto;padding:10px 28px;
    display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:28px;
    transition:padding .3s ease;
  }
  .tnj-header.scrolled .tnj-wrap{padding:6px 28px;}

  /* Logo */
  .tnj-logo{display:flex;align-items:center;text-decoration:none;}
  .tnj-logo img{
    height:62px;width:auto;object-fit:contain;display:block;
    border-radius:8px;
    border:1px solid rgba(201,164,76,.75);
    box-shadow:0 0 0 3px rgba(201,164,76,.12),0 6px 16px rgba(0,0,0,.35);
    transition:height .3s ease,transform .3s ease;
  }
  .tnj-header.scrolled .tnj-logo img{height:50px;}
  .tnj-logo:hover img{transform:scale(1.03);}
  .tnj-logo .fallback{
    font-family:'Cormorant Garamond',Georgia,serif;font-size:1.6rem;
    color:var(--tnj-gold-light);line-height:1;letter-spacing:.04em;
  }

  /* Nav */
  .tnj-nav{display:flex;justify-content:center;align-items:center;gap:34px;}
  .tnj-nav a{
    position:relative;
    font-family:'Montserrat',sans-serif;
    font-size:12px;letter-spacing:.18em;text-transform:uppercase;
    color:#f4efe2;font-weight:500;padding:8px 0;text-decoration:none;
    transition:color .25s ease;
  }
  .tnj-nav a::after{
    content:"";position:absolute;left:50%;bottom:0;height:1px;width:0;
    background:var(--tnj-gold);transform:translateX(-50%);
    transition:width .3s ease;
  }
  .tnj-nav a:hover,.tnj-nav a.active{color:var(--tnj-gold-light);}
  .tnj-nav a:hover::after,.tnj-nav a.active::after{width:100%;}

  /* CTA */
  .tnj-head-cta{display:flex;align-items:center;gap:12px;}
  .tnj-head-cta .btn-call{
    display:inline-flex;align-items:center;gap:9px;
    background:linear-gradient(135deg,#e2c47a 0%,#c9a44c 55%,#b38b33 100%);
    color:var(--tnj-navy);padding:12px 20px;border-radius:999px;
    font-family:'Montserrat',sans-serif;
    font-size:11.5px;letter-spacing:.14em;font-weight:600;
    white-space:nowrap;text-decoration:none;
    box-shadow:0 4px 14px rgba(201,164,76,.3);
    transition:transform .25s ease,box-shadow .25s ease;
  }
  .tnj-head-cta .btn-call:hover{
    transform:translateY(-1px);
    box-shadow:0 8px 20px rgba(201,164,76,.45);
    color:var(--tnj-navy);
  }
  .tnj-burger{
    display:none;background:rgba(201,164,76,.08);
    border:1px solid rgba(201,164,76,.6);border-radius:10px;
    width:44px;height:44px;align-items:center;justify-content:center;
    font-size:18px;color:var(--tnj-gold-light);cursor:pointer;
    transition:background .25s ease;
  }
  .tnj-burger:hover{background:rgba(201,164,76,.2);}

  /* Mobile drawer */
  .tnj-mobile{
    position:fixed;top:0;right:0;bottom:0;width:min(86vw,340px);
    background:linear-gradient(180deg,#0e2556 0%,#071433 100%);
    border-left:1px solid rgba(201,164,76,.5);
    transform:translateX(100%);visibility:hidden;
    transition:transform .4s ease,visibility .4s;
    z-index:1100;padding:24px;overflow-y:auto;
  }
  .tnj-mobile.open{transform:translateX(0);visibility:visible;box-shadow:-20px 0 60px rgba(0,0,0,.45);}
  .tnj-mobile .m-logo{
    height:56px;width:auto;border-radius:8px;
    border:1px solid rgba(201,164,76,.7);display:block;
  }
  .tnj-mobile .close{
    background:none;border:1px solid rgba(201,164,76,.5);border-radius:50%;
    width:38px;height:38px;font-size:16px;color:var(--tnj-gold-light);
    float:right;cursor:pointer;
  }
  .tnj-mobile nav{display:flex;flex-direction:column;clear:both;padding-top:22px;}
  .tnj-mobile nav a{
    padding:15px 0;border-bottom:1px solid rgba(201,164,76,.22);
    font-family:'Montserrat',sans-serif;
    font-size:12px;letter-spacing:.2em;text-transform:uppercase;
    color:#f4efe2;font-weight:500;text-decoration:none;
    transition:color .25s ease,padding-left .25s ease;
  }
  .tnj-mobile nav a:hover{color:var(--tnj-gold-light);padding-left:8px;}
  .tnj-mobile .m-call{margin-top:28px;display:flex;flex-direction:column;gap:10px;}
  .tnj-mobile .m-call a{
    display:flex;align-items:center;justify-content:center;gap:10px;
    padding:14px 16px;border-radius:999px;
    background:linear-gradient(135deg,#e2c47a,#c9a44c);
    color:var(--tnj-navy);font-size:12px;font-weight:600;letter-spacing:.08em;
    text-decoration:none;
  }
  .tnj-mobile .m-call a.wa{background:#25D366;color:#fff;}
  .tnj-scrim{
    position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(3,10,30,.65);
    opacity:0;visibility:hidden;transition:.3s ease;z-index:1090;
  }
  .tnj-scrim.show{opacity:1;visibility:visible;}

  #about,#collections,#exchange,#reviews,#visit{scroll-margin-top:90px;}

  @media (max-width:1080px){
    .tnj-nav{display:none;}
    .tnj-burger{display:inline-flex;}
    .tnj-header .tnj-wrap{grid-template-columns:1fr auto;padding:8px 18px;}
    .tnj-logo img{height:52px;}
    .tnj-header.scrolled .tnj-logo img{height:46px;}
    .tnj-head-cta .btn-call span{display:none;}
    .tnj-head-cta .btn-call{padding:12px 14px;}
  }
  `;

  if (!document.getElementById('tnj-navbar-styles')) {
    var styleEl = document.createElement('style');
    styleEl.id = 'tnj-navbar-styles';
    styleEl.textContent = STYLES;
    document.head.appendChild(styleEl);
  }

  /* ---------- Markup ---------- */
  var LINKS = `
    <a href="#collections">Collections</a>
    <a href="#about">About</a>
    <a href="#exchange">Old Gold Exchange</a>
    <a href="#reviews">Reviews</a>
    <a href="#visit">Visit Us</a>`;

  host.innerHTML = `
  <header class="tnj-header" id="tnjHeaderBar">
    <div class="tnj-wrap">
      <a href="#top" class="tnj-logo" aria-label="Tahir Nadeem Jewellers Home">
        <img src="${CONFIG.logo}" alt="Tahir Nadeem Jewellers"
             onerror="this.style.display='none';this.nextElementSibling.style.display='block';">
        <span class="fallback" style="display:none;">Tahir Nadeem Jewellers</span>
      </a>
      <nav class="tnj-nav" aria-label="Primary">${LINKS}</nav>
      <div class="tnj-head-cta">
        <a href="tel:${CONFIG.phone}" class="btn-call" aria-label="Call us">
          <i class="fa-solid fa-phone"></i><span>${CONFIG.phoneLabel}</span>
        </a>
        <button type="button" class="tnj-burger" id="tnjBurger" aria-label="Open menu" aria-expanded="false">
          <i class="fa-solid fa-bars"></i>
        </button>
      </div>
    </div>
  </header>

  <div class="tnj-scrim" id="tnjScrim"></div>
  <aside class="tnj-mobile" id="tnjMobile" aria-label="Mobile menu">
    <button type="button" class="close" id="tnjClose" aria-label="Close menu"><i class="fa-solid fa-xmark"></i></button>
    <img class="m-logo" src="${CONFIG.logo}" alt="Tahir Nadeem Jewellers" onerror="this.style.display='none';">
    <nav>${LINKS}
      <a href="${CONFIG.facebook}" target="_blank" rel="noopener">Facebook</a>
    </nav>
    <div class="m-call">
      <a href="tel:${CONFIG.phone}"><i class="fa-solid fa-phone"></i> Call ${CONFIG.phoneLabel}</a>
      <a class="wa" href="${CONFIG.whatsapp}" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp"></i> WhatsApp Us</a>
    </div>
  </aside>
  `;

  /* ---------- Drawer logic ---------- */
  var burger = document.getElementById('tnjBurger');
  var drawer = document.getElementById('tnjMobile');
  var scrim  = document.getElementById('tnjScrim');
  var bar    = document.getElementById('tnjHeaderBar');

  function setDrawer(open) {
    drawer.classList.toggle('open', open);
    scrim.classList.toggle('show', open);
    burger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  burger.addEventListener('click', function () { setDrawer(true); });
  document.getElementById('tnjClose').addEventListener('click', function () { setDrawer(false); });
  scrim.addEventListener('click', function () { setDrawer(false); });

  drawer.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { setDrawer(false); });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setDrawer(false);
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 1080 && drawer.classList.contains('open')) setDrawer(false);
  });

  /* ---------- Logo "top" link ---------- */
  document.querySelector('.tnj-logo').addEventListener('click', function (e) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Shrink on scroll ---------- */
  function onScroll() {
    bar.classList.toggle('scrolled', window.scrollY > 40);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Active link highlight ---------- */
  var navLinks = document.querySelectorAll('.tnj-nav a');
  var sections = [];
  navLinks.forEach(function (a) {
    var s = document.querySelector(a.getAttribute('href'));
    if (s) sections.push({ link: a, el: s });
  });
  if ('IntersectionObserver' in window && sections.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          navLinks.forEach(function (l) { l.classList.remove('active'); });
          sections.forEach(function (s) {
            if (s.el === en.target) s.link.classList.add('active');
          });
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(function (s) { io.observe(s.el); });
  }
})();
