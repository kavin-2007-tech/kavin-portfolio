/**
 * Kavin Personal Portfolio - Interactive Script
 */
(function () {
  'use strict';

  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');
  const backToTopBtn = document.getElementById('back-to-top');
  const yearEl = document.getElementById('current-year');
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const copyEmailText = document.getElementById('copy-email-text');

  // 1. Dynamic Copyright Year
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Mobile Navigation Toggle
  function setMenuState(isOpen) {
    if (!hamburger || !navMenu) return;
    hamburger.classList.toggle('is-active', isOpen);
    navMenu.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  }

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', function () {
      const isOpen = navMenu.classList.contains('open');
      setMenuState(!isOpen);
    });

    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        setMenuState(false);
        const targetId = link.getAttribute('href');
        if (targetId && targetId.startsWith('#')) {
          const targetSection = document.querySelector(targetId);
          if (targetSection) {
            targetSection.querySelectorAll('.reveal').forEach(function (el) {
              el.classList.add('is-visible');
            });
          }
        }
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && navMenu.classList.contains('open')) {
        setMenuState(false);
        hamburger.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (
        navMenu.classList.contains('open') &&
        !navMenu.contains(event.target) &&
        !hamburger.contains(event.target)
      ) {
        setMenuState(false);
      }
    });
  }

  // 3. Scroll Effects: Navbar, Active Link & Back-to-Top Button
  function updateOnScroll() {
    const scrollY = window.scrollY || window.pageYOffset;

    if (navbar) {
      navbar.classList.toggle('scrolled', scrollY > 24);
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle('visible', scrollY > 360);
    }

    // Highlight active section in navbar
    const scrollPosition = scrollY + 140;
    sections.forEach(function (section) {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinks.forEach(function (link) {
          link.classList.toggle('active', link.getAttribute('href') === '#' + sectionId);
        });
      }
    });
  }

  window.addEventListener('scroll', updateOnScroll, { passive: true });
  updateOnScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 4. Scroll Reveal Animations
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.05,
        rootMargin: '0px',
      }
    );

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealElements.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  // 5. Copy Email Address Helper
  if (copyEmailBtn && copyEmailText) {
    copyEmailBtn.addEventListener('click', function () {
      const email = copyEmailBtn.getAttribute('data-email');
      if (!email) return;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(function () {
          copyEmailText.textContent = 'Email Copied!';
          setTimeout(function () {
            copyEmailText.textContent = 'Copy Email Address';
          }, 2200);
        });
      } else {
        window.location.href = 'mailto:' + email;
      }
    });
  }
})();
