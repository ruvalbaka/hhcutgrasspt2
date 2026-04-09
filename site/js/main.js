/* ============================================
   H&H Cut Grass — Main JS
   GSAP ScrollTrigger Animations + Interactions
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  gsap.registerPlugin(ScrollTrigger);

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion) {
    initHeroAnimation();
    initScrollAnimations();
  }

  initNavigation();
  initMobileMenu();
  initCountUp();
  initSmoothScroll();
});

/* =========================
   Hero Entrance Animation
   ========================= */
function initHeroAnimation() {
  const tl = gsap.timeline({ delay: 0.2 });

  tl.from('.hero__badge', {
    opacity: 0,
    y: 20,
    duration: 0.5,
    ease: 'power3.out'
  })
  .from('.hero h1', {
    opacity: 0,
    y: 40,
    duration: 0.7,
    ease: 'power3.out'
  }, '-=0.2')
  .from('.hero__subtitle', {
    opacity: 0,
    y: 25,
    duration: 0.5,
    ease: 'power3.out'
  }, '-=0.3')
  .from('.hero__ctas', {
    opacity: 0,
    y: 20,
    duration: 0.5,
    ease: 'power3.out'
  }, '-=0.2')
  .from('.hero__trust', {
    opacity: 0,
    y: 15,
    duration: 0.4,
    ease: 'power3.out'
  }, '-=0.2')
  .from('.hero__visual', {
    opacity: 0,
    scale: 0.85,
    duration: 0.8,
    ease: 'power3.out'
  }, '-=0.6');
}

/* =========================
   Scroll Animations
   ========================= */
function initScrollAnimations() {
  // Reveal up
  gsap.utils.toArray('.reveal').forEach(el => {
    gsap.to(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      opacity: 1,
      y: 0,
      duration: 0.7,
      ease: 'power3.out'
    });
  });

  // Reveal from left
  gsap.utils.toArray('.reveal-left').forEach(el => {
    gsap.to(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      opacity: 1,
      x: 0,
      duration: 0.7,
      ease: 'power3.out'
    });
  });

  // Reveal from right
  gsap.utils.toArray('.reveal-right').forEach(el => {
    gsap.to(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      opacity: 1,
      x: 0,
      duration: 0.7,
      ease: 'power3.out'
    });
  });

  // Scale reveal
  gsap.utils.toArray('.reveal-scale').forEach(el => {
    gsap.to(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      opacity: 1,
      scale: 1,
      duration: 0.7,
      ease: 'power3.out'
    });
  });

  // Staggered children (services, features, stats, etc.)
  gsap.utils.toArray('.stagger-children').forEach(parent => {
    gsap.from(parent.children, {
      scrollTrigger: {
        trigger: parent,
        start: 'top 80%',
        toggleActions: 'play none none none'
      },
      opacity: 0,
      y: 30,
      duration: 0.5,
      stagger: 0.1,
      ease: 'power3.out'
    });
  });

  // Section headers
  gsap.utils.toArray('.section-header').forEach(header => {
    const label = header.querySelector('.label');
    const h2 = header.querySelector('h2');
    const p = header.querySelector('p');

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: header,
        start: 'top 82%',
        toggleActions: 'play none none none'
      }
    });

    if (label) tl.from(label, { opacity: 0, y: 15, duration: 0.4 });
    if (h2) tl.from(h2, { opacity: 0, y: 25, duration: 0.5 }, '-=0.2');
    if (p) tl.from(p, { opacity: 0, y: 15, duration: 0.4 }, '-=0.2');
  });
}

/* =========================
   Navigation
   ========================= */
function initNavigation() {
  const nav = document.querySelector('.nav');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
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
    const isActive = mobileNav.classList.toggle('active');
    hamburger.classList.toggle('active');
    hamburger.setAttribute('aria-expanded', isActive);
    document.body.style.overflow = isActive ? 'hidden' : '';
  });

  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileNav.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });
}

/* =========================
   Count-Up Animation
   ========================= */
function initCountUp() {
  document.querySelectorAll('[data-count]').forEach(counter => {
    const target = parseInt(counter.getAttribute('data-count'), 10);
    const suffix = counter.getAttribute('data-suffix') || '';

    ScrollTrigger.create({
      trigger: counter,
      start: 'top 85%',
      onEnter: () => {
        gsap.to(counter, {
          innerText: target,
          duration: 1.8,
          ease: 'power2.out',
          snap: { innerText: 1 },
          onUpdate() {
            counter.textContent = Math.round(parseFloat(counter.textContent)) + suffix;
          }
        });
      },
      once: true
    });
  });
}

/* =========================
   Smooth Scroll for Anchors
   ========================= */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;

      e.preventDefault();
      const offset = window.innerWidth <= 768 ? 60 : 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({
        top: top,
        behavior: 'smooth'
      });
    });
  });
}
