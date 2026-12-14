/* =========================================================
   TNJ NAVBAR — navbar.js
   Mobile drawer open/close logic
========================================================= */

(function () {
  'use strict';

  const burger   = document.getElementById('tnjBurger');
  const drawer   = document.getElementById('tnjMobile');
  const overlay  = document.getElementById('tnjOverlay');
  const closeBtn = document.getElementById('tnjClose');

  /* Agar page par navbar elements maujood nahi to chup-chaap ruk jao */
  if (!burger || !drawer || !overlay || !closeBtn) return;

  const DESKTOP_BREAKPOINT = 1180; // CSS media query se match karta hai

  /* ---------- Open ---------- */
  function openMenu() {
    drawer.classList.add('open');
    overlay.classList.add('active');
    burger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  /* ---------- Close ---------- */
  function closeMenu() {
    drawer.classList.remove('open');
    overlay.classList.remove('active');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  /* ---------- Toggle ---------- */
  function toggleMenu() {
    drawer.classList.contains('open') ? closeMenu() : openMenu();
  }

  /* ---------- Events ---------- */
  burger.addEventListener('click', toggleMenu);
  closeBtn.addEventListener('click', closeMenu);
  overlay.addEventListener('click', closeMenu);

  /* Drawer ke andar kisi bhi link par click se menu band */
  drawer.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  /* Escape key se band */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      closeMenu();
    }
  });

  /* Desktop par resize hone par band */
  window.addEventListener('resize', function () {
    if (window.innerWidth > DESKTOP_BREAKPOINT) {
      closeMenu();
    }
  });

  /* Focus trap (accessibility) — jab drawer open ho */
  drawer.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab' || !drawer.classList.contains('open')) return;

    const focusable = drawer.querySelectorAll(
      'a[href], button:not([disabled])'
    );
    if (!focusable.length) return;

    const first = focusable[0];
    const last  = focusable[focusable.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  /* Menu open hone par pehle focusable element par focus */
  burger.addEventListener('click', function () {
    if (drawer.classList.contains('open')) {
      setTimeout(function () {
        const firstLink = drawer.querySelector('a, button');
        if (firstLink) firstLink.focus();
      }, 400); // transition ke baad
    }
  });

})();
