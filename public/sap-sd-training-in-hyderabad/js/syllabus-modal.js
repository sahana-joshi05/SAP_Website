/**
 * SV CurioTech - SAP SD Course Syllabus Enquiry Modal Handler
 * Replaces PDF download with a modal lead capture form, validation,
 * local storage persistence, optional CRM webhook dispatch, and instant confirmation.
 */

(function () {
  'use strict';

  // Configuration with fallback
  window.SV_CURIOTECH_CONFIG = window.SV_CURIOTECH_CONFIG || {
    enquiryApiEndpoint: null, // Set this URL (e.g. CRM / Formspree / Google Apps Script webhook)
    whatsappNumber: '916361702540',
    helplinePhone: '+916361702540'
  };

  function initSyllabusModal() {
    const modal = document.getElementById('syllabus-modal');
    const backdrop = document.getElementById('syllabus-modal-backdrop');
    const closeBtn = document.getElementById('syllabus-modal-close-btn');
    const closeBtnSec = document.getElementById('syllabus-close-btn-secondary');
    const form = document.getElementById('syllabus-enquiry-form');
    const formView = document.getElementById('syllabus-form-view');
    const successView = document.getElementById('syllabus-success-view');
    const submitBtn = document.getElementById('syllabus-submit-btn');
    const successSummary = document.getElementById('syllabus-success-summary');
    const whatsappBtn = document.getElementById('syllabus-whatsapp-btn');

    if (!modal) return;

    // Open Modal
    function openModal() {
      // If modal was left on success view, reset back to clean form
      if (formView && successView && successView.style.display === 'block') {
        formView.style.display = 'block';
        successView.style.display = 'none';
      }

      // Clear any prior validation error states
      if (form) {
        form.querySelectorAll('.input-error').forEach((input) => input.classList.remove('input-error'));
        form.querySelectorAll('.syllabus-field-error').forEach((err) => {
          err.textContent = '';
          err.style.display = 'none';
        });
      }

      modal.classList.add('active');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';

      // Focus on first input
      setTimeout(() => {
        const nameInput = document.getElementById('syllabus-name');
        if (nameInput && formView && formView.style.display !== 'none') {
          nameInput.focus();
        }
      }, 120);
    }

    // Close Modal
    function closeModal() {
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';

      // After closing transition, reset form view for next interaction
      setTimeout(() => {
        if (formView && successView && successView.style.display === 'block') {
          formView.style.display = 'block';
          successView.style.display = 'none';
        }
      }, 300);
    }

    // Attach open handler to all Download Syllabus buttons
    const triggerButtons = document.querySelectorAll('.btn-download-syllabus, [data-action="download-syllabus"]');
    triggerButtons.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        openModal();
      });
    });

    // Close on X button click
    if (closeBtn) {
      closeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        closeModal();
      });
    }

    // Close on secondary button in success view
    if (closeBtnSec) {
      closeBtnSec.addEventListener('click', (e) => {
        e.preventDefault();
        closeModal();
      });
    }

    // Close on backdrop or outside click
    if (backdrop) {
      backdrop.addEventListener('click', closeModal);
    }

    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
      }
    });

    // Validation helper
    function validateField(input, errorEl, validatorFn, errorMsg) {
      const val = input.value.trim();
      const isValid = validatorFn(val);
      if (!isValid) {
        input.classList.add('input-error');
        if (errorEl) {
          errorEl.textContent = errorMsg;
          errorEl.style.display = 'block';
        }
        return false;
      } else {
        input.classList.remove('input-error');
        if (errorEl) {
          errorEl.textContent = '';
          errorEl.style.display = 'none';
        }
        return true;
      }
    }

    // Real-time input error clearing
    const fields = [
      { id: 'syllabus-name', errId: 'err-syllabus-name' },
      { id: 'syllabus-phone', errId: 'err-syllabus-phone' },
      { id: 'syllabus-email', errId: 'err-syllabus-email' },
      { id: 'syllabus-status', errId: 'err-syllabus-status' },
      { id: 'syllabus-batch', errId: 'err-syllabus-batch' }
    ];

    fields.forEach(({ id, errId }) => {
      const el = document.getElementById(id);
      const errEl = document.getElementById(errId);
      if (el) {
        el.addEventListener('input', () => {
          el.classList.remove('input-error');
          if (errEl) errEl.style.display = 'none';
        });
        el.addEventListener('change', () => {
          el.classList.remove('input-error');
          if (errEl) errEl.style.display = 'none';
        });
      }
    });

    // Format phone to digits only
    const phoneInput = document.getElementById('syllabus-phone');
    if (phoneInput) {
      phoneInput.addEventListener('input', function () {
        this.value = this.value.replace(/\D/g, '').slice(0, 10);
      });
    }

    // Form submission
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();

        const nameInput = document.getElementById('syllabus-name');
        const phoneInput = document.getElementById('syllabus-phone');
        const emailInput = document.getElementById('syllabus-email');
        const statusSelect = document.getElementById('syllabus-status');
        const batchSelect = document.getElementById('syllabus-batch');
        const messageTextarea = document.getElementById('syllabus-message');

        const errName = document.getElementById('err-syllabus-name');
        const errPhone = document.getElementById('err-syllabus-phone');
        const errEmail = document.getElementById('err-syllabus-email');
        const errStatus = document.getElementById('err-syllabus-status');
        const errBatch = document.getElementById('err-syllabus-batch');

        // Validation rules
        const isNameValid = validateField(
          nameInput,
          errName,
          (val) => val.length >= 2,
          'Please enter your full name (minimum 2 characters).'
        );

        const isPhoneValid = validateField(
          phoneInput,
          errPhone,
          (val) => /^[6-9]\d{9}$/.test(val.replace(/\s+/g, '')),
          'Please enter a valid 10-digit mobile number.'
        );

        const isEmailValid = validateField(
          emailInput,
          errEmail,
          (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
          'Please enter a valid email address.'
        );

        const isStatusValid = validateField(
          statusSelect,
          errStatus,
          (val) => val !== '' && val !== null,
          'Please select your current status.'
        );

        const isBatchValid = validateField(
          batchSelect,
          errBatch,
          (val) => val !== '' && val !== null,
          'Please select your preferred batch.'
        );

        if (!isNameValid || !isPhoneValid || !isEmailValid || !isStatusValid || !isBatchValid) {
          // Focus first invalid element
          const firstInvalid = form.querySelector('.input-error');
          if (firstInvalid) firstInvalid.focus();
          return;
        }

        // Disable button & show loading state
        submitBtn.disabled = true;
        const originalBtnHtml = submitBtn.innerHTML;
        submitBtn.innerHTML = `<span>Submitting Enquiry...</span>`;

        // Prepare lead payload
        const lead = {
          type: 'syllabus_enquiry',
          fullName: nameInput.value.trim(),
          mobileNumber: phoneInput.value.trim(),
          emailAddress: emailInput.value.trim(),
          currentStatus: statusSelect.value,
          preferredBatch: batchSelect.value,
          message: messageTextarea ? messageTextarea.value.trim() : '',
          course: 'SAP SD Training in Hyderabad',
          source: 'Download Syllabus Modal',
          timestamp: new Date().toISOString()
        };

        // 1. Persist lead in localStorage
        try {
          const syllabusLeads = JSON.parse(localStorage.getItem('sv_curiotech_syllabus_leads') || '[]');
          syllabusLeads.push(lead);
          localStorage.setItem('sv_curiotech_syllabus_leads', JSON.stringify(syllabusLeads));

          const allLeads = JSON.parse(localStorage.getItem('sv_curiotech_leads') || '[]');
          allLeads.push({
            name: lead.fullName,
            phone: lead.mobileNumber,
            email: lead.emailAddress,
            course: `${lead.course} (Status: ${lead.currentStatus}, Batch: ${lead.preferredBatch})`,
            message: lead.message,
            timestamp: lead.timestamp
          });
          localStorage.setItem('sv_curiotech_leads', JSON.stringify(allLeads));
          console.info('SV CurioTech Syllabus Lead Captured:', lead);
        } catch (storageErr) {
          console.warn('LocalStorage unavailable:', storageErr);
        }

        // 2. Dispatch to external endpoint if configured
        if (window.SV_CURIOTECH_CONFIG.enquiryApiEndpoint) {
          try {
            fetch(window.SV_CURIOTECH_CONFIG.enquiryApiEndpoint, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(lead),
              mode: 'cors'
            }).catch((err) => console.warn('Webhook dispatch notice:', err));
          } catch (fetchErr) {
            console.warn('Endpoint error:', fetchErr);
          }
        }

        // Simulate seamless submission & display confirmation
        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHtml;

          // Render summary details in success view
          if (successSummary) {
            successSummary.innerHTML = `
              <div style="display: grid; grid-template-columns: auto 1fr; gap: 4px 12px; font-size: 0.82rem;">
                <span style="color: #64748B; font-weight: 600;">Name:</span>
                <span style="color: #0F1E2A; font-weight: 700;">${lead.fullName}</span>
                <span style="color: #64748B; font-weight: 600;">Mobile:</span>
                <span style="color: #0F1E2A;">+91 ${lead.mobileNumber}</span>
                <span style="color: #64748B; font-weight: 600;">Email:</span>
                <span style="color: #0F1E2A;">${lead.emailAddress}</span>
                <span style="color: #64748B; font-weight: 600;">Profile:</span>
                <span style="color: #0F1E2A;">${lead.currentStatus}</span>
                <span style="color: #64748B; font-weight: 600;">Batch:</span>
                <span style="color: #0F1E2A;">${lead.preferredBatch} Batch</span>
              </div>
            `;
          }

          // Build WhatsApp quick connect URL
          if (whatsappBtn) {
            const waNumber = window.SV_CURIOTECH_CONFIG.whatsappNumber || '916361702540';
            const waText =
              `Hello SV CurioTech! I just requested the SAP SD Course Syllabus.\n\n` +
              `• Name: ${lead.fullName}\n` +
              `• Phone: +91 ${lead.mobileNumber}\n` +
              `• Email: ${lead.emailAddress}\n` +
              `• Profile: ${lead.currentStatus}\n` +
              `• Preferred Batch: ${lead.preferredBatch}` +
              (lead.message ? `\n• Message: ${lead.message}` : '');
            whatsappBtn.href = `https://wa.me/${waNumber}?text=${encodeURIComponent(waText)}`;
          }

          // Transition to success view
          formView.style.display = 'none';
          successView.style.display = 'block';

          // Reset the form so if user reopens later they can submit a new inquiry
          form.reset();
        }, 400);
      });
    }

    // Provide global method to open modal programmatically
    window.openSyllabusEnquiryModal = openModal;
    window.closeSyllabusEnquiryModal = closeModal;
  }

  // Initialize once DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSyllabusModal);
  } else {
    initSyllabusModal();
  }
})();
