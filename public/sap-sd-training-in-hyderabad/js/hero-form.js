/**
 * SV CurioTech - Hero Section Enquiry Form Handler
 * Validates inputs, persists lead data, and generates direct WhatsApp handoffs
 */

const ADMISSIONS_PHONE = "+916361702540";
const ADMISSIONS_WA = "916361702540";

function initHeroEnquiryForm() {
  const form = document.getElementById("hero-enquiry-form");
  const alertBox = document.getElementById("hero-form-alert");
  const submitBtn = document.getElementById("hero-submit-btn");

  if (!form) return;

  function validateInput(input, errEl, validator, errorMsg) {
    const val = input.value.trim();
    if (!validator(val)) {
      input.classList.add("input-error");
      errEl.textContent = errorMsg;
      errEl.style.display = "block";
      return false;
    } else {
      input.classList.remove("input-error");
      errEl.textContent = "";
      errEl.style.display = "none";
      return true;
    }
  }

  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const nameInput = document.getElementById("hero-name");
    const phoneInput = document.getElementById("hero-phone");
    const emailInput = document.getElementById("hero-email");
    const courseInput = document.getElementById("hero-course");
    const messageInput = document.getElementById("hero-message");

    const errName = document.getElementById("err-hero-name");
    const errPhone = document.getElementById("err-hero-phone");
    const errEmail = document.getElementById("err-hero-email");

    const isNameValid = validateInput(nameInput, errName, val => val.length >= 2, "Please enter your full name (minimum 2 characters).");
    const isPhoneValid = validateInput(phoneInput, errPhone, val => /^[6-9]\d{9}$/.test(val.replace(/\s+/g, '')), "Please enter a valid 10-digit Indian mobile number.");
    const isEmailValid = validateInput(emailInput, errEmail, val => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val), "Please enter a valid email address.");

    if (!isNameValid || !isPhoneValid || !isEmailValid) {
      return;
    }

    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span>Processing Demo Request...</span>`;

    // Save lead data locally so inquiries are never lost
    const leadData = {
   name: nameInput.value.trim(),
  phone: phoneInput.value.trim(),
  email: emailInput.value.trim(),
  course: courseInput ? courseInput.value : "SAP SD (Sales & Distribution)",
  message: messageInput ? messageInput.value.trim() : "",
  timestamp: new Date().toISOString()
};

try {
  const response = await fetch("/api/lead", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: leadData.name,
      phone: leadData.phone,
      email: leadData.email,
      course: leadData.course,
      message: leadData.message,
      variant: "course-info",
      source: window.location.href,
      submittedAt: new Date().toISOString(),
    }),
  });

  const result = await response.json();

  if (!response.ok || !result.ok) {
    throw new Error(result.error || "Lead submission failed.");
  }
} catch (error) {
  submitBtn.disabled = false;
  submitBtn.innerHTML = "Submit Enquiry";

  alertBox.className = "hero-form-alert alert-error";
  alertBox.innerHTML = `
    <strong>We could not submit your enquiry.</strong>
    Please try again, call us, or contact us through WhatsApp.
  `;
  alertBox.style.display = "block";

  return;
}

    

    try {
      const existingLeads = JSON.parse(localStorage.getItem("sv_curiotech_leads") || "[]");
      existingLeads.push(leadData);
      localStorage.setItem("sv_curiotech_leads", JSON.stringify(existingLeads));
      console.log("SV CurioTech Lead Persisted:", leadData);
    } catch (err) {
      console.warn("Storage warning:", err);
    }

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = `Submit Enquiry`;

      let msgText = `Hello SV CurioTech! I would like to enquire about the SAP SD Training in Hyderabad.\n\n` +
        `• Full Name: ${leadData.name}\n` +
        `• Mobile: ${leadData.phone}\n` +
        `• Email: ${leadData.email}\n` +
        `• Course: ${leadData.course}`;

      if (leadData.message) {
        msgText += `\n• Note: ${leadData.message}`;
      }

      const waUrl = `https://wa.me/${ADMISSIONS_WA}?text=${encodeURIComponent(msgText)}`;

      alertBox.className = "hero-form-alert alert-success";
      alertBox.innerHTML = `
        <div style="font-weight: 700; font-size: 0.95rem; margin-bottom: 4px; color: #166534;">
          ✓ Enquiry Received Successfully!
        </div>
        <p style="margin: 0 0 10px 0; font-size: 0.85rem; line-height: 1.5; color: #1E293B;">
          Thank you, <strong>${leadData.name}</strong>. Our senior SAP SD course advisor will connect with you shortly on <strong>${leadData.phone}</strong> with batch schedules and detailed syllabus.
        </p>
        <div style="display: flex; gap: 8px; flex-wrap: wrap;">
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-whatsapp-rounded">
            Connect on WhatsApp Now
          </a>
          <a href="tel:${ADMISSIONS_PHONE}" class="btn btn-sm btn-call-rounded">
            Call: +91 6361702540
          </a>
        </div>
      `;
      alertBox.style.display = "block";

      form.reset();
    }, 400);
  });
}

document.addEventListener("DOMContentLoaded", initHeroEnquiryForm);
