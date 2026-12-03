/**
 * SV CurioTech - Enquiry Drawer & Quick Booking Experience
 * Opens an accessible, high-conversion side drawer from any CTA on the page
 */

const VERIFIED_PHONE = "+916361702540";
const VERIFIED_WA = "916361702540";

function initEnquiryDrawer() {
  const drawer = document.getElementById('enquiry-drawer');
  const backdrop = document.getElementById('enquiry-backdrop');
  const closeBtn = document.getElementById('enquiry-drawer-close');
  const form = document.getElementById('drawer-enquiry-form');
  const alertBox = document.getElementById('drawer-form-alert');
  const submitBtn = document.getElementById('drawer-submit-btn');

  if (!drawer || !backdrop) return;

  function openDrawer(prefillTopic = '') {
    drawer.classList.add('open');
    backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';

    if (prefillTopic) {
      const msgInput = document.getElementById('drawer-message');
      if (msgInput && !msgInput.value) {
        msgInput.value = `I am interested in: ${prefillTopic}`;
      }
    }
  }

  function closeDrawer() {
    drawer.classList.remove('open');
    backdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  // Bind to all demo and counselling buttons across the page
  document.querySelectorAll('.btn-open-demo-drawer').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const topic = btn.getAttribute('data-topic') || '';
      openDrawer(topic);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      closeDrawer();
    }
  });

  // Validation & Form Submission
  if (form) {
    function validateInput(input, errEl, validator, msg) {
      const val = input.value.trim();
      if (!validator(val)) {
        input.classList.add('invalid');
        errEl.textContent = msg;
        errEl.classList.add('visible');
        return false;
      } else {
        input.classList.remove('invalid');
        errEl.classList.remove('visible');
        return true;
      }
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const nameInput = document.getElementById('drawer-name');
      const phoneInput = document.getElementById('drawer-phone');
      const emailInput = document.getElementById('drawer-email');
      const batchInput = document.getElementById('drawer-batch');
      const bgInput = document.getElementById('drawer-background');
      const msgInput = document.getElementById('drawer-message');

      const nameErr = document.getElementById('drawer-err-name');
      const phoneErr = document.getElementById('drawer-err-phone');
      const emailErr = document.getElementById('drawer-err-email');
      const batchErr = document.getElementById('drawer-err-batch');

      const isNameValid = validateInput(nameInput, nameErr, v => v.length >= 2, 'Please enter your full name (at least 2 characters).');
      const isPhoneValid = validateInput(phoneInput, phoneErr, v => /^[6-9]\d{9}$/.test(v.replace(/\s+/g, '')), 'Please enter a valid 10-digit Indian mobile number.');
      const isEmailValid = validateInput(emailInput, emailErr, v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), 'Please enter a valid email address.');
      const isBatchValid = validateInput(batchInput, batchErr, v => v !== '', 'Please select your preferred batch schedule.');

      if (!isNameValid || !isPhoneValid || !isEmailValid || !isBatchValid) {
        return;
      }

      submitBtn.disabled = true;
      submitBtn.innerHTML = `Registering Seat...`;

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `Confirm Free Demo Registration`;

        const waText = encodeURIComponent(
          `Hello SV CurioTech! I would like to book a free demo class for the SAP SD Course in Hyderabad.\n\n` +
          `• Full Name: ${nameInput.value.trim()}\n` +
          `• Mobile: ${phoneInput.value.trim()}\n` +
          `• Email: ${emailInput.value.trim()}\n` +
          `• Preferred Batch: ${batchInput.value}\n` +
          `• Background: ${bgInput.value || 'Not specified'}\n` +
          (msgInput.value.trim() ? `• Notes: ${msgInput.value.trim()}` : '')
        );

        const waUrl = `https://wa.me/${VERIFIED_WA}?text=${waText}`;

        alertBox.className = 'form-status-alert success';
        alertBox.innerHTML = `
          <strong>Demo Seat Reserved!</strong><br>
          Thank you, ${nameInput.value.trim()}. Our lead coordinator will contact you on ${phoneInput.value.trim()} with upcoming session timings and meeting links.<br><br>
          <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-top: 6px;">
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-orange" style="background: #25D366; border-color: #25D366;">
              Chat on WhatsApp Now
            </a>
            <a href="tel:${VERIFIED_PHONE}" class="btn btn-sm btn-outline-petrol">
              Call Direct: +91 6361702540
            </a>
          </div>
        `;

        form.reset();
      }, 500);
    });
  }
}

document.addEventListener('DOMContentLoaded', initEnquiryDrawer);
