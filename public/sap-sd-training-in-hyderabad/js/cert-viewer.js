/**
 * SV CurioTech - Certificate Gallery & Protected Lightbox Viewer
 * Pure viewing experience: High-res certificate display, smooth lightbox transitions,
 * next/previous navigation, and anti-download/anti-drag deterrents.
 */

(function () {
  'use strict';

  // Certificate Catalog (Can be extended with additional certificates)
  const CERTIFICATES = [
    {
      id: "SVC257",
      title: "SV CurioTech Course Completion Certificate",
      recipient: "Shweta Servesh",
      role: "SAP Functional Consultant Excellence",
      issueDate: "06/10/2026",
      image: "assets/certificates/shweta-servesh-certificate.jpg",
      alt: "Official SV CurioTech Certificate awarded to Shweta Servesh"
    }
  ];

  let currentIndex = 0;

  function initCertViewer() {
    const modal = document.getElementById('certModal');
    if (!modal) return;

    const backdrop = document.getElementById('closeCertBackdrop') || modal.querySelector('.cert-modal-backdrop');
    const closeBtn = document.getElementById('closeCertModal') || modal.querySelector('.cert-modal-close');
    const prevBtn = document.getElementById('certPrevBtn');
    const nextBtn = document.getElementById('certNextBtn');
    const viewerImg = document.getElementById('certViewerImg');
    const counterBadge = document.getElementById('certCounterBadge');
    const titleEl = document.getElementById('certModalTitle');
    const subtitleEl = document.getElementById('certModalSubtitle');

    function updateViewer(index) {
      if (index < 0) index = CERTIFICATES.length - 1;
      if (index >= CERTIFICATES.length) index = 0;
      currentIndex = index;

      const cert = CERTIFICATES[currentIndex];
      if (!cert) return;

      if (viewerImg) {
        viewerImg.style.opacity = '0.4';
        viewerImg.style.transform = 'scale(0.98)';
        setTimeout(() => {
          viewerImg.src = cert.image;
          viewerImg.alt = cert.alt;
          viewerImg.style.opacity = '1';
          viewerImg.style.transform = 'scale(1)';
        }, 120);
      }

      if (counterBadge) {
        counterBadge.textContent = `${currentIndex + 1} / ${CERTIFICATES.length}`;
      }

      if (titleEl) {
        titleEl.textContent = cert.title;
      }

      if (subtitleEl) {
        subtitleEl.textContent = `Awarded to ${cert.recipient} • Certificate Code: ${cert.id}`;
      }

      // If only one certificate, adjust nav visibility or aria-disabled
      if (CERTIFICATES.length <= 1) {
        if (prevBtn) prevBtn.style.opacity = '0.35';
        if (nextBtn) nextBtn.style.opacity = '0.35';
      } else {
        if (prevBtn) prevBtn.style.opacity = '1';
        if (nextBtn) nextBtn.style.opacity = '1';
      }
    }

    function openViewer(index = 0) {
      updateViewer(index);
      modal.classList.add('active');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';

      // Focus close button for accessibility
      if (closeBtn) {
        setTimeout(() => closeBtn.focus(), 150);
      }
    }

    function closeViewer() {
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    function nextCert() {
      if (CERTIFICATES.length > 1) {
        updateViewer(currentIndex + 1);
      }
    }

    function prevCert() {
      if (CERTIFICATES.length > 1) {
        updateViewer(currentIndex - 1);
      }
    }

    // Attach open triggers across the page
    document.querySelectorAll('.btn-open-cert-modal, [data-cert-action="view"]').forEach((trigger) => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        const indexAttr = trigger.getAttribute('data-cert-index');
        const index = indexAttr !== null ? parseInt(indexAttr, 10) : 0;
        openViewer(isNaN(index) ? 0 : index);
      });

      // Accessible enter/space keys on focusable frames
      trigger.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          trigger.click();
        }
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeViewer);
    if (backdrop) backdrop.addEventListener('click', closeViewer);

    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeViewer();
      }
    });

    if (prevBtn) prevBtn.addEventListener('click', (e) => {
      e.preventDefault();
      prevCert();
    });

    if (nextBtn) nextBtn.addEventListener('click', (e) => {
      e.preventDefault();
      nextCert();
    });

    // Keyboard controls
    document.addEventListener('keydown', (e) => {
      if (!modal.classList.contains('active')) return;

      if (e.key === 'Escape') {
        closeViewer();
      } else if (e.key === 'ArrowRight') {
        nextCert();
      } else if (e.key === 'ArrowLeft') {
        prevCert();
      } else if ((e.ctrlKey || e.metaKey) && (e.key === 's' || e.key === 'S' || e.key === 'p' || e.key === 'P')) {
        // Deter browser save/print shortcuts while modal viewer is active
        e.preventDefault();
      }
    });

    // Anti-download and anti-drag deterrents
    const protectedElements = document.querySelectorAll('.no-save, .no-drag, .cert-display-image, .cert-preview-img, .cert-protection-shield, .cert-frame-wrap');
    protectedElements.forEach((el) => {
      el.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        return false;
      });
      el.addEventListener('dragstart', (e) => {
        e.preventDefault();
        return false;
      });
    });

    // Export global handlers
    window.openCertViewer = openViewer;
    window.closeCertViewer = closeViewer;
    window.nextCertViewer = nextCert;
    window.prevCertViewer = prevCert;
  }

  // Initialize once DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCertViewer);
  } else {
    initCertViewer();
  }
})();
