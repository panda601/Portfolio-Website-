/**
 * Rahul Kumar Roy - Premium Portfolio Website
 * Custom GSAP-style Animation Engine (animation.js)
 * Vanilla JS implementations of staggered reveals, parallax, and scroll-linked updates
 */

(function () {
  // Config parameters for transitions
  const config = {
    defaultDuration: 800, // ms
    defaultStagger: 100,   // ms
    defaultEase: "cubic-bezier(0.25, 1, 0.5, 1)", // easeOutQuart
  };

  /**
   * Staggered animation utility resembling GSAP stagger
   * @param {Array|NodeList|String} targets - Elements to animate
   * @param {Object} vars - Animation parameters (opacity, y, x, delay, stagger, duration, ease)
   */
  function staggerTo(targets, vars = {}) {
    const elements = typeof targets === "string" ? document.querySelectorAll(targets) : targets;
    if (!elements || elements.length === 0) return;

    const delay = vars.delay || 0;
    const stagger = vars.stagger !== undefined ? vars.stagger : config.defaultStagger;
    const duration = vars.duration || config.defaultDuration;
    const ease = vars.ease || config.defaultEase;

    elements.forEach((el, index) => {
      // Set initial styles
      el.style.transition = `opacity ${duration}ms ${ease}, transform ${duration}ms ${ease}`;
      el.style.opacity = vars.from?.opacity !== undefined ? vars.from.opacity : "0";
      
      const fromY = vars.from?.y !== undefined ? vars.from.y : 30;
      const fromX = vars.from?.x !== undefined ? vars.from.x : 0;
      const fromScale = vars.from?.scale !== undefined ? vars.from.scale : 1;
      
      el.style.transform = `translate3d(${fromX}px, ${fromY}px, 0) scale3d(${fromScale}, ${fromScale}, 1)`;
      
      // Trigger animation after computed delay
      setTimeout(() => {
        el.style.opacity = vars.to?.opacity !== undefined ? vars.to.opacity : "1";
        const toY = vars.to?.y !== undefined ? vars.to.y : 0;
        const toX = vars.to?.x !== undefined ? vars.to.x : 0;
        const toScale = vars.to?.scale !== undefined ? vars.to.scale : 1;
        el.style.transform = `translate3d(${toX}px, ${toY}px, 0) scale3d(${toScale}, ${toScale}, 1)`;
      }, delay + index * stagger);
    });
  }

  // Hook scroll triggers to simulate GSAP ScrollTrigger
  function initScrollTrigger() {
    const animatedParents = document.querySelectorAll("[data-animate-parent]");

    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -80px 0px",
    };

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const parent = entry.target;
          const selector = parent.getAttribute("data-animate-child") || ".glass-card, .tech-card, .timeline-item, .service-card, .cert-card, .achievement-card";
          const children = parent.querySelectorAll(selector);

          staggerTo(children, {
            from: { opacity: 0, y: 40, scale: 0.95 },
            to: { opacity: 1, y: 0, scale: 1 },
            stagger: 80,
            delay: 100,
          });

          // Unobserve after running once
          obs.unobserve(parent);
        }
      });
    }, observerOptions);

    animatedParents.forEach((parent) => {
      observer.observe(parent);
    });
  }

  // Smooth Parallax movement for Hero and decorative elements (Throttled using requestAnimationFrame)
  function initHeroParallax() {
    const hero = document.getElementById("hero");
    const shape1 = document.querySelector(".shape-1");
    const shape2 = document.querySelector(".shape-2");
    const profile = document.querySelector(".hero-profile");

    if (!hero) return;

    let ticking = false;
    window.addEventListener("scroll", () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollPos = window.scrollY;
          
          // Stop calculations if scrolled past Hero view to conserve CPU
          if (scrollPos <= hero.offsetHeight) {
            // Parallax calculations
            if (shape1) {
              shape1.style.transform = `translate3d(0, ${scrollPos * 0.4}px, 0)`;
            }
            if (shape2) {
              shape2.style.transform = `translate3d(0, ${-scrollPos * 0.2}px, 0)`;
            }
            if (profile) {
              profile.style.transform = `translate3d(0, ${scrollPos * 0.15}px, 0)`;
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  // Initialize animations once the scripts load
  document.addEventListener("DOMContentLoaded", () => {
    // Reveal main landing cards first
    staggerTo(".hero-content > *", {
      from: { opacity: 0, y: 25 },
      to: { opacity: 1, y: 0 },
      stagger: 150,
      delay: 1200, // wait for page loader to finish fadeout
    });

    staggerTo(".hero-profile", {
      from: { opacity: 0, scale: 0.9, y: 20 },
      to: { opacity: 1, scale: 1, y: 0 },
      delay: 1500,
    });

    initScrollTrigger();
    initHeroParallax();
  });

  // Export engine globally if needed for dynamic runtime calls
  window.GSAPVanilla = {
    staggerTo: staggerTo,
  };
})();
