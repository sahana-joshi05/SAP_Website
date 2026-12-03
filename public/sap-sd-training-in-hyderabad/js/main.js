/**
 * SV CurioTech - Main Website Interactions
 * Navigation, Expandable Sections, Placements Marquee, Certificate Modal & FAQ Accordions
 */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Sticky Navigation & Scroll Progress Indicator
  const header = document.querySelector(".site-header");
  const progressBar = document.querySelector(".scroll-progress-bar");
  const backToTopBtn = document.querySelector(".back-to-top-btn");

  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (progressBar) {
      progressBar.style.width = `${scrollPercent}%`;
    }

    if (header) {
      if (scrollTop > 30) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    }

    if (backToTopBtn) {
      if (scrollTop > 450) {
        backToTopBtn.classList.add("visible");
      } else {
        backToTopBtn.classList.remove("visible");
      }
    }
  }, { passive: true });

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 2. Mobile Menu Toggle
  const menuBtn = document.querySelector(".menu-toggle-btn");
  const navMenu = document.querySelector(".nav-menu");

  if (menuBtn && navMenu) {
    menuBtn.addEventListener("click", () => {
      const isOpen = navMenu.classList.contains("open");
      if (isOpen) {
        navMenu.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      } else {
        navMenu.classList.add("open");
        menuBtn.setAttribute("aria-expanded", "true");
      }
    });

    navMenu.querySelectorAll(".nav-link").forEach(link => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Smooth Anchor Scrolling with Header Offset
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId === "#" || targetId === "") return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const headerOffset = 75;
        const elementPosition = targetEl.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });

        // If target is enquiry form, focus on name input
        if (targetId === "#hero-enquiry" || targetId === "#enquiry") {
          const nameInput = document.getElementById("hero-name");
          if (nameInput) setTimeout(() => nameInput.focus(), 400);
        }
      }
    });
  });

  // 4. Generic Read More / Read Less Toggle Handlers
  document.querySelectorAll(".read-more-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-target");
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;

      const isExpanded = targetEl.classList.contains("expanded");
      if (isExpanded) {
        targetEl.classList.remove("expanded");
        btn.innerHTML = `<span>Read More ▾</span>`;
        btn.setAttribute("aria-expanded", "false");
      } else {
        targetEl.classList.add("expanded");
        btn.innerHTML = `<span>Read Less ▴</span>`;
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  // 5. FAQ Accordion Handler (Single-open)
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach(item => {
    const questionBtn = item.querySelector(".faq-question-btn");
    if (questionBtn) {
      questionBtn.addEventListener("click", () => {
        const isCurrentlyExpanded = item.classList.contains("expanded");

        faqItems.forEach(f => {
          f.classList.remove("expanded");
          const btn = f.querySelector(".faq-question-btn");
          if (btn) btn.setAttribute("aria-expanded", "false");
        });

        if (!isCurrentlyExpanded) {
          item.classList.add("expanded");
          questionBtn.setAttribute("aria-expanded", "true");
        }
      });
    }
  });

  // 6. Placements Moving Photo Gallery Marquee
  const placementPhotos = [
    "assets/placement_photos/AISHWARYA.png",
    "assets/placement_photos/anupama.png",
    "assets/placement_photos/KARTHICK.png",
    "assets/placement_photos/KAVITHA.png",
    "assets/placement_photos/MADHAN.png",
    "assets/placement_photos/MOHAN KUMAR.png",
    "assets/placement_photos/NAVEEN KUMAR.png",
    "assets/placement_photos/NIKITHA.png",
    "assets/placement_photos/NIRMAL.png",
    "assets/placement_photos/PRABHU.png",
    "assets/placement_photos/PRADEEP KUMAR.png",
    "assets/placement_photos/RAMESH.png",
    "assets/placement_photos/SAHANA.png",
    "assets/placement_photos/SENTHIL KUMAR.png",
    "assets/placement_photos/SIRI.png",
    "assets/placement_photos/SIVAGURU.png",
    "assets/placement_photos/vikash.png"
  ];

  const galleryTrack = document.getElementById("galleryTrack");
  if (galleryTrack) {
    // Duplicate photos array to produce a perfectly seamless infinite scrolling loop
    const loopedImages = [...placementPhotos, ...placementPhotos];

    galleryTrack.innerHTML = loopedImages.map(src => {
      const fileName = src.split("/").pop().replace(".png", "");
      return `
        <div class="gallery-photo-card">
          <img src="${src}" alt="SV CurioTech Placed Student - ${fileName}" loading="lazy" />
          <div class="gallery-photo-caption">${fileName}</div>
        </div>
      `;
    }).join("");
  }

  // 7. Certificate Lightbox Modal (handled via dedicated js/cert-viewer.js)
  // Protected viewing experience with prev/next navigation and anti-download deterrents.
});
