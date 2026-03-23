/* ===== CLINICA DENTAL BARCO — script.js ===== */

(function () {
  'use strict';

  /* ── Navbar scroll state ── */
  const navbar = document.getElementById('navbar');

  function updateNavbar() {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
      navbar.classList.remove('transparent');
    } else {
      navbar.classList.remove('scrolled');
      navbar.classList.add('transparent');
    }
  }
  updateNavbar();
  window.addEventListener('scroll', updateNavbar, { passive: true });


  /* ── Mobile menu ── */
  const burger       = document.getElementById('burger');
  const mobilePanel  = document.getElementById('mobilePanel');
  const mobileOverlay= document.getElementById('mobileOverlay');
  const panelClose   = document.getElementById('panelClose');
  const panelLinks   = document.querySelectorAll('.panel-link, .panel-cta-alt');

  function openMenu() {
    mobilePanel.classList.add('open');
    mobileOverlay.classList.add('active');
    burger.classList.add('open');
    burger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    mobilePanel.classList.remove('open');
    mobileOverlay.classList.remove('active');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  burger.addEventListener('click', function () {
    if (mobilePanel.classList.contains('open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  panelClose.addEventListener('click', closeMenu);
  mobileOverlay.addEventListener('click', closeMenu);

  panelLinks.forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  // Close on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mobilePanel.classList.contains('open')) {
      closeMenu();
    }
  });


  /* ── Scroll reveal ── */
  const revealEls = document.querySelectorAll(
    '.service-card, .trust-card, .testimonial-card, .about-card-secondary, .contact-block'
  );

  revealEls.forEach(function (el) {
    el.classList.add('reveal');
  });

  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach(function (el) {
    revealObserver.observe(el);
  });


  /* ── Smooth scroll for all anchor links ── */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const navH = navbar.offsetHeight;
        const top = target.getBoundingClientRect().top + window.scrollY - navH - 12;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });


  /* ── Active nav link highlight on scroll ── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function setActiveLink() {
    const scrollPos = window.scrollY + navbar.offsetHeight + 60;
    sections.forEach(function (section) {
      const top    = section.offsetTop;
      const bottom = top + section.offsetHeight;
      if (scrollPos >= top && scrollPos < bottom) {
        navLinks.forEach(function (link) {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + section.id) {
            link.classList.add('active');
          }
        });
      }
    });
  }
  window.addEventListener('scroll', setActiveLink, { passive: true });


  /* ── Hero scroll arrow ── */
  const heroScroll = document.querySelector('.hero-scroll');
  if (heroScroll) {
    heroScroll.addEventListener('click', function () {
      const next = document.getElementById('sobre-nosotros');
      if (next) next.scrollIntoView({ behavior: 'smooth' });
    });
    heroScroll.style.cursor = 'pointer';
  }

})();
