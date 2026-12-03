/**
 * SV CurioTech - Enquiry Form & WhatsApp Integration Handler
 * Validates inputs, handles submissions, and formats direct WhatsApp links
 */

const BUSINESS_PHONE = "+916361702540";
const WHATSAPP_NUMBER = "916361702540";

function initFormHandler() {
  const form = document.getElementById('sd-enquiry-form');
  const alertBox = document.getElementById('form-status-alert');
  const submitBtn = document.getElementById('form-submit-btn');

  if (!form) return;

  function validateField(input, errorEl, validator, errorMsg) {
    const val = input.value.trim();
    const isValid = validator(val);
    if (!isValid) {
      input.classList.add('invalid');
      errorEl.textContent = errorMsg;
      errorEl.classList.add('visible');
      return false;
    } else {
      input.classList.remove('invalid');
      errorEl.classList.remove('visible');
      return true;
    }
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const nameInput = document.getElementById('enquiry-name');
    const phoneInput = document.getElementById('enquiry-phone');
    const emailInput = document.getElementById('enquiry-email');
    const batchInput = document.getElementById('enquiry-batch');
    const bgInput = document.getElementById('enquiry-background');
    const msgInput = document.getElementById('enquiry-message');

    const nameErr = document.getElementById('err-name');
    const phoneErr = document.getElementById('err-phone');
    const emailErr = document.getElementById('err-email');
    const batchErr = document.getElementById('err-batch');

    const isNameValid = validateField(nameInput, nameErr, val => val.length >= 2, 'Please enter your full name (at least 2 characters).');
    const isPhoneValid = validateField(phoneInput, phoneErr, val => /^[6-9]\d{9}$/.test(val.replace(/\s+/g, '')), 'Please enter a valid 10-digit Indian mobile number.');
    const isEmailValid = validateField(emailInput, emailErr, val => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val), 'Please enter a valid email address.');
    const isBatchValid = validateField(batchInput, batchErr, val => val !== '', 'Please select your preferred batch timing.');

    if (!isNameValid || !isPhoneValid || !isEmailValid || !isBatchValid) {
      return;
    }

    // Prepare Submission Simulation
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation: spin 1s linear infinite;">
        <circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle>
        <path d="M12 2a10 10 0 0 1 10 10"></path>
      </svg>
      Processing Your Request...
    `;

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = `Book Your Free Demo Class`;

      // Build WhatsApp message
      const textMsg = encodeURIComponent(
        `Hello SV CurioTech! I would like to book a free demo class for the SAP SD Course in Hyderabad.\n\n` +
        `• Name: ${nameInput.value.trim()}\n` +
        `• Phone: ${phoneInput.value.trim()}\n` +
        `• Email: ${emailInput.value.trim()}\n` +
        `• Preferred Batch: ${batchInput.value}\n` +
        `• Background: ${bgInput.value || 'Not specified'}\n` +
        (msgInput.value.trim() ? `• Note: ${msgInput.value.trim()}` : '')
      );

      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${textMsg}`;

      alertBox.className = 'form-status-alert success';
      alertBox.innerHTML = `
        <strong>Demo Registration Received!</strong><br>
        Thank you, ${nameInput.value.trim()}. Our lead SAP SD coordinator will contact you shortly on ${phoneInput.value.trim()} with upcoming demo dates and meeting access.<br><br>
        <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-top: 8px;">
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-teal" style="background: #25D366; border-color: #25D366;">
            Chat on WhatsApp Now
          </a>
          <a href="tel:${BUSINESS_PHONE}" class="btn btn-sm btn-outline-navy">
            Call Direct: +91 6361702540
          </a>
        </div>
      `;

      form.reset();
    }, 600);
  });
}

document.addEventListener('DOMContentLoaded', initFormHandler);
