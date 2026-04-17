/* ===========================
   LV COPIER – SCRIPT.JS
=========================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ========================================
     1. NAVBAR – Scroll Effect & Hamburger
  ======================================== */
  const navbar      = document.getElementById('navbar');
  const hamburger   = document.getElementById('hamburger');
  const navMenu     = document.getElementById('nav-menu');
  const navLinks    = document.querySelectorAll('.nav-link');
  const hasDropdown = document.querySelector('.has-dropdown');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navMenu.classList.toggle('open');
  });

  if (hasDropdown) {
    const dropdownTrigger = hasDropdown.querySelector('.nav-link');
    dropdownTrigger.addEventListener('click', (e) => {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        hasDropdown.classList.toggle('open');
      }
    });
  }

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 768) {
        hamburger.classList.remove('open');
        navMenu.classList.remove('open');
      }
    });
  });

  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    let scrollPos = window.scrollY + 100;
    sections.forEach(section => {
      if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${section.id}`) link.classList.add('active');
        });
      }
    });
  });


  /* ========================================
     2. NAVBAR PRODUCT SLIDER (dropdown)
  ======================================== */
  const prodTrack   = document.getElementById('product-track');
  const prodPrev    = document.getElementById('prod-prev');
  const prodNext    = document.getElementById('prod-next');
  const prodCards   = prodTrack ? prodTrack.querySelectorAll('.product-card') : [];
  const prodVisible = 3;
  let prodIndex = 0;

  function moveProdSlider() {
    if (!prodTrack) return;
    const cardWidth = prodTrack.querySelector('.product-card').offsetWidth + 12;
    prodTrack.style.transform = `translateX(-${prodIndex * cardWidth}px)`;
  }

  if (prodNext) {
    prodNext.addEventListener('click', () => {
      const maxIndex = prodCards.length - prodVisible;
      prodIndex = prodIndex < maxIndex ? prodIndex + 1 : 0;
      moveProdSlider();
    });
  }

  if (prodPrev) {
    prodPrev.addEventListener('click', () => {
      const maxIndex = prodCards.length - prodVisible;
      prodIndex = prodIndex > 0 ? prodIndex - 1 : maxIndex;
      moveProdSlider();
    });
  }


  /* ========================================
     3. HERO IMAGE SLIDER
  ======================================== */
  const slides     = document.querySelectorAll('.slide');
  const dots       = document.querySelectorAll('#hero-dots .dot');
  const heroPrev   = document.getElementById('hero-prev');
  const heroNext   = document.getElementById('hero-next');
  let currentSlide = 0;
  let heroTimer;

  function goToSlide(index) {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
  }

  function nextSlide() { goToSlide(currentSlide + 1); }
  function prevSlide() { goToSlide(currentSlide - 1); }

  function startHeroTimer() {
    clearInterval(heroTimer);
    heroTimer = setInterval(nextSlide, 5000);
  }

  if (heroNext) heroNext.addEventListener('click', () => { nextSlide(); startHeroTimer(); });
  if (heroPrev) heroPrev.addEventListener('click', () => { prevSlide(); startHeroTimer(); });

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => { goToSlide(i); startHeroTimer(); });
  });

  let touchStartX = 0;
  const heroSlider = document.getElementById('hero-slider');
  if (heroSlider) {
    heroSlider.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].clientX; });
    heroSlider.addEventListener('touchend', e => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) { diff > 0 ? nextSlide() : prevSlide(); startHeroTimer(); }
    });
  }

  startHeroTimer();

  /* ── Stat Counter Animation (0 to number) ── */
const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    const spanEl = entry.target.querySelector('span');
    if (!spanEl || entry.target.dataset.counted) return;
    entry.target.dataset.counted = 'true'; // run only once

    const raw       = spanEl.textContent.trim(); // "10+" or "100+" or "24/7"
    const numMatch  = raw.match(/^(\d+)/);
    if (!numMatch) return;                        // skip "24/7" — no clean count

    const target   = parseInt(numMatch[1], 10);
    const suffix   = raw.replace(/^\d+/, '');     // keeps "+" sign
    const duration = 1500;
    const start    = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased    = 1 - Math.pow(2, -10 * progress); // ease-out expo
      spanEl.textContent = Math.round(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
      else spanEl.textContent = raw; // restore exact original
    }

    requestAnimationFrame(tick);
    statObserver.unobserve(entry.target);
  });
}, { threshold: 0.7 });

document.querySelectorAll('.stat').forEach(el => statObserver.observe(el));


  /* ========================================
     4. PRODUCT SHOWCASE SLIDER (section)
  ======================================== */
  const showcaseTrack = document.getElementById('showcase-track');
  const showcasePrev  = document.getElementById('showcase-prev');
  const showcaseNext  = document.getElementById('showcase-next');
  const showcaseDots  = document.getElementById('showcase-dots');
  const showcaseCards = showcaseTrack ? showcaseTrack.querySelectorAll('.showcase-card') : [];

  let showcaseIndex   = 0;
  let showcaseVisible = getShowcaseVisible();

  function getShowcaseVisible() {
    if (window.innerWidth <= 768)  return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  }

  function buildShowcaseDots() {
    if (!showcaseDots) return;
    showcaseDots.innerHTML = '';
    const total = Math.ceil(showcaseCards.length / showcaseVisible);
    for (let i = 0; i < total; i++) {
      const dot = document.createElement('span');
      dot.classList.add('dot');
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => moveShowcase(i));
      showcaseDots.appendChild(dot);
    }
  }

  function moveShowcase(index) {
    if (!showcaseTrack) return;
    showcaseVisible = getShowcaseVisible();
    const maxIndex = Math.ceil(showcaseCards.length / showcaseVisible) - 1;
    showcaseIndex = Math.max(0, Math.min(index, maxIndex));
    const cardWidth = showcaseTrack.querySelector('.showcase-card').offsetWidth + 24;
    showcaseTrack.style.transform = `translateX(-${showcaseIndex * showcaseVisible * cardWidth}px)`;
    const allDots = showcaseDots.querySelectorAll('.dot');
    allDots.forEach((d, i) => d.classList.toggle('active', i === showcaseIndex));
  }

  if (showcaseNext) {
    showcaseNext.addEventListener('click', () => {
      const maxIndex = Math.ceil(showcaseCards.length / showcaseVisible) - 1;
      moveShowcase(showcaseIndex < maxIndex ? showcaseIndex + 1 : 0);
    });
  }

  if (showcasePrev) {
    showcasePrev.addEventListener('click', () => {
      const maxIndex = Math.ceil(showcaseCards.length / showcaseVisible) - 1;
      moveShowcase(showcaseIndex > 0 ? showcaseIndex - 1 : maxIndex);
    });
  }

  buildShowcaseDots();
  window.addEventListener('resize', () => {
    showcaseVisible = getShowcaseVisible();
    showcaseIndex   = 0;
    moveShowcase(0);
    buildShowcaseDots();
  });


  /* ========================================
     5. CONTACT FORM – "Message Sent" button
  ======================================== */
const contactForm = document.getElementById('contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', async function (e) {
    e.preventDefault();

    const btn = contactForm.querySelector('.btn');
    const originalHTML =  '<i class="animation"></i>Send Message ➤<i class="animation"></i>';  

    btn.innerHTML = 'Sending...';
    btn.disabled = true;

    const formData = new FormData(contactForm);

    try {
      const response = await fetch(contactForm.action, {
        method: 'POST',
        body: formData
      });

      const result = await response.json();

      if (result.success) {
        btn.innerHTML = 'Message Sent ✔';
        btn.style.background = '#2e7d32';

        contactForm.reset();   // ✅ THIS LINE CLEARS FORM
      } else {
        btn.innerHTML = 'Failed ❌';
      }

    } catch (error) {
      btn.innerHTML = 'Error ❌';
    }

    setTimeout(() => {
      btn.innerHTML = originalHTML;
      btn.style.background = '';
      btn.disabled = false;
    }, 1000);
  });
}

/* =============================================
   LV COPIER – SCROLL ANIMATIONS JS
   Add <script src="scroll-animations.js"></script>
   just before </body> (after script.js)
   ============================================= */

   (function () {
    'use strict';
  
    /* ── 1. Scroll Progress Bar ── */
    const bar = document.createElement('div');
    bar.id = 'scroll-progress-bar';
    document.body.prepend(bar);
  
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      const total    = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = ((scrolled / total) * 100).toFixed(2) + '%';
    }, { passive: true });
  
  
    /* ── 2. Add data-anim attributes to existing elements ── */
    function tag(selector, anim, delay) {
      document.querySelectorAll(selector).forEach((el, i) => {
        if (!el.dataset.anim) {
          el.dataset.anim = anim;
          if (delay != null) el.style.transitionDelay = (delay + i * 0.08) + 's';
        }
      });
    }
  
    // Section labels & titles
    tag('.section-tag',   'fade-up',    0);
    tag('.section-title', 'fade-up',    0.1);
  
    // About
    tag('.about-text',   'fade-right', 0);
    tag('.about-visual', 'fade-left',  0.15);
  
    // Services
    tag('.services-grid', null, null);
    document.querySelector('.services-grid') &&
      (document.querySelector('.services-grid').dataset.stagger = '');
  
    // Contact info
    document.querySelectorAll('.info-item').forEach((el, i) => {
      el.dataset.anim = 'fade-right';
      el.style.transitionDelay = (i * 0.1) + 's';
    });
  
    // Contact form
    tag('.contact-form', 'fade-left', 0.1);
  
    // Footer columns
    document.querySelectorAll('.footer-col').forEach((el, i) => {
      el.dataset.anim = 'fade-up';
      el.style.transitionDelay = (i * 0.1) + 's';
    });
    tag('.footer-brand', 'fade-up', 0);
  
  
    /* ── 3. IntersectionObserver for all animated elements ── */
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('anim-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  
    function observeAll() {
      document.querySelectorAll('[data-anim], [data-stagger]').forEach(el => observer.observe(el));
    }
    observeAll();
  
  
    /* ── 4. Stat Counter Animation ── */
    const statObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
  
        const statEl = entry.target;
        const spanEl = statEl.querySelector('span');
        if (!spanEl) return;
  
        const raw    = spanEl.textContent.trim();         // e.g. "100+" or "24/7"
        const numMatch = raw.match(/^(\d+)/);
        if (!numMatch) {
          statEl.classList.add('counting');               // just animate non-numeric
          statObserver.unobserve(statEl);
          return;
        }
  
        const targetNum = parseInt(numMatch[1], 10);
        const suffix    = raw.replace(/^\d+/, '');        // "+", " Years Experience" etc.
        const duration  = 1400;
        const start     = performance.now();
  
        statEl.classList.add('counting');
  
        function tick(now) {
          const elapsed  = now - start;
          const progress = Math.min(elapsed / duration, 1);
          // Ease out expo
          const eased    = 1 - Math.pow(2, -10 * progress);
          const current  = Math.round(eased * targetNum);
          spanEl.textContent = current + suffix;
  
          if (progress < 1) {
            requestAnimationFrame(tick);
          } else {
            spanEl.textContent = raw; // restore original
          }
        }
  
        requestAnimationFrame(tick);
        statObserver.unobserve(statEl);
      });
    }, { threshold: 0.6 });
  
    document.querySelectorAll('.stat').forEach(el => statObserver.observe(el));
  
  
    /* ── 5. Parallax on About Image ── */
    const aboutImg = document.querySelector('.about-img-wrap');
    if (aboutImg) {
      window.addEventListener('scroll', () => {
        const rect  = aboutImg.getBoundingClientRect();
        const winH  = window.innerHeight;
        if (rect.bottom < 0 || rect.top > winH) return;
        const ratio = (winH - rect.top) / (winH + rect.height);
        const shift = ((ratio - 0.5) * 40).toFixed(2);
        aboutImg.style.transform = `translateY(${shift}px)`;
      }, { passive: true });
    }
  
  
    /* ── 6. Ripple effect on all CTA buttons ── */
    function addRipple(selector) {
      document.querySelectorAll(selector).forEach(btn => {
        btn.addEventListener('click', function (e) {
          const rect   = this.getBoundingClientRect();
          const size   = Math.max(rect.width, rect.height);
          const x      = e.clientX - rect.left - size / 2;
          const y      = e.clientY - rect.top  - size / 2;
          const ripple = document.createElement('span');
          ripple.className   = 'btn-ripple';
          ripple.style.cssText = `width:${size}px;height:${size}px;left:${x}px;top:${y}px;`;
          this.appendChild(ripple);
          setTimeout(() => ripple.remove(), 700);
        });
      });
    }
    addRipple('.hero-btn');
    addRipple('.prod-btn');
    addRipple('.btn');
    addRipple('.float-btn');
  
  
    /* ── 7. Navbar hide/show on scroll direction ── */
    let lastScrollY  = 0;
    let ticking      = false;
    const navbar     = document.getElementById('navbar');
  
    window.addEventListener('scroll', () => {
      if (ticking) return;
      requestAnimationFrame(() => {
        const currentY = window.scrollY;
        if (currentY < 100) {
          navbar && (navbar.style.transform = 'translateY(0)');
        } else if (currentY > lastScrollY + 5) {
          // Scrolling down — hide navbar
          navbar && (navbar.style.transform = 'translateY(-100%)');
        } else if (currentY < lastScrollY - 5) {
          // Scrolling up — show navbar
          navbar && (navbar.style.transform = 'translateY(0)');
        }
        lastScrollY = currentY;
        ticking     = false;
      });
      ticking = true;
    }, { passive: true });
  
    if (navbar) {
      navbar.style.transition = 'transform 0.38s cubic-bezier(0.22,1,0.36,1), background 0.3s ease, box-shadow 0.3s ease';
    }
  
  
    /* ── 8. Service cards – stagger re-trigger for grid ── */
    // Remove old opacity:0 set by script.js on service cards
    // (script.js already handles these, we just enhance the timing)
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach((card, i) => {
      card.style.transitionDelay = `${i * 0.08}s`;
    });
  
  
    /* ── 9. Smooth section highlight in nav on scroll ── */
    // (already handled in script.js – we add a smooth slide animation to the active indicator)
    const navLinkEls = document.querySelectorAll('.nav-link');
    navLinkEls.forEach(link => {
      link.addEventListener('mouseenter', function () {
        if (!this.classList.contains('active')) {
          this.style.transition = 'color 0.2s ease, opacity 0.2s ease';
        }
      });
    });
  
  
    /* ── 10. Products showcase – auto-slide every 4s ── */
    let autoSlideTimer;
    const showcaseNext = document.getElementById('showcase-next');
  
    function startAutoSlide() {
      clearInterval(autoSlideTimer);
      autoSlideTimer = setInterval(() => {
        if (showcaseNext) showcaseNext.click();
      }, 4000);
    }
  
    // Pause on hover
    const showcaseWrapper = document.querySelector('.showcase-wrapper');
    if (showcaseWrapper && showcaseNext) {
      startAutoSlide();
      showcaseWrapper.addEventListener('mouseenter', () => clearInterval(autoSlideTimer));
      showcaseWrapper.addEventListener('mouseleave', startAutoSlide);
    }
  
  })();



  /* ========================================
     7. SMOOTH SCROLL for anchor links
  ======================================== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY - 75;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

});


/* ========================================
   FLOATING BUTTONS – Tooltip Logic
======================================== */
(function () {
  const btnWA   = document.getElementById('btnWA');
  const btnCall = document.getElementById('btnCall');
  const tipWA   = document.getElementById('tooltipWA');
  const tipCall = document.getElementById('tooltipCall');

  function showTip(tip) { tip.style.opacity = '1'; tip.style.transform = 'translateX(0)'; }
  function hideTip(tip) { tip.style.opacity = '0'; tip.style.transform = 'translateX(8px)'; }

  if (btnWA && tipWA) {
    btnWA.addEventListener('mouseenter', () => showTip(tipWA));
    btnWA.addEventListener('mouseleave', () => hideTip(tipWA));
    btnWA.addEventListener('focus',      () => showTip(tipWA));
    btnWA.addEventListener('blur',       () => hideTip(tipWA));
  }
  if (btnCall && tipCall) {
    btnCall.addEventListener('mouseenter', () => showTip(tipCall));
    btnCall.addEventListener('mouseleave', () => hideTip(tipCall));
    btnCall.addEventListener('focus',      () => showTip(tipCall));
    btnCall.addEventListener('blur',       () => hideTip(tipCall));
  }
})();


/* ========================================
   SOCIAL ICONS – Click Ripple & Entrance
======================================== */
(function () {
  const socialLinks = {
    'btn-fb': 'https://www.facebook.com/share/1Ag5qktgsA/',
    'btn-ig': 'https://www.instagram.com/lv_copier?igsh=MXJ6d2oxdGhqdWNpcw==',
    'btn-yt': 'https://youtube.com/@kannancopier7883?si=tYweWt92yKWaTJmz',
    'btn-x' : 'https://x.com/YourHandle',
  };

  Object.entries(socialLinks).forEach(([id, url]) => {
    const el = document.getElementById(id);
    if (el) el.href = url;
  });

  document.querySelectorAll('.social-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      const ripple = document.createElement('span');
      ripple.style.cssText = `
        position:absolute; border-radius:50%;
        background:rgba(255,255,255,0.35);
        width:100%; height:100%;
        top:0; left:0;
        transform:scale(0);
        animation:rippleClick 0.5s ease forwards;
        pointer-events:none; z-index:3;
      `;
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 500);
    });
  });

  const styleEl = document.createElement('style');
  styleEl.textContent = `@keyframes rippleClick { to { transform:scale(2.5); opacity:0; } }`;
  document.head.appendChild(styleEl);

  const socialRow = document.querySelector('.social-icons');
  if (socialRow && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          document.querySelectorAll('.social-btn').forEach((btn, i) => {
            btn.style.animation = 'none';
            void btn.offsetWidth;
            btn.style.animation      = '';
            btn.style.animationDelay = `${i * 0.08}s`;
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    observer.observe(socialRow);
  }
})();