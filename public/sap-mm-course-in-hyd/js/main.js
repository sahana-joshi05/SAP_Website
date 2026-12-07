/**
 * SV CurioTech — SAP MM Training in Hyderabad Interactive Controls
 * Handles mobile nav, hero enquiry focus & submission, About "Read More",
 * Course Details modal & tabbed explorer, syllabus expand/collapse,
 * SAP MM Career Fit Checker, placement carousel & lightbox,
 * and protected certificate preview lightbox.
 */
(function () {
  "use strict";

  const cfg = window.SV_CURIOTECH_CONFIG || {};
  document.documentElement.classList.add("js-ready");

  /* ------------------------------------------------------------------------
     1. Sticky Header Scroll State & Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const siteHeader = document.querySelector(".site-header");
  if (siteHeader) {
    window.addEventListener(
      "scroll",
      () => {
        siteHeader.classList.toggle("is-scrolled", window.scrollY > 10);
      },
      { passive: true },
    );
  }

  const navToggle = document.getElementById("nav-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  if (navToggle && mobileMenu) {
    const closeMenu = () => {
      mobileMenu.hidden = true;
      navToggle.setAttribute("aria-expanded", "false");
    };

    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      mobileMenu.hidden = expanded;
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !mobileMenu.hidden) {
        closeMenu();
        navToggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Subtle Entrance Reveal Observer
     ------------------------------------------------------------------------ */
  const revealNodes = Array.from(document.querySelectorAll("[data-reveal]"));
  if (revealNodes.length) {
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.06, rootMargin: "0px 0px -24px 0px" },
      );
      revealNodes.forEach((el) => observer.observe(el));
    } else {
      revealNodes.forEach((el) => el.classList.add("is-visible"));
    }
  }

  /* ------------------------------------------------------------------------
     3. Smooth Scroll & Focus to Hero Enquiry Card
     ------------------------------------------------------------------------ */
  const enquiryCard = document.getElementById("hero-enquiry");
  const nameInput = document.getElementById("enq-name");
  const courseSelect = document.getElementById("enq-course");
  const messageInput = document.getElementById("enq-message");

  function focusHeroEnquiry(options) {
    if (!enquiryCard) return;

    document.querySelectorAll("dialog.modal[open]").forEach((d) => {
      if (typeof d.close === "function") d.close();
      else d.removeAttribute("open");
    });

    if (options && options.course && courseSelect) {
      for (let i = 0; i < courseSelect.options.length; i++) {
        if (courseSelect.options[i].value === options.course) {
          courseSelect.selectedIndex = i;
          break;
        }
      }
    }

    if (options && options.message && messageInput) {
      messageInput.value = options.message;
    }

    enquiryCard.scrollIntoView({ behavior: "smooth", block: "center" });
    enquiryCard.classList.add("is-highlighted");
    setTimeout(() => enquiryCard.classList.remove("is-highlighted"), 1600);

    if (nameInput) {
      setTimeout(() => nameInput.focus({ preventScroll: true }), 350);
    }
  }

  document.querySelectorAll("[data-focus-enquiry]").forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      if (!enquiryCard) return;
      e.preventDefault();
      focusHeroEnquiry({
        course: trigger.dataset.prefillCourse || "",
        message: trigger.dataset.prefillMessage || "",
      });
    });
  });

  /* ------------------------------------------------------------------------
     4. Expandable Panels ("Read More" in About SAP MM)
     ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-expand-target]").forEach((btn) => {
    const targetId = btn.dataset.expandTarget;
    const panel = targetId ? document.getElementById(targetId) : null;
    if (!panel) return;

    const labelMore = btn.dataset.labelMore || "Read More";
    const labelLess = btn.dataset.labelLess || "Show Less";

    btn.addEventListener("click", () => {
      const isHidden = panel.hidden;
      panel.hidden = !isHidden;
      btn.setAttribute("aria-expanded", String(isHidden));
      btn.textContent = isHidden ? labelLess : labelMore;
    });
  });

  /* ------------------------------------------------------------------------
     5. Tabbed Navigation (On-Page Course Explorer & Modals)
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-tabs="panel"]').forEach((tablistEl) => {
    const tabs = Array.from(tablistEl.querySelectorAll('[role="tab"]'));
    if (!tabs.length) return;

    function activate(tab) {
      tabs.forEach((t) => {
        const selected = t === tab;
        t.setAttribute("aria-selected", String(selected));
        t.tabIndex = selected ? 0 : -1;
        const panelId = t.getAttribute("aria-controls");
        if (panelId) {
          const panel = document.getElementById(panelId);
          if (panel) panel.hidden = !selected;
        }
      });
    }

    tabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => activate(tab));
      tab.addEventListener("keydown", (e) => {
        let nextIdx = null;
        if (e.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
        else if (e.key === "ArrowLeft")
          nextIdx = (idx - 1 + tabs.length) % tabs.length;
        else if (e.key === "Home") nextIdx = 0;
        else if (e.key === "End") nextIdx = tabs.length - 1;
        if (nextIdx !== null) {
          e.preventDefault();
          tabs[nextIdx].focus();
          activate(tabs[nextIdx]);
        }
      });
    });
  });

  // Expand / Collapse All Syllabus Modules
  const syllabusList = document.getElementById("syllabus-list");
  const toggleAllBtn = document.getElementById("toggle-all-syllabus");

  if (syllabusList && toggleAllBtn) {
    const syllabusItems = Array.from(
      syllabusList.querySelectorAll(".accordion-item"),
    );
    toggleAllBtn.addEventListener("click", () => {
      const anyClosed = syllabusItems.some((item) => !item.open);
      syllabusItems.forEach((item) => {
        item.open = anyClosed;
      });
      toggleAllBtn.textContent = anyClosed
        ? "Collapse all modules"
        : "Expand all modules";
      toggleAllBtn.setAttribute("aria-pressed", String(anyClosed));
    });
  }

  /* ------------------------------------------------------------------------
     6. Interactive Feature: SAP MM Career Fit Checker
     ------------------------------------------------------------------------ */
  const fitChecker = document.getElementById("career-fit-checker");
  if (fitChecker) {
    const bgButtons = Array.from(
      fitChecker.querySelectorAll("[data-fit-background]"),
    );
    const objButtons = Array.from(
      fitChecker.querySelectorAll("[data-fit-objective]"),
    );
    const resultTitle = document.getElementById("fit-result-title");
    const resultBody = document.getElementById("fit-result-body");
    const resultFocus = document.getElementById("fit-result-focus");
    const resultRoles = document.getElementById("fit-result-roles");
    const fitCtaBtn = document.getElementById("fit-enquire-btn");

    let selectedBackground = "Fresher";
    let selectedObjective = "Enter the SAP field";

    const recommendations = {
      "Fresher|Enter the SAP field": {
        title: "Structured Beginner-to-Consultant SAP MM Track",
        summary:
          "Start with Module 1 (SAP GUI, Fiori Launchpad & Enterprise Structure) before building step-by-step mastery across Master Data, Procure-to-Pay, Inventory Management and Invoice Verification. Complete all 6 hands-on projects—especially Project 1 and the Capstone—so you can explain end-to-end business flows clearly in fresher interviews.",
        focus: "Start: Modules 1–3 · Practice: Projects 1 & 6",
        roles: "Target: Junior SAP MM Support / End User / Trainee Analyst",
      },
      "Fresher|Improve existing SAP knowledge": {
        title: "Hands-On S/4HANA Configuration & Project Consolidation",
        summary:
          "Bridge the gap between classroom familiarity and practical SAP S/4HANA execution. Focus on Business Partner (BP) setup, movement types, three-way invoice matching, automatic account determination (Module 7), and structured project walkthroughs.",
        focus: "Start: Modules 2, 5 & 7 · Practice: Projects 2 & 5",
        roles: "Target: Associate SAP MM Support Analyst / Key User",
      },
      "Fresher|Move into procurement or supply chain roles": {
        title: "Procurement & Inventory Operations Foundation on SAP MM",
        summary:
          "Build practical command over purchase requisitions, RFQ comparison, purchase orders, goods receipt (MIGO), stock transfers and MRP basics so you stand out for entry-level procurement and supply chain roles using SAP.",
        focus: "Start: Modules 3, 5 & 9 · Practice: Projects 1 & 3",
        roles: "Target: Procurement Analyst / Supply Chain Executive",
      },
      "Working Professional|Enter the SAP field": {
        title: "Career-Transition SAP S/4HANA MM Functional Path",
        summary:
          "Leverage your workplace discipline to transition into SAP functional consulting or support. Weekend or weekday live sessions cover procurement, inventory, valuation, FI/SD/PP integration and scenario-based mock interviews.",
        focus: "Start: Modules 1–4 · Practice: Projects 1, 4 & 6",
        roles: "Target: SAP MM Support Analyst / Functional Consultant",
      },
      "Working Professional|Improve existing SAP knowledge": {
        title: "S/4HANA Upgrade, Valuation & Special Procurement Deep-Dive",
        summary:
          "Move beyond transactional data entry into release strategies, consignment, subcontracting, split valuation, GR/IR clearing, pricing conditions and ECC-to-S/4HANA Business Partner & Fiori differences (Module 10).",
        focus: "Start: Modules 4, 6, 7 & 10 · Practice: Projects 4 & 5",
        roles: "Target: SAP MM Functional Consultant / Key User",
      },
      "Working Professional|Move into procurement or supply chain roles": {
        title: "End-to-End Purchasing, MRP & Dashboard Execution",
        summary:
          "Connect real operational purchasing with SAP S/4HANA reporting: master outline agreements, service procurement, MRP planning runs, invoice exception resolution and Fiori procurement analytics.",
        focus: "Start: Modules 3, 4, 8 & 9 · Practice: Projects 5 & 6",
        roles: "Target: Procurement Analyst / Inventory Analyst",
      },
      "Non-IT Professional|Enter the SAP field": {
        title: "Zero-Coding Functional SAP MM Entry Pathway",
        summary:
          "SAP MM requires no coding background. The curriculum begins from ERP basics and SAP navigation, guiding you through real purchasing and storekeeping scenarios with module-end quizzes and doubt-clearing support.",
        focus: "Start: Modules 1–3 · Practice: Projects 1 & 2",
        roles: "Target: SAP End User / Junior Support Analyst",
      },
      "Non-IT Professional|Improve existing SAP knowledge": {
        title: "Process-Focused S/4HANA & Cross-Module Fluency",
        summary:
          "Strengthen your confidence with master data governance, stock movement types (101, 201, 261, 301, 311), physical inventory counts and how MM postings flow automatically into Finance (FI).",
        focus: "Start: Modules 2, 5 & 7 · Practice: Projects 2 & 3",
        roles: "Target: SAP Key User / MM Support Analyst",
      },
      "Non-IT Professional|Move into procurement or supply chain roles": {
        title: "Business-Process Procurement & Inventory Readiness",
        summary:
          "Learn practical purchasing workflows—requisition approvals, vendor quotation comparison, PO pricing conditions, goods receipt and vendor invoice matching—paired with resume and interview preparation.",
        focus: "Start: Modules 3, 6 & 8 · Practice: Projects 1 & 5",
        roles: "Target: Supply Chain Executive / Procurement Analyst",
      },
      "Procurement / Logistics Professional|Enter the SAP field": {
        title: "Domain-to-SAP MM Functional Consultant Fast-Track",
        summary:
          "Your purchasing or stores experience maps directly onto SAP MM. Focus on translating real-world procurement, vendor selection, stock transfers and invoice reconciliation into S/4HANA configuration and interview case studies.",
        focus: "Start: Modules 1, 2, 4 & 7 · Practice: Projects 1, 4 & 6",
        roles: "Target: SAP MM Functional Consultant / Support Analyst",
      },
      "Procurement / Logistics Professional|Improve existing SAP knowledge": {
        title: "Consultant-Level Configuration, Pricing & Integration",
        summary:
          "Step up from SAP end-user transactions to understanding release strategies, pricing procedures, automatic account determination, MRP lot sizing and MM-FI / MM-PP / MM-QM integration.",
        focus: "Start: Modules 6–10 · Practice: Projects 4, 5 & 6",
        roles: "Target: SAP MM Functional Consultant / Key User",
      },
      "Procurement / Logistics Professional|Move into procurement or supply chain roles":
        {
          title: "Strategic Sourcing, Inventory Control & Fiori Analytics",
          summary:
            "Sharpen your profile for senior operational or ERP-enabled supply chain roles by mastering outline agreements, consignment/subcontracting, physical inventory control and Fiori procurement dashboards.",
          focus: "Start: Modules 4, 5, 9 & 10 · Practice: Projects 3, 4 & 6",
          roles: "Target: Senior Procurement / Inventory Analyst",
        },
    };

    function renderFitRecommendation() {
      const key = `${selectedBackground}|${selectedObjective}`;
      const rec =
        recommendations[key] || recommendations["Fresher|Enter the SAP field"];

      if (resultTitle) resultTitle.textContent = rec.title;
      if (resultBody) resultBody.textContent = rec.summary;
      if (resultFocus) resultFocus.textContent = rec.focus;
      if (resultRoles) resultRoles.textContent = rec.roles;

      if (fitCtaBtn) {
        fitCtaBtn.dataset.prefillCourse = "Book Free Demo / Counselling First";
        fitCtaBtn.dataset.prefillMessage = `Background: ${selectedBackground} | Objective: ${selectedObjective} — Looking for SAP MM counselling.`;
      }
    }

    bgButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedBackground = btn.dataset.fitBackground;
        bgButtons.forEach((b) =>
          b.setAttribute("aria-pressed", String(b === btn)),
        );
        renderFitRecommendation();
      });
    });

    objButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedObjective = btn.dataset.fitObjective;
        objButtons.forEach((b) =>
          b.setAttribute("aria-pressed", String(b === btn)),
        );
        renderFitRecommendation();
      });
    });

    renderFitRecommendation();
  }

  /* ------------------------------------------------------------------------
     7. Accessible Dialog Helpers
     ------------------------------------------------------------------------ */
  function syncBodyModalState() {
    const openModals = document.querySelectorAll("dialog.modal[open]");
    document.body.classList.toggle("has-modal-open", openModals.length > 0);
  }

  function openDialogCleanly(dialogEl) {
    if (!dialogEl) return;
    if (typeof dialogEl.showModal === "function") {
      dialogEl.showModal();
    } else {
      dialogEl.setAttribute("open", "");
    }
    syncBodyModalState();
  }

  function closeDialogCleanly(dialogEl) {
    if (!dialogEl) return;
    if (typeof dialogEl.close === "function") {
      dialogEl.close();
    } else {
      dialogEl.removeAttribute("open");
    }
    syncBodyModalState();
  }

  document.querySelectorAll("dialog.modal").forEach((dialogEl) => {
    dialogEl.addEventListener("click", (e) => {
      const rect = dialogEl.getBoundingClientRect();
      const inside =
        rect.top <= e.clientY &&
        e.clientY <= rect.top + rect.height &&
        rect.left <= e.clientX &&
        e.clientX <= rect.left + rect.width;
      if (!inside) closeDialogCleanly(dialogEl);
    });
    dialogEl.addEventListener("close", syncBodyModalState);
    dialogEl.querySelectorAll("[data-close-modal]").forEach((closeBtn) => {
      closeBtn.addEventListener("click", (e) => {
        e.preventDefault();
        closeDialogCleanly(dialogEl);
      });
    });
  });

  /* ------------------------------------------------------------------------
     8. Placement Carousel & Lightbox
     ------------------------------------------------------------------------ */
  const placementTrack = document.getElementById("placement-track");
  const placementSlides = placementTrack
    ? Array.from(placementTrack.querySelectorAll(".placement-slide"))
    : [];
  const trackPrev = document.getElementById("placement-track-prev");
  const trackNext = document.getElementById("placement-track-next");
  const trackDots = Array.from(
    document.querySelectorAll("#placement-dots .dot-btn"),
  );

  let activeIndex = 0;
  let autoSlideTimer = null;
  let isHovered = false;

  function updateDots(index) {
    trackDots.forEach((dot, idx) => {
      dot.setAttribute("aria-current", idx === index ? "true" : "false");
    });
  }

  function scrollToSlide(index) {
    if (!placementTrack || !placementSlides.length) return;
    activeIndex = (index + placementSlides.length) % placementSlides.length;
    const targetSlide = placementSlides[activeIndex];
    placementTrack.scrollTo({
      left: targetSlide.offsetLeft - placementTrack.offsetLeft,
      behavior: "smooth",
    });
    updateDots(activeIndex);
  }

  function startAutoSliding() {
    if (autoSlideTimer) clearInterval(autoSlideTimer);
    autoSlideTimer = setInterval(() => {
      if (isHovered || !placementTrack || !placementSlides.length) return;
      const maxScroll = placementTrack.scrollWidth - placementTrack.clientWidth;
      if (placementTrack.scrollLeft >= maxScroll - 10) {
        scrollToSlide(0);
      } else {
        scrollToSlide(activeIndex + 1);
      }
    }, 3800);
  }

  if (placementTrack && placementSlides.length) {
    if (trackPrev) {
      trackPrev.addEventListener("click", () => scrollToSlide(activeIndex - 1));
    }
    if (trackNext) {
      trackNext.addEventListener("click", () => scrollToSlide(activeIndex + 1));
    }
    trackDots.forEach((dot, idx) => {
      dot.addEventListener("click", () => scrollToSlide(idx));
    });

    placementTrack.addEventListener(
      "scroll",
      () => {
        const scrollLeft = placementTrack.scrollLeft;
        let closestIdx = 0;
        let closestDist = Infinity;
        placementSlides.forEach((slide, idx) => {
          const dist = Math.abs(
            slide.offsetLeft - placementTrack.offsetLeft - scrollLeft,
          );
          if (dist < closestDist) {
            closestDist = dist;
            closestIdx = idx;
          }
        });
        activeIndex = closestIdx;
        updateDots(closestIdx);
      },
      { passive: true },
    );

    placementTrack.addEventListener("mouseenter", () => (isHovered = true));
    placementTrack.addEventListener("mouseleave", () => (isHovered = false));
    placementTrack.addEventListener("touchstart", () => (isHovered = true), {
      passive: true,
    });
    placementTrack.addEventListener("touchend", () => (isHovered = false), {
      passive: true,
    });

    startAutoSliding();
  }

  const placementLightbox = document.getElementById("placement-lightbox");
  const placementTitle = document.getElementById("placement-lightbox-title");
  const placementStage = document.getElementById("placement-lightbox-stage");
  const placementCaption = document.getElementById(
    "placement-lightbox-caption",
  );
  const placementPrev = document.getElementById("placement-prev");
  const placementNext = document.getElementById("placement-next");
  const placementTriggers = Array.from(
    document.querySelectorAll("[data-placement-index]"),
  );
  let activeLightboxIdx = 0;

  function renderPlacementLightbox(idx) {
    if (!placementTriggers.length || !placementStage || !placementCaption)
      return;
    activeLightboxIdx =
      (idx + placementTriggers.length) % placementTriggers.length;
    const trigger = placementTriggers[activeLightboxIdx];
    const slide = trigger.closest(".placement-slide");

    if (placementTitle) {
      placementTitle.textContent =
        trigger.dataset.title || "SV CurioTech Student Placement";
    }
    placementCaption.textContent = trigger.dataset.caption || "";
    placementStage.innerHTML = "";

    const img = slide ? slide.querySelector("img") : null;
    if (img) {
      const clone = img.cloneNode(true);
      clone.removeAttribute("loading");
      placementStage.appendChild(clone);
    }
  }

  placementTriggers.forEach((el) => {
    const openLb = () => {
      renderPlacementLightbox(Number(el.dataset.placementIndex) || 0);
      openDialogCleanly(placementLightbox);
    };
    el.addEventListener("click", openLb);
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLb();
      }
    });
  });

  if (placementPrev) {
    placementPrev.addEventListener("click", () =>
      renderPlacementLightbox(activeLightboxIdx - 1),
    );
  }
  if (placementNext) {
    placementNext.addEventListener("click", () =>
      renderPlacementLightbox(activeLightboxIdx + 1),
    );
  }

  /* ------------------------------------------------------------------------
     9. Protected Certificate Showcase & Zoomable Lightbox (No Download)
     ------------------------------------------------------------------------ */
  const certFrame = document.querySelector(".cert-frame");
  const certLightbox = document.getElementById("cert-lightbox");
  const certStage = document.getElementById("cert-lightbox-stage");
  const zoomInBtn = document.getElementById("cert-zoom-in");
  const zoomOutBtn = document.getElementById("cert-zoom-out");
  const zoomResetBtn = document.getElementById("cert-zoom-reset");
  const zoomLabel = document.getElementById("cert-zoom-level");
  let certScale = 1;

  if (certFrame) {
    certFrame.addEventListener("contextmenu", (e) => e.preventDefault());
    certFrame.addEventListener("dragstart", (e) => e.preventDefault());
  }

  function applyCertScale(nextScale) {
    certScale = Math.min(2.25, Math.max(1, Number(nextScale.toFixed(2))));
    const target = certStage
      ? certStage.querySelector(".lightbox-zoom-target")
      : null;
    if (target) target.style.transform = `scale(${certScale})`;
    if (zoomLabel) zoomLabel.textContent = `${Math.round(certScale * 100)}%`;
  }

  document.querySelectorAll("[data-cert-zoom-trigger]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!certLightbox || !certStage) return;
      certStage.innerHTML = "";
      const wrapper = document.createElement("div");
      wrapper.className = "lightbox-zoom-target";
      wrapper.addEventListener("contextmenu", (e) => e.preventDefault());

      const sourceImg = document.getElementById("certificate-image");
      if (sourceImg) {
        const clone = sourceImg.cloneNode(true);
        clone.removeAttribute("id");
        clone.removeAttribute("loading");
        clone.setAttribute("draggable", "false");
        wrapper.appendChild(clone);
      }

      const shield = document.createElement("div");
      shield.className = "cert-shield";
      shield.setAttribute("aria-hidden", "true");
      shield.addEventListener("contextmenu", (e) => e.preventDefault());
      wrapper.appendChild(shield);

      certStage.appendChild(wrapper);
      applyCertScale(1);
      openDialogCleanly(certLightbox);
    });
  });

  if (zoomInBtn) {
    zoomInBtn.addEventListener("click", () => applyCertScale(certScale + 0.25));
  }
  if (zoomOutBtn) {
    zoomOutBtn.addEventListener("click", () =>
      applyCertScale(certScale - 0.25),
    );
  }
  if (zoomResetBtn) {
    zoomResetBtn.addEventListener("click", () => applyCertScale(1));
  }

  /* ------------------------------------------------------------------------
     10. Hero Enquiry Form Validation, Anti-Spam & Database Persistence
     ------------------------------------------------------------------------ */
  const enquiryForm = document.getElementById("enquiry-form");
  const formStatus = document.getElementById("enquiry-status");

  if (enquiryForm && formStatus) {
    const submitBtn = enquiryForm.querySelector('button[type="submit"]');
    const formLoadedAt = Date.now();
    let isSubmitting = false;
    let lastSubmittedKey = "";

    enquiryForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (isSubmitting) return;

      const fullName = (enquiryForm.elements.fullName?.value || "").trim();
      const rawPhone = (enquiryForm.elements.phone?.value || "").trim();
      const email = (enquiryForm.elements.email?.value || "").trim();
      const course = (enquiryForm.elements.course?.value || "").trim();
      const message = (enquiryForm.elements.message?.value || "").trim();
      const website = (enquiryForm.elements.website?.value || "").trim();
      const consent = Boolean(enquiryForm.elements.consent?.checked);

      const cleanDigits = rawPhone.replace(/\D/g, "");
      const local10 =
        cleanDigits.length > 10 && cleanDigits.startsWith("91")
          ? cleanDigits.slice(2)
          : cleanDigits;
      const validPhone = /^[6-9]\d{9}$/.test(local10);
      const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

      if (
        !fullName ||
        fullName.length < 2 ||
        !validPhone ||
        !validEmail ||
        !course ||
        !consent
      ) {
        formStatus.hidden = false;
        formStatus.className = "form-status form-status--error";
        formStatus.textContent =
          "Please enter your Full Name, a valid 10-digit Mobile Number, a valid Email Address, select a Course / Module, and confirm consent.";
        return;
      }
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fullName,
          phone: phoneNumber,
          email: emailAddress,
          course: "Data Analyst Course in Bangalore",
          source: window.location.href,
          submittedAt: new Date().toISOString(),
          variant: "course-info",
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.ok === false)
        throw new Error(result.error || "Unable to submit your enquiry.");

      const submissionKey = `${local10}|${course}`;
      if (lastSubmittedKey === submissionKey) {
        formStatus.hidden = false;
        formStatus.className = "form-status form-status--info";
        formStatus.textContent =
          "Your enquiry for this course was already submitted. Our advisor will reach out shortly.";
        return;
      }

      const payload = {
        fullName,
        phone: `+91${local10}`,
        email,
        course,
        message,
        website,
        formLoadedAt,
        pageUrl: window.location.href,
      };

      const endpoint =
        cfg.enquiry && cfg.enquiry.endpoint
          ? String(cfg.enquiry.endpoint).trim()
          : "";

      const waNumber =
        (cfg.contact && cfg.contact.whatsappNumber) || "916361702540";
      const contactEmail =
        (cfg.contact && cfg.contact.email) || "svcuriotech@gmail.com";

      const summaryText = [
        "Hi SV CurioTech, I would like details about SAP MM Training in Hyderabad.",
        `Name: ${fullName}`,
        `Phone: +91 ${local10}`,
        `Email: ${email}`,
        `Course / Module: ${course}`,
        message ? `Message: ${message}` : null,
      ]
        .filter(Boolean)
        .join("\n");

      const waHref = `https://wa.me/${waNumber}?text=${encodeURIComponent(summaryText)}`;
      const mailHref = `mailto:${contactEmail}?subject=${encodeURIComponent(
        `SAP MM Training Enquiry — ${fullName}`,
      )}&body=${encodeURIComponent(summaryText)}`;

      if (!endpoint) {
        formStatus.hidden = false;
        formStatus.className = "form-status form-status--error";
        formStatus.textContent =
          "Enquiry backend endpoint is not configured. Please contact +91 6361702540.";
        return;
      }

      isSubmitting = true;
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Submitting...";
      }

      try {
        formStatus.hidden = false;
        formStatus.className = "form-status form-status--info";
        formStatus.textContent = "Submitting your enquiry...";

        const res = await fetch(endpoint, {
          method: (cfg.enquiry && cfg.enquiry.method) || "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const data = await res.json().catch(() => null);
        if (
          !res.ok ||
          !data ||
          data.ok !== true ||
          data.lmsSynced !== true ||
          !data.lmsLeadId
        ) {
          const serverError =
            (data && data.error) || `Server error (${res.status}).`;
          const err = new Error(serverError);
          err.statusCode = res.status;
          throw err;
        }

        lastSubmittedKey = submissionKey;
        formStatus.className = "form-status form-status--success";
        formStatus.textContent =
          data.message ||
          "Thank you! Your SAP MM enquiry has been sent to our counselor team. We will contact you shortly.";
        enquiryForm.reset();
      } catch (err) {
        formStatus.className = "form-status form-status--error";
        formStatus.innerHTML = "";
        const errP = document.createElement("p");
        errP.style.margin = "0 0 8px";
        errP.textContent =
          err && err.message && err.statusCode && err.statusCode < 500
            ? err.message
            : "Unable to submit your enquiry to the SV CurioTech LMS right now. Please send your details directly via WhatsApp or call +91 6361702540:";

        const actions = document.createElement("div");
        actions.style.display = "flex";
        actions.style.flexWrap = "wrap";
        actions.style.gap = "8px";

        const waFallback = document.createElement("a");
        waFallback.className = "btn btn--whatsapp btn--sm";
        waFallback.href = waHref;
        waFallback.target = "_blank";
        waFallback.rel = "noopener noreferrer";
        waFallback.textContent = "Send via WhatsApp (+91 6361702540) →";

        const mailFallback = document.createElement("a");
        mailFallback.className = "btn btn--secondary btn--sm";
        mailFallback.href = mailHref;
        mailFallback.textContent = "Send via Email";

        actions.appendChild(waFallback);
        actions.appendChild(mailFallback);
        formStatus.appendChild(errP);
        formStatus.appendChild(actions);
      } finally {
        isSubmitting = false;
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "Submit Enquiry";
        }
      }
    });
  }
})();
