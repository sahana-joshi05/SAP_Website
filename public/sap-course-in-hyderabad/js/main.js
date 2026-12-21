/**
 * SV CurioTech — SAP Course in Hyderabad Homepage Interactions
 * Powers animated navigation, SAP enterprise topology visual, inline hero demo
 * switch, 12 layered SAP module cards with unique icons, scroll reveals &
 * subtle parallax, interactive timeline, placement & certificate lightboxes,
 * and MongoDB-backed Enquiry & Brochure Download forms.
 */
(function () {
  'use strict';

  const config = window.SV_COURSES_CONFIG || { brand: {}, courses: [] };
  const COURSES = Array.isArray(config.courses) ? config.courses : [];
  const BRAND = config.brand || {};

  const PLACEMENTS = [
    { file: 'AISHWARYA.png', name: 'Aishwarya' },
    { file: 'anupama.png', name: 'Anupama' },
    { file: 'KARTHICK.png', name: 'Karthick' },
    { file: 'KAVITHA.png', name: 'Kavitha' },
    { file: 'MADHAN.png', name: 'Madhan' },
    { file: 'MOHAN KUMAR.png', name: 'Mohan Kumar' },
    { file: 'NAVEEN KUMAR.png', name: 'Naveen Kumar' },
    { file: 'NIKITHA.png', name: 'Nikitha' },
    { file: 'NIRMAL.png', name: 'Nirmal' },
    { file: 'PRABHU.png', name: 'Prabhu' },
    { file: 'PRADEEP KUMAR.png', name: 'Pradeep Kumar' },
    { file: 'RAMESH.png', name: 'Ramesh' },
    { file: 'SAHANA.png', name: 'Sahana' },
    { file: 'SENTHIL KUMAR.png', name: 'Senthil Kumar' },
    { file: 'SIRI.png', name: 'Siri' },
    { file: 'SIVAGURU.png', name: 'Sivaguru' },
    { file: 'vikash.png', name: 'Vikash' }
  ];

  const JOURNEY_STEPS = [
    {
      badge: 'Step 01 of 04',
      title: 'Free Counselling & Demo',
      description:
        'Tell us your background and goals. We suggest the right module and let you attend a demo class.'
    },
    {
      badge: 'Step 02 of 04',
      title: 'Live Online Training',
      description:
        'Join instructor-led sessions with real examples and regular exercises.'
    },
    {
      badge: 'Step 03 of 04',
      title: 'Practice & Projects',
      description:
        'Apply what you learn in scenario-based assignments and a capstone case.'
    },
    {
      badge: 'Step 04 of 04',
      title: 'Career Preparation',
      description:
        'Build your resume, rehearse interviews and learn how SAP projects run in real life.'
    }
  ];

  const TOPOLOGY_NODES = {
    otc: {
      badge: 'Order-to-Cash Workflow (SAP SD)',
      desc: 'Sales Inquiry \u2192 Quotation \u2192 Sales Order (VA01) \u2192 Delivery \u2192 Billing \u2192 Accounting.'
    },
    finance: {
      badge: 'Record-to-Report Workflow (SAP FICO)',
      desc: 'General Ledger \u2192 AP/AR \u2192 Asset Accounting \u2192 Cost Centres \u2192 Financial Statements.'
    },
    ptp: {
      badge: 'Procure-to-Pay Workflow (SAP MM / Ariba)',
      desc: 'Purchase Requisition \u2192 RFQ \u2192 Purchase Order \u2192 Goods Receipt (MIGO) \u2192 Invoice (MIRO).'
    },
    tech: {
      badge: 'Enterprise Tech & Cloud HR (ABAP / Basis / Sec / SF)',
      desc: 'Custom Enhancements \u2192 System Transports \u2192 Role Authorisations \u2192 Cloud HR Workflows.'
    }
  };

  const MODULE_META = {
    'sap-sd': ['Order-to-Cash', 'Pricing & Billing', 'Live Online'],
    'sap-fico': ['GL, AP & AR', 'Controlling (CO)', 'Live Online'],
    'sap-mm': ['Procure-to-Pay', 'Inventory & MIRO', 'Live Online'],
    'sap-pp': ['BOM & Routings', 'MRP & Shop Floor', 'Live Online'],
    'sap-hcm': ['Org Management', 'Time & Payroll', 'Live Online'],
    'sap-successfactors': ['Employee Central', 'Recruiting & Perf.', 'Cloud HR'],
    'sap-security': ['PFCG Roles', 'User Auth & SU53', 'Live Online'],
    'sap-grc': ['Access Risk (ARA)', 'Compliance & EAM', 'Live Online'],
    'sap-basis': ['Landscape Admin', 'Transports & Perf.', 'Live Online'],
    'sap-abap': ['Reports & Forms', 'BAPIs & Enh.', 'Live Online'],
    'sap-ariba': ['Cloud Sourcing', 'Contracts & P2P', 'Cloud ERP'],
    'sap-business-one': ['SME Financials', 'Sales & Inventory', 'SME ERP']
  };

  const MODULE_ICONS = {
    'sap-sd': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M18 9l-5 5-4-4-3 3"/></svg>',
    'sap-fico': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>',
    'sap-mm': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>',
    'sap-pp': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.78 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    'sap-hcm': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    'sap-successfactors': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>',
    'sap-security': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    'sap-grc': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
    'sap-basis': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>',
    'sap-abap': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    'sap-ariba': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    'sap-business-one': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/><path d="M9 9h.01"/><path d="M9 13h.01"/><path d="M9 17h.01"/></svg>'
  };

  function getModuleIcon(id) {
    return MODULE_ICONS[id] || MODULE_ICONS['sap-sd'];
  }

  // ---------------------------------------------------------------------------
  // Helper utilities
  // ---------------------------------------------------------------------------
  function normalizeIndianPhone(value) {
    let digits = String(value || '').replace(/[\s\-().+]/g, '');
    if (digits.startsWith('91') && digits.length === 12) {
      digits = digits.slice(2);
    } else if (digits.startsWith('0') && digits.length === 11) {
      digits = digits.slice(1);
    }
    return digits;
  }

  function buildWhatsAppUrl(text) {
    const number = BRAND.whatsappNumber || '916361702540';
    return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
  }

  // ---------------------------------------------------------------------------
  // 1. Render Navigation Dropdown, Mobile Courses, Course Cards, Footer Links
  // ---------------------------------------------------------------------------
  function initCoursesUI() {
    const navGrid = document.getElementById('nav-courses-grid');
    const mobileList = document.getElementById('mobile-courses-list');
    const coursesGrid = document.getElementById('courses-grid');
    const footerLinks = document.getElementById('footer-courses-links');

    if (navGrid) {
      navGrid.innerHTML = '';
      COURSES.forEach((course) => {
        const iconMarkup = `<span class="dropdown-course-icon" aria-hidden="true">${getModuleIcon(course.id)}</span>`;
        if (course.url) {
          const link = document.createElement('a');
          link.className = 'dropdown-course-item';
          link.href = course.url;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          link.setAttribute('role', 'menuitem');
          link.innerHTML = `${iconMarkup}<div><strong>${course.name}</strong><span>${course.fullName} &nearr;</span></div>`;
          navGrid.appendChild(link);
        } else {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'dropdown-course-item';
          btn.setAttribute('role', 'menuitem');
          btn.innerHTML = `${iconMarkup}<div><strong>${course.name}</strong><span>Request syllabus &rarr;</span></div>`;
          btn.addEventListener('click', () => {
            closeCoursesDropdown();
            openEnquiryModal('course_card', course.name);
          });
          navGrid.appendChild(btn);
        }
      });
    }

    if (mobileList) {
      mobileList.innerHTML = '';
      COURSES.forEach((course) => {
        if (course.url) {
          const link = document.createElement('a');
          link.className = 'mobile-course-link';
          link.href = course.url;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          link.textContent = `${course.name} \u2197`;
          mobileList.appendChild(link);
        } else {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'mobile-course-link';
          btn.textContent = course.name;
          btn.addEventListener('click', () => {
            closeMobileDrawer();
            openEnquiryModal('course_card', course.name);
          });
          mobileList.appendChild(btn);
        }
      });
    }

    if (footerLinks) {
      footerLinks.innerHTML = '';
      COURSES.forEach((course) => {
        if (!course.url) return;
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = course.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.textContent = course.name;
        li.appendChild(a);
        footerLinks.appendChild(li);
      });
    }

    function renderCourseCards(filter) {
      if (!coursesGrid) return;
      coursesGrid.innerHTML = '';

      const filtered =
        filter === 'all' ? COURSES : COURSES.filter((c) => c.category === filter);

      filtered.forEach((course) => {
        const card = document.createElement('article');
        card.className = 'course-card';

        const top = document.createElement('div');
        top.className = 'course-card-top';
        top.innerHTML = `
          <span class="course-icon-box" aria-hidden="true">${getModuleIcon(course.id)}</span>
          <span class="course-badge">${course.categoryLabel}</span>
        `;

        const body = document.createElement('div');
        const subname = document.createElement('span');
        subname.className = 'course-subname';
        subname.textContent = course.fullName;

        const title = document.createElement('h3');
        title.textContent = course.name;

        const desc = document.createElement('p');
        desc.textContent = course.description;

        const hoverMeta = document.createElement('div');
        hoverMeta.className = 'course-hover-meta';
        const metaInner = document.createElement('div');
        metaInner.className = 'course-hover-meta-inner';
        const tags = MODULE_META[course.id] || ['Live Online', 'Real Scenarios'];
        tags.forEach((tag) => {
          const pill = document.createElement('span');
          pill.className = 'course-meta-pill';
          pill.textContent = tag;
          metaInner.appendChild(pill);
        });
        hoverMeta.appendChild(metaInner);

        body.appendChild(subname);
        body.appendChild(title);
        body.appendChild(desc);
        body.appendChild(hoverMeta);

        const actions = document.createElement('div');
        actions.className = 'course-card-actions';

        if (course.url) {
          const exploreLink = document.createElement('a');
          exploreLink.className = 'btn btn-primary btn-sm course-explore-btn';
          exploreLink.href = course.url;
          exploreLink.target = '_blank';
          exploreLink.rel = 'noopener noreferrer';
          exploreLink.innerHTML = 'Explore Course <span class="arrow" aria-hidden="true">\u2197</span>';
          actions.appendChild(exploreLink);
        } else {
          const exploreBtn = document.createElement('button');
          exploreBtn.type = 'button';
          exploreBtn.className = 'btn btn-primary btn-sm course-explore-btn';
          exploreBtn.innerHTML = 'Explore Course <span class="arrow" aria-hidden="true">\u2192</span>';
          exploreBtn.title = 'Request SAP Business One curriculum & demo details';
          exploreBtn.addEventListener('click', () => {
            openEnquiryModal('course_card', course.name);
          });
          actions.appendChild(exploreBtn);
        }

        const enquireBtn = document.createElement('button');
        enquireBtn.type = 'button';
        enquireBtn.className = 'course-enquire-btn';
        enquireBtn.textContent = 'Enquire';
        enquireBtn.addEventListener('click', () => {
          openEnquiryModal('course_card', course.name);
        });
        actions.appendChild(enquireBtn);

        card.appendChild(top);
        card.appendChild(body);
        card.appendChild(actions);
        coursesGrid.appendChild(card);
      });
    }

    renderCourseCards('all');

    const filterButtons = document.querySelectorAll('[data-course-filter]');
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterButtons.forEach((item) => item.classList.remove('is-active'));
        btn.classList.add('is-active');
        renderCourseCards(btn.getAttribute('data-course-filter') || 'all');
      });
    });
  }

  // ---------------------------------------------------------------------------
  // 2. Hero SAP Landscape Topology & Visible Hero Enquiry Card Focus
  // ---------------------------------------------------------------------------
  function focusHeroEnquiryCard() {
    const card = document.getElementById('hero-enquiry-card');
    const nameInput = document.getElementById('hero-fullName');
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      card.classList.add('is-highlighted');
      setTimeout(() => card.classList.remove('is-highlighted'), 1600);
    }
    if (nameInput) {
      setTimeout(() => nameInput.focus(), 350);
    }
  }

  function initHeroConsole() {
    // Interactive SAP Topology nodes
    const topoNodes = document.querySelectorAll('[data-topo-node]');
    const topoBadge = document.getElementById('topo-badge');
    const topoDesc = document.getElementById('topo-desc');

    topoNodes.forEach((node) => {
      node.addEventListener('click', () => {
        const key = node.getAttribute('data-topo-node');
        const info = TOPOLOGY_NODES[key];
        if (!info || !topoBadge || !topoDesc) return;

        topoNodes.forEach((n) => n.classList.remove('is-selected'));
        node.classList.add('is-selected');
        topoBadge.textContent = info.badge;
        topoDesc.textContent = info.desc;
      });
    });
  }

  // ---------------------------------------------------------------------------
  // 3. Navigation Dropdown, Mobile Drawer, Scroll Header & Active Spy
  // ---------------------------------------------------------------------------
  const dropdownContainer = document.getElementById('courses-dropdown');
  const dropdownBtn = document.getElementById('courses-dropdown-btn');
  const dropdownMenu = document.getElementById('courses-dropdown-menu');

  function closeCoursesDropdown() {
    if (!dropdownBtn || !dropdownMenu) return;
    dropdownBtn.setAttribute('aria-expanded', 'false');
    dropdownMenu.hidden = true;
  }

  function openCoursesDropdown() {
    if (!dropdownBtn || !dropdownMenu) return;
    dropdownBtn.setAttribute('aria-expanded', 'true');
    dropdownMenu.hidden = false;
  }

  function initDropdown() {
    if (!dropdownBtn || !dropdownMenu) return;
    dropdownMenu.hidden = true;

    dropdownBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      const isExpanded = dropdownBtn.getAttribute('aria-expanded') === 'true';
      if (isExpanded) {
        closeCoursesDropdown();
      } else {
        openCoursesDropdown();
      }
    });

    dropdownMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeCoursesDropdown);
    });

    document.addEventListener('click', (event) => {
      if (dropdownContainer && !dropdownContainer.contains(event.target)) {
        closeCoursesDropdown();
      }
    });
  }

  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileCoursesToggle = document.getElementById('mobile-courses-toggle');
  const mobileCoursesList = document.getElementById('mobile-courses-list');

  function closeMobileDrawer() {
    if (!mobileToggle || !mobileDrawer) return;
    mobileToggle.setAttribute('aria-expanded', 'false');
    mobileDrawer.hidden = true;
  }

  function initMobileNav() {
    if (!mobileToggle || !mobileDrawer) return;

    mobileToggle.addEventListener('click', () => {
      const open = mobileToggle.getAttribute('aria-expanded') === 'true';
      mobileToggle.setAttribute('aria-expanded', String(!open));
      mobileDrawer.hidden = open;
    });

    mobileDrawer.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', closeMobileDrawer);
    });

    if (mobileCoursesToggle && mobileCoursesList) {
      mobileCoursesToggle.addEventListener('click', () => {
        const open = mobileCoursesToggle.getAttribute('aria-expanded') === 'true';
        mobileCoursesToggle.setAttribute('aria-expanded', String(!open));
        mobileCoursesList.hidden = open;
      });
    }
  }

  function initScrollEffects() {
    const header = document.getElementById('site-header');
    const navLinks = document.querySelectorAll('[data-nav-section]');
    const parallaxEls = document.querySelectorAll('[data-parallax]');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let ticking = false;

    function updateOnScroll() {
      const y = window.scrollY;
      if (header) {
        header.classList.toggle('is-scrolled', y > 14);
      }

      // Subtle GPU parallax inside the hero
      if (!prefersReduced && y < 900) {
        parallaxEls.forEach((el) => {
          const factor = Number(el.getAttribute('data-parallax')) || 0;
          el.style.transform = `translate3d(0, ${(y * factor).toFixed(1)}px, 0)`;
        });
      }

      ticking = false;
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          requestAnimationFrame(updateOnScroll);
          ticking = true;
        }
      },
      { passive: true }
    );
    updateOnScroll();

    // Active section highlight in sticky nav
    if ('IntersectionObserver' in window && navLinks.length) {
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle(
                'is-active',
                link.getAttribute('data-nav-section') === id
              );
            });
          });
        },
        { rootMargin: '-35% 0px -55% 0px' }
      );

      navLinks.forEach((link) => {
        const targetId = link.getAttribute('data-nav-section');
        const section = targetId ? document.getElementById(targetId) : null;
        if (section) sectionObserver.observe(section);
      });
    }
  }

  // ---------------------------------------------------------------------------
  // 4. Scroll-Triggered Reveals & Trust Counters
  // ---------------------------------------------------------------------------
  function initScrollReveals() {
    const revealEls = document.querySelectorAll('[data-reveal]');
    if (!revealEls.length) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  function initCounters() {
    const counters = document.querySelectorAll('[data-counter-target]');
    if (!counters.length || !('IntersectionObserver' in window)) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = Number(el.getAttribute('data-counter-target'));
          const suffix = el.getAttribute('data-counter-suffix') || '';
          if (!Number.isFinite(target)) return;

          const start = performance.now();
          const duration = 850;

          function tick(now) {
            const progress = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.max(1, Math.round(target * eased));
            el.textContent = `${current}${suffix}`;
            if (progress < 1) {
              requestAnimationFrame(tick);
            } else {
              el.textContent = `${target}${suffix}`;
            }
          }

          requestAnimationFrame(tick);
          observer.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );

    counters.forEach((el) => observer.observe(el));
  }

  // ---------------------------------------------------------------------------
  // 5. Expandable About Us, Why Choose Cards, Learning Journey, Videos, FAQ
  // ---------------------------------------------------------------------------
  function initAboutToggle() {
    const btn = document.getElementById('about-know-more-btn');
    const panel = document.getElementById('about-expanded-content');
    if (!btn || !panel) return;

    const label = btn.querySelector('.know-more-label');
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      panel.hidden = expanded;
      if (label) {
        label.textContent = expanded ? 'Know More' : 'Show Less';
      }
    });
  }

  function initBenefitCards() {
    const cards = document.querySelectorAll('[data-benefit-card]');
    cards.forEach((card) => {
      const trigger = card.querySelector('.benefit-trigger');
      const detail = card.querySelector('.benefit-detail');
      const label = card.querySelector('.benefit-toggle-label');
      if (!trigger || !detail) return;

      trigger.addEventListener('click', () => {
        const isOpen = trigger.getAttribute('aria-expanded') === 'true';
        trigger.setAttribute('aria-expanded', String(!isOpen));
        detail.hidden = isOpen;
        card.classList.toggle('is-open', !isOpen);
        if (label) {
          label.textContent = isOpen ? 'Read More' : 'Hide Details';
        }
      });
    });
  }

  function initLearningJourney() {
    const tabs = document.querySelectorAll('[data-journey-step]');
    const badge = document.getElementById('journey-badge');
    const title = document.getElementById('journey-title');
    const desc = document.getElementById('journey-description');
    const progressFill = document.getElementById('journey-progress-fill');
    if (!tabs.length || !badge || !title || !desc) return;

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const idx = Number(tab.getAttribute('data-journey-step'));
        const step = JOURNEY_STEPS[idx];
        if (!step) return;

        tabs.forEach((t) => {
          t.classList.remove('is-active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('is-active');
        tab.setAttribute('aria-selected', 'true');

        badge.textContent = step.badge;
        title.textContent = step.title;
        desc.textContent = step.description;

        if (progressFill) {
          progressFill.style.width = `${((idx + 1) / JOURNEY_STEPS.length) * 100}%`;
        }
      });
    });
  }

  function initVideoToggle() {
    const btn = document.getElementById('toggle-videos-btn');
    const extraCards = document.querySelectorAll('.review-video-card.is-extra');
    if (!btn || !extraCards.length) return;

    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      extraCards.forEach((card) => {
        card.hidden = expanded;
      });
      btn.textContent = expanded ? 'View All 5 Videos' : 'Show Fewer Videos';
    });
  }

  function initFaqAccordion() {
    const items = document.querySelectorAll('.faq-item');
    items.forEach((item) => {
      const trigger = item.querySelector('.faq-trigger');
      const panel = item.querySelector('.faq-panel');
      if (!trigger || !panel) return;

      trigger.addEventListener('click', () => {
        const expanded = trigger.getAttribute('aria-expanded') === 'true';

        items.forEach((other) => {
          const otherBtn = other.querySelector('.faq-trigger');
          const otherPanel = other.querySelector('.faq-panel');
          if (otherBtn && otherPanel) {
            otherBtn.setAttribute('aria-expanded', 'false');
            otherPanel.hidden = true;
          }
        });

        if (!expanded) {
          trigger.setAttribute('aria-expanded', 'true');
          panel.hidden = false;
        }
      });
    });
  }

  // ---------------------------------------------------------------------------
  // 6. Placement Gallery Carousel & Lightbox
  // ---------------------------------------------------------------------------
  let currentSlideIndex = 0;
  let lightboxIndex = 0;

  function getSlidesPerView() {
    if (window.innerWidth <= 680) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 4;
  }

  function initPlacementGallery() {
    const track = document.getElementById('placement-track');
    const dotsWrap = document.getElementById('placement-dots');
    const prevBtn = document.getElementById('placement-prev');
    const nextBtn = document.getElementById('placement-next');
    const counterEl = document.getElementById('placement-counter');
    if (!track || !dotsWrap) return;

    track.innerHTML = '';
    PLACEMENTS.forEach((item, index) => {
      const slide = document.createElement('div');
      slide.className = 'placement-slide';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'placement-card-btn';
      btn.setAttribute('aria-label', `Enlarge placement image for ${item.name}`);

      const img = document.createElement('img');
      img.src = `assets/placements/${encodeURIComponent(item.file)}`;
      img.alt = `SV CurioTech placed student ${item.name}`;
      img.loading = 'lazy';
      img.width = 600;
      img.height = 600;

      const tag = document.createElement('span');
      tag.className = 'placement-zoom-tag';
      tag.textContent = 'View';

      btn.appendChild(img);
      btn.appendChild(tag);
      btn.addEventListener('click', () => openPlacementLightbox(index));

      slide.appendChild(btn);
      track.appendChild(slide);
    });

    function renderDots(maxIndex) {
      dotsWrap.innerHTML = '';
      for (let i = 0; i <= maxIndex; i += 1) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = `carousel-dot${i === currentSlideIndex ? ' is-active' : ''}`;
        dot.setAttribute('aria-label', `Go to placement group ${i + 1}`);
        dot.addEventListener('click', () => {
          currentSlideIndex = i;
          updateCarousel();
        });
        dotsWrap.appendChild(dot);
      }
    }

    function updateCarousel() {
      const perView = getSlidesPerView();
      const maxIndex = Math.max(0, PLACEMENTS.length - perView);
      if (currentSlideIndex > maxIndex) currentSlideIndex = maxIndex;
      if (currentSlideIndex < 0) currentSlideIndex = 0;

      const firstSlide = track.querySelector('.placement-slide');
      const gap = 18;
      const slideWidth = firstSlide ? firstSlide.getBoundingClientRect().width : 0;
      const offset = currentSlideIndex * (slideWidth + gap);
      track.style.transform = `translateX(-${offset}px)`;

      if (prevBtn) prevBtn.disabled = currentSlideIndex === 0;
      if (nextBtn) nextBtn.disabled = currentSlideIndex >= maxIndex;
      if (counterEl) {
        counterEl.textContent = `${currentSlideIndex + 1} / ${maxIndex + 1}`;
      }
      renderDots(maxIndex);
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        currentSlideIndex -= 1;
        updateCarousel();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        currentSlideIndex += 1;
        updateCarousel();
      });
    }

    window.addEventListener('resize', updateCarousel);
    updateCarousel();
  }

  function openPlacementLightbox(index) {
    lightboxIndex = (index + PLACEMENTS.length) % PLACEMENTS.length;
    updatePlacementLightbox();
    openModal('placement-lightbox');
  }

  function updatePlacementLightbox() {
    const item = PLACEMENTS[lightboxIndex];
    const img = document.getElementById('placement-lightbox-img');
    const caption = document.getElementById('lightbox-caption');
    if (!item || !img || !caption) return;

    img.src = `assets/placements/${encodeURIComponent(item.file)}`;
    img.alt = `SV CurioTech placed student ${item.name}`;
    caption.textContent = `${item.name} (${lightboxIndex + 1} of ${PLACEMENTS.length})`;
  }

  function initLightboxes() {
    const lbPrev = document.getElementById('lightbox-prev');
    const lbNext = document.getElementById('lightbox-next');
    if (lbPrev) {
      lbPrev.addEventListener('click', () => {
        lightboxIndex = (lightboxIndex - 1 + PLACEMENTS.length) % PLACEMENTS.length;
        updatePlacementLightbox();
      });
    }
    if (lbNext) {
      lbNext.addEventListener('click', () => {
        lightboxIndex = (lightboxIndex + 1) % PLACEMENTS.length;
        updatePlacementLightbox();
      });
    }

    let certZoom = 100;
    const certImg = document.getElementById('cert-lightbox-img');
    const certReadout = document.getElementById('cert-zoom-readout');
    const zoomIn = document.getElementById('cert-zoom-in');
    const zoomOut = document.getElementById('cert-zoom-out');

    function applyCertZoom() {
      if (!certImg || !certReadout) return;
      certImg.style.transform = `scale(${certZoom / 100})`;
      certReadout.textContent = `${certZoom}%`;
    }

    ['open-cert-lightbox', 'open-cert-lightbox-btn'].forEach((id) => {
      const trigger = document.getElementById(id);
      if (trigger) {
        trigger.addEventListener('click', () => {
          certZoom = 100;
          applyCertZoom();
          openModal('cert-lightbox');
        });
      }
    });

    if (zoomIn) {
      zoomIn.addEventListener('click', () => {
        certZoom = Math.min(160, certZoom + 20);
        applyCertZoom();
      });
    }

    if (zoomOut) {
      zoomOut.addEventListener('click', () => {
        certZoom = Math.max(100, certZoom - 20);
        applyCertZoom();
      });
    }
  }

  // ---------------------------------------------------------------------------
  // 7. Modals & Enquiry / Brochure Submission (Connected to Express + MongoDB)
  // ---------------------------------------------------------------------------
  let activeModalId = null;

  function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.hidden = false;
    activeModalId = modalId;
    document.body.style.overflow = 'hidden';

    const firstInput = modal.querySelector('input:not([type="hidden"]):not([tabindex="-1"]), button.modal-close');
    if (firstInput) {
      setTimeout(() => firstInput.focus(), 40);
    }
  }

  function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.hidden = true;
    if (activeModalId === modalId) {
      activeModalId = null;
    }
    document.body.style.overflow = '';
  }

  function openEnquiryModal(source, preselectedCourse) {
    const form = document.getElementById('modal-enquiry-form');
    const eyebrow = document.getElementById('enquiry-modal-eyebrow');
    const title = document.getElementById('enquiry-modal-title');
    const desc = document.getElementById('enquiry-modal-desc');
    const submitBtn = document.getElementById('modal-submit-btn');
    const courseSelect = document.getElementById('modal-course');
    const statusBox = form ? form.querySelector('.form-status') : null;

    if (!form) return;
    form.setAttribute('data-source', source || 'hero_demo');

    const loadedField = form.querySelector('.form-loaded-at');
    if (loadedField) loadedField.value = String(Date.now());

    clearFormErrors(form);
    if (statusBox) {
      statusBox.hidden = true;
      statusBox.innerHTML = '';
      statusBox.className = 'form-status';
    }

    if (source === 'brochure_download') {
      if (eyebrow) eyebrow.textContent = 'Course Brochure';
      if (title) title.textContent = 'Download SV CurioTech SAP Brochure';
      if (desc) {
        desc.textContent =
          'Complete the quick enquiry below to unlock and download the official SV CurioTech SAP Course in Hyderabad brochure PDF.';
      }
      if (submitBtn) submitBtn.textContent = 'Submit & Download Brochure';
    } else if (source === 'course_card' && preselectedCourse) {
      if (eyebrow) eyebrow.textContent = `${preselectedCourse} Enquiry`;
      if (title) title.textContent = `Enquire About ${preselectedCourse}`;
      if (desc) {
        desc.textContent =
          'Share your contact details to get batch timings, syllabus walkthrough and a free demo session.';
      }
      if (submitBtn) submitBtn.textContent = 'Request Course Details';
    } else {
      if (eyebrow) eyebrow.textContent = 'Free Demo & Counselling';
      if (title) title.textContent = 'Book Your Free SAP Demo Class';
      if (desc) {
        desc.textContent =
          'Enter your details below and our SAP advisor will share demo batch timings and personalised module guidance.';
      }
      if (submitBtn) submitBtn.textContent = 'Book Free Demo';
    }

    if (courseSelect && preselectedCourse) {
      courseSelect.value = preselectedCourse;
    }

    openModal('enquiry-modal');
  }

  function clearFormErrors(form) {
    form.querySelectorAll('.form-group').forEach((group) => group.classList.remove('has-error'));
    form.querySelectorAll('.field-error').forEach((el) => {
      el.textContent = '';
    });
  }

  function setFieldError(form, fieldName, message) {
    const input = form.querySelector(`[name="${fieldName}"]`);
    const errEl = form.querySelector(`[data-error-for="${fieldName}"]`);
    if (input) {
      const group = input.closest('.form-group');
      if (group) group.classList.add('has-error');
    }
    if (errEl) {
      errEl.textContent = message;
    }
  }

  function validateForm(form) {
    clearFormErrors(form);
    const fullName = String(form.fullName.value || '').trim();
    const phoneNormalized = normalizeIndianPhone(form.phone.value);
    const email = String(form.email.value || '').trim();
    const course = String(form.course.value || '').trim();

    let valid = true;

    if (fullName.length < 2 || !/^[A-Za-z][A-Za-z\s.'-]{1,99}$/.test(fullName)) {
      setFieldError(form, 'fullName', 'Please enter a valid full name (at least 2 letters).');
      valid = false;
    }

    if (!/^[6-9]\d{9}$/.test(phoneNormalized)) {
      setFieldError(
        form,
        'phone',
        'Enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.'
      );
      valid = false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setFieldError(form, 'email', 'Please enter a valid email address.');
      valid = false;
    }

    if (!course) {
      setFieldError(form, 'course', 'Please select an SAP module.');
      valid = false;
    }

    return {
      valid,
      payload: {
        fullName,
        phone: phoneNormalized,
        email,
        course,
        source: form.getAttribute('data-source') || 'contact_section',
        website: form.website ? form.website.value : '',
        formLoadedAt: form.formLoadedAt ? form.formLoadedAt.value : String(Date.now())
      }
    };
  }

  function triggerBrochureDownload(url) {
    const a = document.createElement('a');
    a.href = url;
    a.download = 'SV-CurioTech-SAP-Courses-Hyderabad-Brochure.pdf';
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function bindEnquiryForm(form) {
    if (!form) return;
    const loadedInput = form.querySelector('.form-loaded-at');
    if (loadedInput) loadedInput.value = String(Date.now());

    const statusBox = form.querySelector('.form-status');
    const submitBtn = form.querySelector('button[type="submit"]');
    let isSubmitting = false;

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (isSubmitting) return;
      if (statusBox) {
        statusBox.hidden = true;
        statusBox.className = 'form-status';
        statusBox.innerHTML = '';
      }

      const { valid, payload } = validateForm(form);
      if (!valid) return;

      isSubmitting = true;
      const originalLabel = submitBtn ? submitBtn.textContent : 'Submit';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Submitting...';
      }

      try {
        const response = await fetch('/api/lead', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: payload.fullName,
            email: payload.email,
            phone: payload.phone,
            course: payload.course,
            source: `${window.location.origin}${window.location.pathname}#${payload.source}`
          })
        });

        const result = await response.json().catch(() => ({}));

        if (!response.ok || !(result.ok || result.success)) {
          if (result.errors && typeof result.errors === 'object') {
            Object.entries(result.errors).forEach(([field, msg]) => {
              setFieldError(form, field, msg);
            });
          }
          throw new Error(
            result.error || result.message || 'Unable to submit your enquiry right now. Please try again.'
          );
        }

        if (statusBox) {
          statusBox.hidden = false;
          statusBox.className = 'form-status is-success';
          statusBox.innerHTML = '';

          const msgEl = document.createElement('div');
          msgEl.textContent = result.message || 'Thanks! Your enquiry has been submitted. Our team will contact you shortly.';
          statusBox.appendChild(msgEl);

          const actionsEl = document.createElement('div');
          actionsEl.className = 'status-actions';
          const brochureUrl = payload.source === 'brochure_download'
            ? '/sap-course-in-hyderabad/assets/brochure/SV-CurioTech-SAP-Courses-Hyderabad-Brochure.pdf'
            : result.brochureUrl;

          if (brochureUrl) {
            const dlLink = document.createElement('a');
            dlLink.href = brochureUrl;
            dlLink.download = 'SV-CurioTech-SAP-Courses-Hyderabad-Brochure.pdf';
            dlLink.className = 'btn btn-secondary btn-sm';
            dlLink.textContent = 'Download Brochure PDF';
            actionsEl.appendChild(dlLink);
            triggerBrochureDownload(brochureUrl);
          }

          const waText = `Hi SV CurioTech, I submitted an enquiry for ${payload.course} (Name: ${payload.fullName}, Phone: ${payload.phone}). Please share demo details.`;
          const waLink = document.createElement('a');
          waLink.href = buildWhatsAppUrl(waText);
          waLink.target = '_blank';
          waLink.rel = 'noopener noreferrer';
          waLink.className = 'btn btn-whatsapp btn-sm';
          waLink.textContent = 'Chat on WhatsApp';
          actionsEl.appendChild(waLink);

          statusBox.appendChild(actionsEl);
        }

        form.reset();
        if (loadedInput) loadedInput.value = String(Date.now());
      } catch (error) {
        if (statusBox) {
          statusBox.hidden = false;
          statusBox.className = 'form-status is-error';
          statusBox.textContent = error.message;
        }
      } finally {
        isSubmitting = false;
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalLabel;
        }
      }
    });
  }

  function initModalsAndForms() {
    document.querySelectorAll('[data-open-enquiry]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const source = btn.getAttribute('data-open-enquiry') || 'hero_demo';
        closeMobileDrawer();
        if (source === 'navbar' || source === 'final_cta' || source === 'hero_demo') {
          focusHeroEnquiryCard();
          return;
        }
        openEnquiryModal(source);
      });
    });

    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        closeModal(btn.getAttribute('data-close-modal'));
      });
    });

    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (event) => {
        if (event.target === backdrop) {
          closeModal(backdrop.id);
        }
      });
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeCoursesDropdown();
        if (activeModalId) closeModal(activeModalId);
      } else if (activeModalId === 'placement-lightbox') {
        if (event.key === 'ArrowLeft') {
          lightboxIndex = (lightboxIndex - 1 + PLACEMENTS.length) % PLACEMENTS.length;
          updatePlacementLightbox();
        } else if (event.key === 'ArrowRight') {
          lightboxIndex = (lightboxIndex + 1) % PLACEMENTS.length;
          updatePlacementLightbox();
        }
      }
    });

    bindEnquiryForm(document.getElementById('hero-enquiry-form'));
    bindEnquiryForm(document.getElementById('contact-enquiry-form'));
    bindEnquiryForm(document.getElementById('modal-enquiry-form'));
  }

  // ---------------------------------------------------------------------------
  // Initialize All Modules
  // ---------------------------------------------------------------------------
  document.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    initCoursesUI();
    initHeroConsole();
    initDropdown();
    initMobileNav();
    initScrollEffects();
    initScrollReveals();
    initCounters();
    initAboutToggle();
    initBenefitCards();
    initLearningJourney();
    initPlacementGallery();
    initLightboxes();
    initVideoToggle();
    initFaqAccordion();
    initModalsAndForms();
  });
})();
