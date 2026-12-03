/**
 * TAMIL TRADERS — Core UI Interactions, Navigation, 3D Card Tilt & Parallax
 */
(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;

  /* ---------- Sticky Header Scroll State ---------- */
  function initHeaderScroll() {
    const header = document.getElementById("site-header");
    if (!header) return;

    function onScroll() {
      if (window.scrollY > 28) {
        header.classList.add("is-scrolled");
      } else {
        header.classList.remove("is-scrolled");
      }
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Mobile Navigation Drawer ---------- */
  function initMobileNav() {
    const toggle = document.getElementById("nav-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (!toggle || !drawer) return;

    function closeDrawer() {
      toggle.setAttribute("aria-expanded", "false");
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    function openDrawer() {
      toggle.setAttribute("aria-expanded", "true");
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      if (isOpen) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        closeDrawer();
        toggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 1024 && drawer.classList.contains("is-open")) {
        closeDrawer();
      }
    });
  }

  /* ---------- Scroll Reveal Observer ---------- */
  function initScrollReveals() {
    const elements = document.querySelectorAll(".reveal");
    if (!elements.length) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /* ---------- 3D Card Tilt & Specular Golden Glow ---------- */
  function bindTiltElement(card) {
    if (!card || card.dataset.tiltBound === "true") return;
    card.dataset.tiltBound = "true";

    if (prefersReducedMotion || isTouchDevice) return;

    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const normX = x / rect.width - 0.5;
      const normY = y / rect.height - 0.5;

      const rotateY = normX * 7;
      const rotateX = -normY * 6;

      card.style.setProperty("--mx", `${((x / rect.width) * 100).toFixed(1)}%`);
      card.style.setProperty("--my", `${((y / rect.height) * 100).toFixed(1)}%`);
      card.style.transform = `perspective(950px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  }

  function initCardTilts() {
    document.querySelectorAll("[data-tilt]").forEach(bindTiltElement);
  }

  // Expose helper so dynamically rendered product cards get 3D tilt & reveals
  window.TamilTradersUI = {
    refreshDynamicEffects() {
      initCardTilts();
      initScrollReveals();
    }
  };

  /* ---------- Subtle Parallax Scrolling ---------- */
  function initParallax() {
    const items = document.querySelectorAll("[data-parallax]");
    if (!items.length || prefersReducedMotion || isTouchDevice) return;

    let ticking = false;

    function updateParallax() {
      const vh = window.innerHeight;
      items.forEach((el) => {
        const speed = parseFloat(el.getAttribute("data-parallax")) || 0.08;
        const rect = el.getBoundingClientRect();
        const centerOffset = rect.top + rect.height / 2 - vh / 2;
        const shift = Math.max(-28, Math.min(28, centerOffset * speed * -0.15));
        el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
      });
      ticking = false;
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          requestAnimationFrame(updateParallax);
          ticking = true;
        }
      },
      { passive: true }
    );
  }

  /* ---------- Footer Year ---------- */
  function setCurrentYear() {
    const yearEl = document.getElementById("footer-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initHeaderScroll();
    initMobileNav();
    initScrollReveals();
    initCardTilts();
    initParallax();
    setCurrentYear();
  });
})();

