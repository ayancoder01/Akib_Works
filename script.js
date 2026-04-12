/* ============================================================
   AKIBWORKS — OLIVE.IN STYLE JAVASCRIPT
   ============================================================ */

'use strict';

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => [...document.querySelectorAll(sel)];

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

// ============================================================
// 1. NAVBAR
// ============================================================
const navbar = $('#navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ============================================================
// 2. MOBILE MENU
// ============================================================
const hamburger  = $('#hamburger');
const mobileMenu = $('#mobileMenu');
const mobClose   = $('#mobClose');

const closeMob = () => {
  hamburger.classList.remove('active');
  mobileMenu.classList.remove('open');
  document.body.style.overflow = '';
};

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  mobileMenu.classList.toggle('open');
  document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
});

if (mobClose) mobClose.addEventListener('click', closeMob);
$$('.mob-link').forEach(l => l.addEventListener('click', closeMob));

// ============================================================
// 3. HERO ANIMATIONS
// ============================================================
const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

// Availability tag
heroTl.to('#heroTag', { opacity: 1, y: 0, duration: 0.7, delay: 0.15 });

// Headline lines — staggered
heroTl.to('.word-line', {
  opacity: 1, y: 0,
  stagger: 0.09,
  duration: 0.85,
}, '-=0.4');

// Bottom content
heroTl.to('#heroBottom', { opacity: 1, y: 0, duration: 0.65 }, '-=0.45');

// Right panel
heroTl.to('#heroRight', {
  opacity: 1, y: 0, duration: 0.9, ease: 'power2.out',
}, '-=0.6');


// ============================================================
// 4. SCROLL REVEAL
// ============================================================
$$('[data-reveal]').forEach((el, i) => {
  ScrollTrigger.create({
    trigger: el,
    start: 'top 88%',
    onEnter: () => {
      setTimeout(() => el.classList.add('revealed'), (i % 4) * 80);
    },
  });
});

// ============================================================
// 5. ANIMATED COUNTERS
// ============================================================
$$('[data-count]').forEach((counter) => {
  const target = +counter.getAttribute('data-count');
  const suffix = counter.getAttribute('data-suffix') || '';
  let started = false;

  ScrollTrigger.create({
    trigger: counter,
    start: 'top 85%',
    onEnter: () => {
      if (started) return;
      started = true;
      gsap.to({ val: 0 }, {
        val: target,
        duration: 2,
        ease: 'power2.out',
        onUpdate: function () {
          counter.textContent = Math.round(this.targets()[0].val) + suffix;
        },
      });
    },
  });
});

// ============================================================
// 6. MAGNETIC BUTTONS  
// ============================================================
$$('.magnetic').forEach((btn) => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    gsap.to(btn, { x: x * 0.2, y: y * 0.2, duration: 0.4, ease: 'power2.out' });
  });
  btn.addEventListener('mouseleave', () => {
    gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.4)' });
  });
});

// ============================================================
// 7. PORTFOLIO SHOWCASE REVEALS
// ============================================================
const modularItems = document.querySelectorAll('.modular-item');

if (modularItems.length > 0) {
  // Staggered reveal for items
  gsap.from(modularItems, {
    y: 60,
    opacity: 0,
    duration: 1,
    stagger: 0.1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.modular-grid',
      start: 'top 85%',
    }
  });
}

// ============================================================
// 8. SERVICE ITEM HOVER GSAP
// ============================================================
$$('.svc-item').forEach((item) => {
  const arrow = item.querySelector('.svc-arrow');
  item.addEventListener('mouseenter', () => {
    gsap.to(arrow, { x: 6, color: '#2D5016', duration: 0.25 });
  });
  item.addEventListener('mouseleave', () => {
    gsap.to(arrow, { x: 0, color: '#C0C0B8', duration: 0.25 });
  });
});

// ============================================================
// 9. MARQUEE PAUSE ON HOVER
// ============================================================
const marqueeInner = $('.marquee-inner');
if (marqueeInner) {
  marqueeInner.addEventListener('mouseenter', () => {
    marqueeInner.style.animationPlayState = 'paused';
  });
  marqueeInner.addEventListener('mouseleave', () => {
    marqueeInner.style.animationPlayState = 'running';
  });
}

// ============================================================
// 10. CONTACT FORM
// ============================================================
const contactForm = $('#contactForm');
const formSuccess = $('#formSuccess');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = $('#submitBtn');
    btn.textContent = 'Sending…';
    btn.disabled = true;

    setTimeout(() => {
      contactForm.reset();
      btn.textContent = 'Send Message →';
      btn.disabled = false;
      formSuccess.classList.add('visible');
      gsap.from(formSuccess, { opacity: 0, y: 10, duration: 0.4, ease: 'power2.out' });
      setTimeout(() => {
        gsap.to(formSuccess, {
          opacity: 0, duration: 0.4,
          onComplete: () => formSuccess.classList.remove('visible'),
        });
      }, 5000);
    }, 1800);
  });
}

// ============================================================
// 11. SMOOTH ANCHOR SCROLLING
// ============================================================
$$('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (!href || href === '#') return; // skip bare # links (e.g. logo)
    const target = $(href);
    if (target) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 72;
      gsap.to(window, { scrollTo: top, duration: 1, ease: 'power3.inOut' });
    }
  });
});

// ============================================================
// 12. REFRESH SCROLLTRIGGER ON RESIZE & AUTO-CLOSE MENU
// ============================================================
let rTimer;
window.addEventListener('resize', () => {
  clearTimeout(rTimer);
  rTimer = setTimeout(() => {
    ScrollTrigger.refresh();
    
    // Auto-close mobile menu if resized to desktop
    if (window.innerWidth > 768 && mobileMenu.classList.contains('open')) {
      closeMob();
    }
  }, 200);
});

// ============================================================
// 13. DARK MODE TOGGLE
// ============================================================
const themeToggle = $('#themeToggle');
const body = document.body;

// Check for saved preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  body.classList.add('dark');
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark');
    const isDark = body.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });
}
