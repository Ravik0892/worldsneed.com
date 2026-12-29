/**
 * WorldsNeed — Official Landing Page JavaScript
 * Interactive Navigation, Canvas Constellation Background, Filtering, Spotlight & Analytics
 */

document.addEventListener("DOMContentLoaded", () => {
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  // 1. Mobile Menu Drawer Navigation
  const toggleBtn = document.getElementById("mobile-toggle");
  const navMenu = document.getElementById("nav-menu");

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        toggleBtn.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && navMenu.classList.contains("open")) {
        navMenu.classList.remove("open");
        toggleBtn.setAttribute("aria-expanded", "false");
        toggleBtn.focus();
      }
    });
  }

  // 2. Sticky Header Backdrop on Scroll
  const header = document.getElementById("header");
  const updateHeader = () => {
    if (window.scrollY > 30) {
      header?.classList.add("scrolled");
    } else {
      header?.classList.remove("scrolled");
    }
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  // 3. Dynamic Project Category Filtering (without clobbering CSS :hover transforms)
  const filterTabs = document.querySelectorAll(".filter-tab");
  const projectCards = document.querySelectorAll(".project-card");
  let filterTimerIds = [];

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      filterTabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-pressed", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-pressed", "true");

      const filterValue = tab.getAttribute("data-filter");
      filterTimerIds.forEach((id) => clearTimeout(id));
      filterTimerIds = [];

      projectCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const matches = filterValue === "all" || category === filterValue;

        if (matches) {
          card.classList.remove("is-hidden");
          if (reducedMotionQuery.matches) {
            card.classList.remove("is-filtering-out");
          } else {
            card.classList.add("is-filtering-out");
            requestAnimationFrame(() => {
              requestAnimationFrame(() => {
                card.classList.remove("is-filtering-out");
              });
            });
          }
        } else if (reducedMotionQuery.matches) {
          card.classList.add("is-hidden");
        } else {
          card.classList.add("is-filtering-out");
          const timerId = setTimeout(() => {
            if (card.classList.contains("is-filtering-out")) {
              card.classList.add("is-hidden");
            }
          }, 220);
          filterTimerIds.push(timerId);
        }
      });

      if (typeof window.gtag === "function") {
        window.gtag("event", "filter_projects", {
          filter_category: filterValue || "all"
        });
      }
    });
  });

  // 4. Mouse Interactive Spotlight on Project Cards
  projectCards.forEach((card) => {
    const glow = card.querySelector(".card-glow-layer");
    if (!glow) return;

    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      glow.style.background = `radial-gradient(circle 220px at ${x}px ${y}px, rgba(0, 242, 254, 0.12), transparent 80%)`;
    });

    card.addEventListener("mouseleave", () => {
      glow.style.background = "none";
    });
  });

  // 5. Hero Satellite Node Gentle Parallax via CSS Variables (preserves :hover transform)
  const heroSection = document.querySelector(".hero-section");
  const heroVisual = document.querySelector(".hero-visual");
  const nodes = document.querySelectorAll(".satellite-node");

  if (heroVisual && nodes.length > 0) {
    heroVisual.addEventListener("mousemove", (e) => {
      if (reducedMotionQuery.matches) return;
      const rect = heroVisual.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const deltaX = (e.clientX - centerX) / 28;
      const deltaY = (e.clientY - centerY) / 28;

      nodes.forEach((node, i) => {
        const factor = (i + 1) * 0.35;
        node.style.setProperty("--px", `${(deltaX * factor).toFixed(1)}px`);
        node.style.setProperty("--py", `${(deltaY * factor).toFixed(1)}px`);
      });
    });

    heroVisual.addEventListener("mouseleave", () => {
      nodes.forEach((node) => {
        node.style.removeProperty("--px");
        node.style.removeProperty("--py");
      });
    });
  }

  // Pause hero orbital/pulse animations when scrolled off-screen
  if (heroSection && "IntersectionObserver" in window) {
    const heroObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          heroSection.classList.toggle("is-offscreen", !entry.isIntersecting);
        });
      },
      { threshold: 0.05 }
    );
    heroObserver.observe(heroSection);
  }

  // 6. Interactive Constellation Canvas Ambient Effect (HiDPI + Reduced-Motion + Visibility Aware)
  const canvas = document.getElementById("ambient-canvas");
  if (canvas && !reducedMotionQuery.matches) {
    const ctx = canvas.getContext("2d");
    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = null;

    const particles = [];
    const targetCount = Math.min(Math.floor((width * height) / 26000), 50);

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);

      particles.forEach((p) => {
        if (p.x > width) p.x = Math.random() * width;
        if (p.y > height) p.y = Math.random() * height;
      });
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas, { passive: true });

    for (let i = 0; i < targetCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.32,
        vy: (Math.random() - 0.5) * 0.32,
        radius: Math.random() * 1.4 + 0.6,
        alpha: Math.random() * 0.48 + 0.2
      });
    }

    const animate = () => {
      if (!ctx || document.hidden || reducedMotionQuery.matches) {
        rafId = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(140, 195, 255, ${p.alpha})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(0, 242, 254, ${0.08 * (1 - dist / 130)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(animate);
    };

    const startOrStop = () => {
      if (document.hidden || reducedMotionQuery.matches) {
        if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        ctx?.clearRect(0, 0, width, height);
      } else if (rafId === null) {
        rafId = requestAnimationFrame(animate);
      }
    };

    document.addEventListener("visibilitychange", startOrStop);
    reducedMotionQuery.addEventListener("change", startOrStop);
    startOrStop();
  }

  // 7. Outbound Ecosystem Click Measurement (GA4)
  document.querySelectorAll('a[href^="http"]').forEach((link) => {
    link.addEventListener("click", () => {
      if (typeof window.gtag !== "function") return;
      try {
        const target = new URL(link.href);
        if (target.hostname !== window.location.hostname) {
          window.gtag("event", "ecosystem_outbound_click", {
            destination_host: target.hostname,
            destination_url: link.href,
            link_text: (link.textContent || "").trim().slice(0, 80)
          });
        }
      } catch {
        // Ignore malformed URLs
      }
    });
  });

  // 8. Auto Current Year in Footer
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});
