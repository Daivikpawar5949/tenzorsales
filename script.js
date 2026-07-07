gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const body = document.body;
const nav = document.getElementById('nav');
const progressBar = document.querySelector('.scroll-progress');
const sideNavDots = Array.from(document.querySelectorAll('.side-nav-dot'));
const mobileMenu = document.getElementById('mobileMenu');
const navToggle = document.querySelector('.nav__toggle');
const dropdown = document.querySelector('.dropdown');
const dropdownToggle = document.querySelector('.dropdown__toggle');
const heroDots = document.getElementById('heroDots');
const cursorDot = document.querySelector('.cursor-dot');
const cursorRing = document.querySelector('.cursor-ring');
const hero = document.getElementById('hero');
const scenes = Array.from(document.querySelectorAll('.scene[id]'));
const countSection = document.querySelector('[data-count-section]');
const processTrack = document.getElementById('processTrack');
const carousel = document.querySelector('[data-carousel]');
const carouselViewport = document.querySelector('[data-carousel-viewport]');
const carouselDots = document.querySelector('.carousel__dots');
const carouselPrev = document.querySelector('.carousel__nav--prev');
const carouselNext = document.querySelector('.carousel__nav--next');
const faqButtons = document.querySelectorAll('.faq-item__question');
const heroReveal = document.querySelectorAll('#hero [data-reveal]');
const revealSections = document.querySelectorAll('.section .reveal');
const staggerCards = document.querySelectorAll('.stagger-cards');
const staggerSteps = document.querySelectorAll('.stagger-steps');\
let cursorX = window.innerWidth / 2;
let cursorY = window.innerHeight / 2;
let ringX = cursorX;
let ringY = cursorY;
let carouselTimer = null;
let carouselIndex = 0;
let lenis = null;

function setNavState() {
  if (!nav) return;
  nav.classList.toggle('scrolled', window.scrollY > 80);
}

function toggleMobileMenu(forceState) {
  if (!mobileMenu || !navToggle) return;
  const shouldOpen = typeof forceState === 'boolean' ? forceState : !mobileMenu.classList.contains('is-open');
  mobileMenu.classList.toggle('is-open', shouldOpen);
  mobileMenu.hidden = !shouldOpen;
  navToggle.classList.toggle('is-open', shouldOpen);
  navToggle.setAttribute('aria-expanded', String(shouldOpen));
  document.documentElement.style.overflow = shouldOpen ? 'hidden' : '';
}

function toggleDropdown(forceState) {
  if (!dropdown || !dropdownToggle) return;
  const shouldOpen = typeof forceState === 'boolean' ? forceState : !dropdown.classList.contains('is-open');
  dropdown.classList.toggle('is-open', shouldOpen);
  dropdownToggle.setAttribute('aria-expanded', String(shouldOpen));
}

function initLenis() {
  if (prefersReducedMotion || typeof Lenis === 'undefined') return;
  lenis = new Lenis({
    duration: 1.2,
    smoothWheel: true,
    smoothTouch: false,
    touchMultiplier: 1.5
  });

  lenis.on('scroll', () => {
    ScrollTrigger.update();
  });

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);
}

function updateProgressBar() {
  if (!progressBar) return;
  const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? scrollTop / maxScroll : 0;
  progressBar.style.transform = `scaleX(${progress})`;
}

function setActiveSideDot(targetId) {
  if (!sideNavDots.length) return;
  sideNavDots.forEach((dot) => {
    dot.classList.toggle('active', dot.dataset.target === `#${targetId}`);
  });
}

function initSideNav() {
  if (!sideNavDots.length || !scenes.length) return;
  sideNavDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const target = document.querySelector(dot.dataset.target || '');
      if (!target) return;
      if (lenis) {
        lenis.scrollTo(target, { offset: -8 });
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((left, right) => right.intersectionRatio - left.intersectionRatio)[0];
      if (visible) setActiveSideDot(visible.target.id);
    },
    { threshold: [0.35, 0.5, 0.65] }
  );

  scenes.forEach((scene) => observer.observe(scene));
  if (scenes[0]) setActiveSideDot(scenes[0].id);
}

function drawHeroDots() {
  if (!heroDots || !hero) return;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const width = hero.offsetWidth;
  const height = hero.offsetHeight;
  heroDots.width = Math.floor(width * ratio);
  heroDots.height = Math.floor(height * ratio);
  heroDots.style.width = `${width}px`;
  heroDots.style.height = `${height}px`;

  const ctx = heroDots.getContext('2d');
  if (!ctx) return;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, width, height);
  const dots = 38;
  for (let i = 0; i < dots; i += 1) {
    const x = Math.random() * width;
    const y = Math.random() * height;
    const size = 1 + Math.random() * 2;
    const alpha = 0.15 + Math.random() * 0.1;
    ctx.beginPath();
    ctx.fillStyle = `rgba(255,255,255,${alpha})`;
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
  }
}

function animateCursor() {
  if (!cursorDot || !cursorRing) return;
  ringX += (cursorX - ringX) * 0.12;
  ringY += (cursorY - ringY) * 0.12;
  cursorDot.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`;
  cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
  requestAnimationFrame(animateCursor);
}

function initRevealTimeline() {
  if (prefersReducedMotion) return;
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl.from('#hero .eyebrow', { y: 40, opacity: 0, duration: 0.8 })
    .from('#hero .hero__line', { y: 40, opacity: 0, duration: 0.8, stagger: 0.12, clipPath: 'inset(0 0 100% 0)' }, '<0.2')
    .from('#hero .hero__body', { y: 40, opacity: 0, duration: 0.8 }, '<0.4')
    .from('#hero .hero__actions', { y: 40, opacity: 0, duration: 0.8 }, '<0.2')
    .from('#hero .hero__trust', { y: 40, opacity: 0, duration: 0.8 }, '<0.2');
}

function initScrollAnimations() {
  if (prefersReducedMotion) return;

  gsap.utils.toArray('.reveal').forEach((el) => {
    gsap.from(el, {
      scrollTrigger: { trigger: el, start: 'top 85%' },
      y: 50,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out'
    });
  });

  staggerCards.forEach((grid) => {
    gsap.from(grid.children, {
      scrollTrigger: { trigger: grid, start: 'top 80%' },
      y: 40,
      opacity: 0,
      duration: 0.6,
      stagger: 0.12,
      ease: 'power2.out'
    });
  });

  staggerSteps.forEach((grid) => {
    gsap.from(grid.children, {
      scrollTrigger: { trigger: grid, start: 'top 80%' },
      y: 40,
      opacity: 0,
      duration: 0.7,
      stagger: 0.15,
      ease: 'power3.out'
    });
  });

  if (processTrack) {
    const totalScroll = Math.max(0, processTrack.scrollWidth - window.innerWidth);
    if (totalScroll > 0) {
      gsap.to(processTrack, {
        x: () => `-${totalScroll}px`,
        ease: 'none',
        scrollTrigger: {
          trigger: processTrack,
          start: 'top top',
          end: () => `+=${totalScroll + 600}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1
        }
      });
    }
  }
}

function initCountUp() {
  if (!countSection) return;
  const statValues = countSection.querySelectorAll('[data-count-to]');
  const counters = Array.from(statValues).map((el) => ({
    el,
    target: Number(el.getAttribute('data-count-to') || '0')
  }));

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      counters.forEach((counter) => {
        const duration = 1400;
        const start = performance.now();
        const initialText = counter.el.textContent || '';
        const suffix = initialText.includes('+') ? '+' : '';
        function tick(time) {
          const progress = Math.min(1, (time - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          const value = Math.round(counter.target * eased);
          counter.el.textContent = `50–${value}${suffix}`;
          if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
      observer.disconnect();
    },
    { threshold: 0.45 }
  );

  observer.observe(countSection);
}

function initCarousel() {
  if (!carousel || !carouselViewport || !carouselDots) return;
  const cards = Array.from(carouselViewport.querySelectorAll('.testimonial-card'));
  if (!cards.length) return;

  cards.forEach((_, index) => {
    const dot = document.createElement('button');
    dot.className = 'carousel__dot' + (index === 0 ? ' is-active' : '');
    dot.type = 'button';
    dot.addEventListener('click', () => scrollToIndex(index));
    carouselDots.appendChild(dot);
  });

  const dots = Array.from(carouselDots.querySelectorAll('.carousel__dot'));

  function updateDots(index) {
    dots.forEach((dot, dotIndex) => dot.classList.toggle('is-active', dotIndex === index));
  }

  function scrollToIndex(index) {
    const card = cards[index];
    if (!card) return;
    carouselIndex = index;
    carouselViewport.scrollTo({ left: card.offsetLeft - 10, behavior: 'smooth' });
    updateDots(index);
  }

  function step(direction) {
    carouselIndex = (carouselIndex + direction + cards.length) % cards.length;
    scrollToIndex(carouselIndex);
  }

  function startAuto() {
    stopAuto();
    carouselTimer = window.setInterval(() => step(1), 3500);
  }

  function stopAuto() {
    if (carouselTimer) {
      clearInterval(carouselTimer);
      carouselTimer = null;
    }
  }

  carousel.addEventListener('mouseenter', stopAuto);
  carousel.addEventListener('mouseleave', startAuto);
  carouselPrev?.addEventListener('click', () => step(-1));
  carouselNext?.addEventListener('click', () => step(1));
  carouselViewport.addEventListener('scroll', () => {
    const index = cards.findIndex((card) => card.offsetLeft - carouselViewport.scrollLeft >= -20 && card.offsetLeft - carouselViewport.scrollLeft <= card.offsetWidth + 20);
    if (index >= 0) {
      carouselIndex = index;
      updateDots(index);
    }
  });

  startAuto();
}

function initFaq() {
  faqButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const item = button.closest('.faq-item');
      const isOpen = item.classList.contains('is-open');
      item.classList.toggle('is-open', !isOpen);
      button.setAttribute('aria-expanded', String(!isOpen));
    });
  });
}

function initHoverStates() {
  const interactive = document.querySelectorAll('a, button, .service-card, .package-card, .testimonial-card, .tool-cloud span');
  interactive.forEach((el) => {
    el.addEventListener('mouseenter', () => body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => body.classList.remove('cursor-hover'));
  });
}

function initMobileNav() {
  navToggle?.addEventListener('click', () => toggleMobileMenu());
  dropdownToggle?.addEventListener('click', () => toggleDropdown());
  document.addEventListener('click', (event) => {
    const target = event.target;
    if (mobileMenu && navToggle && !mobileMenu.contains(target) && !navToggle.contains(target) && mobileMenu.classList.contains('is-open')) {
      toggleMobileMenu(false);
    }
    if (dropdown && dropdownToggle && !dropdown.contains(target) && !dropdownToggle.contains(target) && dropdown.classList.contains('is-open')) {
      toggleDropdown(false);
    }
  });

  mobileMenu?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => toggleMobileMenu(false));
  });
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = document.querySelector(hash);
      if (!target) return;
      event.preventDefault();
      if (lenis) {
        lenis.scrollTo(target, { offset: -8 });
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

function initCursor() {
  body.classList.add('has-cursor');
  window.addEventListener('pointermove', (event) => {
    cursorX = event.clientX;
    cursorY = event.clientY;
  });
}

function initHeroCanvas() {
  if (!heroDots || !hero) return;
  drawHeroDots();
  window.addEventListener('resize', drawHeroDots);
}

window.addEventListener('scroll', setNavState, { passive: true });
window.addEventListener('scroll', updateProgressBar, { passive: true });
window.addEventListener('resize', () => {
  drawHeroDots();
  setNavState();
  updateProgressBar();
});

setNavState();
updateProgressBar();
initLenis();
initCursor();
animateCursor();
initHoverStates();
initMobileNav();
initSmoothScroll();
initHeroCanvas();
initSideNav();
initRevealTimeline();
initScrollAnimations();
initCountUp();
initCarousel();
initFaq();
