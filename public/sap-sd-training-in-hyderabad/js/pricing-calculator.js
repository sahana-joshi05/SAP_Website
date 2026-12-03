/**
 * SV CurioTech - Pricing Procedure Explorer
 * Dynamic Pricing Calculator & Condition Technique Interactive Engine
 */

const pricingConcepts = {
  condition_type: {
    title: "Condition Type (e.g. PR00, K004, MWST)",
    tcode: "V/06",
    definition: "A Condition Type represents a distinct commercial element of pricing—such as a base price, a volume discount, an expedited freight charge, or a statutory tax.",
    practicalExample: "PR00 represents the standard unit price. K004 represents a customer-specific discount percentage. KF00 represents freight surcharge per shipment.",
    businessRole: "Defines the calculation type (percentage, fixed amount, or quantity-dependent), condition class, and whether manual price overrides are permitted by sales reps."
  },
  access_sequence: {
    title: "Access Sequence (Search Strategy)",
    tcode: "V/07",
    definition: "An Access Sequence is a systematic search strategy that SAP follows to find valid pricing data, searching from the most specific business condition to the most general.",
    practicalExample: "When pricing a laptop, SAP first checks Table 005 (Customer + Material). If a special negotiated price exists, it uses it. If not found, it falls back to Table 004 (Material Price).",
    businessRole: "Ensures preferential negotiated contracts take precedence over standard list prices without needing manual sales desk intervention."
  },
  condition_record: {
    title: "Condition Record (Master Data)",
    tcode: "VK11",
    definition: "The actual master data record entered by pricing administrators containing numerical rates, validity date ranges, and volume scale tiers.",
    practicalExample: "For Material MAT-IT-8840, pricing creates a record valid from 01-Jan-2026 to 31-Dec-2026 stating: 1 to 9 units = ₹65,000; 10+ units = ₹61,750.",
    businessRole: "Allows sales leadership to manage promotional pricing and seasonal discounts without requiring technical IT configuration."
  },
  pricing_procedure: {
    title: "Pricing Procedure (Calculation Schema)",
    tcode: "V/08",
    definition: "A master calculation schema that groups multiple condition types in precise mathematical sequence, executing formulas, sub-totals, and account key assignments.",
    practicalExample: "Step 10: PR00 Base Price -> Step 20: K004 Discount (subtracted from Step 10) -> Step 30: Subtotal Net 1 -> Step 40: KF00 Freight -> Step 50: MWST 18% Tax -> Step 60: Total.",
    businessRole: "Acts as the central accounting and legal contract ensuring consistent pricing, discount governance, and automated revenue GL account determination."
  }
};

function initPricingCalculator() {
  const baseInput = document.getElementById('calc-base-price');
  const discountInput = document.getElementById('calc-discount');
  const freightInput = document.getElementById('calc-freight');
  const taxRateInput = document.getElementById('calc-tax-rate');

  const baseDisplay = document.getElementById('calc-disp-base');
  const discountDisplay = document.getElementById('calc-disp-discount');
  const subtotal1Display = document.getElementById('calc-disp-sub1');
  const freightDisplay = document.getElementById('calc-disp-freight');
  const taxDisplay = document.getElementById('calc-disp-tax');
  const netTotalDisplay = document.getElementById('calc-disp-total');

  const conceptTabs = document.querySelectorAll('.pricing-concept-tab');
  const conceptTitle = document.getElementById('pricing-concept-title');
  const conceptTcode = document.getElementById('pricing-concept-tcode');
  const conceptDef = document.getElementById('pricing-concept-def');
  const conceptEx = document.getElementById('pricing-concept-ex');
  const conceptRole = document.getElementById('pricing-concept-role');

  if (!baseInput || !discountInput) return;

  function calculate() {
    const base = Math.max(0, parseFloat(baseInput.value) || 0);
    const discountPercent = Math.max(0, Math.min(100, parseFloat(discountInput.value) || 0));
    const freight = Math.max(0, parseFloat(freightInput.value) || 0);
    const taxRate = Math.max(0, parseFloat(taxRateInput.value) || 0);

    const discountAmount = base * (discountPercent / 100);
    const subtotal1 = Math.max(0, base - discountAmount);
    const taxableAmount = subtotal1 + freight;
    const taxAmount = taxableAmount * (taxRate / 100);
    const grandTotal = taxableAmount + taxAmount;

    const fmt = num => '₹' + Math.round(num).toLocaleString('en-IN');

    baseDisplay.textContent = fmt(base);
    discountDisplay.textContent = `- ${fmt(discountAmount)} (${discountPercent}%)`;
    subtotal1Display.textContent = fmt(subtotal1);
    freightDisplay.textContent = `+ ${fmt(freight)}`;
    taxDisplay.textContent = `+ ${fmt(taxAmount)} (${taxRate}%)`;
    netTotalDisplay.textContent = fmt(grandTotal);
  }

  [baseInput, discountInput, freightInput, taxRateInput].forEach(inp => {
    if (inp) inp.addEventListener('input', calculate);
  });

  function renderConcept(key) {
    const data = pricingConcepts[key];
    if (!data) return;
    conceptTitle.textContent = data.title;
    conceptTcode.textContent = `T-Code: ${data.tcode}`;
    conceptDef.textContent = data.definition;
    conceptEx.textContent = data.practicalExample;
    conceptRole.textContent = data.businessRole;
  }

  conceptTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      conceptTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderConcept(tab.getAttribute('data-concept'));
    });
  });

  calculate();
  renderConcept('condition_type');
}

document.addEventListener('DOMContentLoaded', initPricingCalculator);
