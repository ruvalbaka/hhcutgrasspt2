/* ============================================
   Main JS — GSAP ScrollTrigger Animations
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  // --- Register GSAP Plugins ---
  gsap.registerPlugin(ScrollTrigger);

  // --- Check reduced motion preference ---
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion) {
    initAnimations();
  }

  initNavigation();
  initMobileMenu();
  initCountUp();
  initTestimonialScroll();
});

/* =========================
   Navigation
   ========================= */
function initNavigation() {
  const nav = document.querySelector('.nav');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;

    if (currentScroll > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
  }, { passive: true });
}

/* =========================
   Mobile Menu
   ========================= */
function initMobileMenu() {
  const hamburger = document.querySelector('.nav__hamburger');
  const mobileNav = document.querySelector('.nav__mobile');

  if (!hamburger || !mobileNav) return;

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileNav.classList.toggle('active');
    document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
  });

  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileNav.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
}

/* =========================
   GSAP Animations
   ========================= */
function initAnimations() {
  // Hero staggered reveal
  const heroTimeline = gsap.timeline({ delay: 0.3 });

  heroTimeline
    .from('.hero__label', {
      opacity: 0,
      y: 30,
      duration: 0.6,
      ease: 'power3.out'
    })
    .from('.hero h1', {
      opacity: 0,
      y: 50,
      duration: 0.8,
      ease: 'power3.out'
    }, '-=0.3')
    .from('.hero__subtitle', {
      opacity: 0,
      y: 30,
      duration: 0.6,
      ease: 'power3.out'
    }, '-=0.4')
    .from('.hero__ctas', {
      opacity: 0,
      y: 30,
      duration: 0.6,
      ease: 'power3.out'
    }, '-=0.3')
    .from('.hero__asset', {
      opacity: 0,
      scale: 0.8,
      duration: 1,
      ease: 'power3.out'
    }, '-=0.5');

  // Generic reveal animations
  gsap.utils.toArray('.reveal').forEach(el => {
    gsap.to(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out'
    });
  });

  gsap.utils.toArray('.reveal-left').forEach(el => {
    gsap.to(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      opacity: 1,
      x: 0,
      duration: 0.8,
      ease: 'power3.out'
    });
  });

  gsap.utils.toArray('.reveal-right').forEach(el => {
    gsap.to(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      opacity: 1,
      x: 0,
      duration: 0.8,
      ease: 'power3.out'
    });
  });

  gsap.utils.toArray('.reveal-scale').forEach(el => {
    gsap.to(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      opacity: 1,
      scale: 1,
      duration: 0.8,
      ease: 'power3.out'
    });
  });

  // Staggered children (service cards, features, etc.)
  gsap.utils.toArray('.stagger-children').forEach(parent => {
    const children = parent.children;
    gsap.from(children, {
      scrollTrigger: {
        trigger: parent,
        start: 'top 80%',
        toggleActions: 'play none none none'
      },
      opacity: 0,
      y: 40,
      duration: 0.6,
      stagger: 0.12,
      ease: 'power3.out'
    });
  });

  // Parallax on CTA section background
  gsap.utils.toArray('.parallax-bg').forEach(bg => {
    gsap.to(bg, {
      scrollTrigger: {
        trigger: bg.parentElement,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      },
      y: -80,
      ease: 'none'
    });
  });

  // Section header animations
  gsap.utils.toArray('.section-header').forEach(header => {
    const label = header.querySelector('.label');
    const h2 = header.querySelector('h2');
    const p = header.querySelector('p');

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: header,
        start: 'top 80%',
        toggleActions: 'play none none none'
      }
    });

    if (label) tl.from(label, { opacity: 0, y: 20, duration: 0.5 });
    if (h2) tl.from(h2, { opacity: 0, y: 30, duration: 0.6 }, '-=0.3');
    if (p) tl.from(p, { opacity: 0, y: 20, duration: 0.5 }, '-=0.3');
  });
}

/* =========================
   Count-Up Animation
   ========================= */
function initCountUp() {
  const counters = document.querySelectorAll('[data-count]');

  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-count'), 10);
    const suffix = counter.getAttribute('data-suffix') || '';

    ScrollTrigger.create({
      trigger: counter,
      start: 'top 85%',
      onEnter: () => {
        gsap.to(counter, {
          innerText: target,
          duration: 2,
          ease: 'power2.out',
          snap: { innerText: 1 },
          onUpdate: function () {
            counter.textContent = Math.round(parseFloat(counter.textContent)) + suffix;
          }
        });
      },
      once: true
    });
  });
}

/* =========================
   Testimonial Auto-Scroll
   ========================= */
function initTestimonialScroll() {
  const track = document.querySelector('.testimonials-track');
  if (!track) return;

  let scrollInterval;
  const scrollSpeed = 1;
  let isPaused = false;

  function autoScroll() {
    if (isPaused) return;
    track.scrollLeft += scrollSpeed;

    // Reset scroll when reaching end
    if (track.scrollLeft >= track.scrollWidth - track.clientWidth) {
      track.scrollLeft = 0;
    }
  }

  scrollInterval = setInterval(autoScroll, 30);

  track.addEventListener('mouseenter', () => { isPaused = true; });
  track.addEventListener('mouseleave', () => { isPaused = false; });
  track.addEventListener('touchstart', () => { isPaused = true; }, { passive: true });
  track.addEventListener('touchend', () => {
    setTimeout(() => { isPaused = false; }, 3000);
  });
}
