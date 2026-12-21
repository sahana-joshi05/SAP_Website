/**
 * SV CurioTech Blog Article Interactions
 * Lightweight, dependency-free progressive enhancement.
 */
(function () {
  "use strict";

  const progressBar = document.getElementById("svb-progress-bar");
  const articleEl = document.querySelector(".svb-article");
  const menuToggle = document.getElementById("svb-menu-toggle");
  const mobileNav = document.getElementById("svb-mobile-nav");
  const tocToggle = document.getElementById("svb-toc-toggle");
  const tocList = document.getElementById("svb-toc-list");
  const tocLinks = Array.from(document.querySelectorAll(".svb-toc-link"));
  const filterBtns = Array.from(document.querySelectorAll(".svb-filter-btn"));
  const courseRows = Array.from(document.querySelectorAll("#svb-course-table tbody tr"));
  const copyBtn = document.getElementById("svb-copy-link");
  const copyLabel = document.getElementById("svb-copy-label");
  const openModalBtn = document.getElementById("svb-open-enquiry-modal");
  const modal = document.getElementById("svb-enquiry-modal");
  const readTimeEl = document.getElementById("svb-read-time");
  const yearEl = document.getElementById("svb-year");

  /* 1. Accurate Reading Time & Copyright Year */
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  if (articleEl && readTimeEl) {
    const words = (articleEl.textContent || "").trim().split(/\s+/).filter(Boolean).length;
    const minutes = Math.max(3, Math.ceil(words / 200));
    readTimeEl.textContent = minutes + " min read";
  }

  /* 2. Reading Progress Bar */
  if (progressBar && articleEl) {
    let ticking = false;

    const updateProgress = () => {
      const rect = articleEl.getBoundingClientRect();
      const articleTop = window.scrollY + rect.top;
      const articleHeight = articleEl.offsetHeight - window.innerHeight * 0.55;
      const raw = articleHeight > 0 ? (window.scrollY - articleTop + 120) / articleHeight : 0;
      const clamped = Math.max(0, Math.min(1, raw));
      progressBar.style.width = (clamped * 100).toFixed(1) + "%";
      ticking = false;
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(updateProgress);
          ticking = true;
        }
      },
      { passive: true }
    );
    updateProgress();
  }

  /* 3. Mobile Navigation Drawer */
  if (menuToggle && mobileNav) {
    const setNavOpen = (isOpen) => {
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
      mobileNav.hidden = !isOpen;
    };

    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      setNavOpen(!expanded);
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setNavOpen(false));
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 960 && !mobileNav.hidden) {
        setNavOpen(false);
      }
    });
  }

  /* 4. Table of Contents Collapse (Mobile) & Scroll-Spy */
  if (tocToggle && tocList) {
    const syncTocDesktop = () => {
      if (window.innerWidth >= 1024) {
        tocList.hidden = false;
        tocToggle.setAttribute("aria-expanded", "true");
        tocToggle.textContent = "Hide";
      }
    };

    tocToggle.addEventListener("click", () => {
      const expanded = tocToggle.getAttribute("aria-expanded") === "true";
      tocToggle.setAttribute("aria-expanded", String(!expanded));
      tocToggle.textContent = expanded ? "Show" : "Hide";
      tocList.hidden = expanded;
    });

    window.addEventListener("resize", syncTocDesktop);
  }

  if (tocLinks.length > 0 && "IntersectionObserver" in window) {
    const sectionMap = new Map();
    tocLinks.forEach((link) => {
      const id = link.getAttribute("href");
      if (id && id.startsWith("#")) {
        const target = document.querySelector(id);
        if (target) {
          sectionMap.set(target, link);
        }
      }
    });

    const setActiveLink = (activeLink) => {
      tocLinks.forEach((link) => link.classList.toggle("is-active", link === activeLink));
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          const link = sectionMap.get(visible[0].target);
          if (link) setActiveLink(link);
        }
      },
      {
        rootMargin: "-110px 0px -55% 0px",
        threshold: 0.05
      }
    );

    sectionMap.forEach((_, section) => observer.observe(section));
  }

  /* 5. Course Tracks Filter */
  if (filterBtns.length > 0 && courseRows.length > 0) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.filter || "all";

        filterBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });

        courseRows.forEach((row) => {
          const match = filter === "all" || row.dataset.category === filter;
          row.classList.toggle("is-hidden", !match);
        });
      });
    });
  }

  /* 6. Copy Article Link */
  if (copyBtn && copyLabel) {
    copyBtn.addEventListener("click", async () => {
      const urlToCopy = window.location.href;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(urlToCopy);
        } else {
          const input = document.createElement("input");
          input.value = urlToCopy;
          document.body.appendChild(input);
          input.select();
          document.execCommand("copy");
          document.body.removeChild(input);
        }
        copyLabel.textContent = "Link Copied";
        setTimeout(() => {
          copyLabel.textContent = "Copy Link";
        }, 2200);
      } catch (_err) {
        copyLabel.textContent = "Copy Ready";
      }
    });
  }

  /* 7. Honest Enquiry Channels Modal */
  if (openModalBtn && modal) {
    let lastFocused = null;
    const closeTriggers = modal.querySelectorAll("[data-close-modal]");

    const openModal = () => {
      lastFocused = document.activeElement;
      modal.hidden = false;
      document.body.classList.add("is-modal-open");
      const closeBtn = modal.querySelector(".svb-modal__close");
      if (closeBtn) closeBtn.focus();
    };

    const closeModal = () => {
      modal.hidden = true;
      document.body.classList.remove("is-modal-open");
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    };

    openModalBtn.addEventListener("click", openModal);
    closeTriggers.forEach((el) => el.addEventListener("click", closeModal));

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modal.hidden) {
        closeModal();
      }
    });
  }
})();
