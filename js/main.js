/* ============================================================
   R. Goutham — Portfolio
   main.js — Navigation, animations, scroll effects & form
   ============================================================ */

(function () {
  'use strict';

  /* --------------------------------------------------------
     1. NAVIGATION — Scrolled state & active link highlighting
     -------------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-links a, .mobile-nav a');

  /**
   * Mark current page link as active based on pathname.
   */
  function setActiveLink() {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    navLinks.forEach(link => {
      const href = link.getAttribute('href').split('/').pop();
      link.classList.toggle('active', href === path);
    });
  }

  /**
   * Add/remove .scrolled class to navbar for shadow effect.
   */
  function onScroll() {
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
    }
  }

  if (navbar) {
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // run on load
  }

  setActiveLink();

  /* --------------------------------------------------------
     2. HAMBURGER MENU — Mobile nav toggle
     -------------------------------------------------------- */
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobile-nav');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      const isOpen = hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen);
      // Prevent body scroll when nav open
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close mobile nav when a link is clicked
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    // Close on click outside
    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target) && !mobileNav.contains(e.target)) {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  }

  /* --------------------------------------------------------
     3. SCROLL REVEAL — Intersection Observer
     -------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal, .reveal-stagger');

  if (revealEls.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target); // animate once
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach(el => revealObserver.observe(el));
  }

  /* --------------------------------------------------------
     4. CONTACT FORM — Client-side validation & feedback
     -------------------------------------------------------- */
  const contactForm = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameVal    = document.getElementById('name').value.trim();
      const emailVal   = document.getElementById('email').value.trim();
      const messageVal = document.getElementById('message').value.trim();

      // Basic validation
      if (!nameVal || !emailVal || !messageVal) {
        shakeForm();
        return;
      }

      // Email format check
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailVal)) {
        const emailField = document.getElementById('email');
        emailField.style.borderColor = '#e53e3e';
        setTimeout(() => { emailField.style.borderColor = ''; }, 2000);
        return;
      }

      // Simulate submission (no backend)
      const sendBtn = contactForm.querySelector('.btn-send');
      sendBtn.textContent = 'Sending…';
      sendBtn.disabled = true;

      setTimeout(() => {
        contactForm.reset();
        sendBtn.textContent = 'Send Message';
        sendBtn.disabled = false;

        if (formSuccess) {
          formSuccess.classList.add('show');
          setTimeout(() => formSuccess.classList.remove('show'), 4000);
        }
      }, 1200);
    });
  }

  /** Briefly shake the form to indicate error */
  function shakeForm() {
    if (!contactForm) return;
    contactForm.style.animation = 'none';
    contactForm.style.transform = 'translateX(-8px)';
    setTimeout(() => {
      contactForm.style.transform = 'translateX(8px)';
      setTimeout(() => {
        contactForm.style.transform = '';
      }, 100);
    }, 100);
  }

  /* --------------------------------------------------------
     5. TYPEWRITER EFFECT — Hero sub-title cycling (Home only)
     -------------------------------------------------------- */
  const typewriterEl = document.getElementById('typewriter');

  if (typewriterEl) {
    const phrases = [
      'Aspiring Full-Stack Developer',
      'Problem Solver',
      'Continuous Learner',
      'B.Tech CSE Student'
    ];
    let phraseIndex = 0;
    let charIndex   = 0;
    let deleting    = false;
    let paused      = false;

    function typeLoop() {
      if (paused) {
        setTimeout(typeLoop, 1500);
        paused = false;
        return;
      }

      const current = phrases[phraseIndex];

      if (!deleting) {
        typewriterEl.textContent = current.slice(0, charIndex + 1);
        charIndex++;
        if (charIndex === current.length) {
          paused    = true;
          deleting  = true;
          charIndex = current.length;
        }
      } else {
        typewriterEl.textContent = current.slice(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
          deleting     = false;
          phraseIndex  = (phraseIndex + 1) % phrases.length;
        }
      }

      setTimeout(typeLoop, deleting ? 55 : 90);
    }

    typeLoop();
  }

  /* --------------------------------------------------------
     6. SMOOTH SCROLL — Anchor links
     -------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* --------------------------------------------------------
     7. CURSOR GLOW — Subtle gold cursor trail (Desktop only)
     -------------------------------------------------------- */
  if (window.matchMedia('(pointer: fine)').matches) {
    const glow = document.createElement('div');
    glow.id = 'cursor-glow';
    glow.style.cssText = `
      position: fixed;
      width: 320px;
      height: 320px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(212,160,23,0.06) 0%, transparent 70%);
      pointer-events: none;
      z-index: 0;
      transform: translate(-50%, -50%);
      transition: left 0.15s ease, top 0.15s ease;
      mix-blend-mode: screen;
    `;
    document.body.appendChild(glow);

    document.addEventListener('mousemove', (e) => {
      glow.style.left = e.clientX + 'px';
      glow.style.top  = e.clientY + 'px';
    }, { passive: true });
  }

})();
