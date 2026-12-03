/**
 * SV CurioTech - SAP SD Interview Room
 * Realistic interview questions categorized by core modules with expandable suggested answers
 */

const interviewData = [
  {
    category: "fundamentals",
    categoryLabel: "Fundamentals",
    question: "Can you explain the end-to-end Order-to-Cash (O2C) cycle in SAP SD?",
    answer: "The Order-to-Cash process represents the standard commercial lifecycle: 1) Pre-sales (Inquiry VA11, Quotation VA21), 2) Sales Order processing (VA01), where items, quantities, pricing, and ATP checks are validated, 3) Outbound Delivery creation (VL01N) for logistical staging, 4) Picking and Packing (VL02N / LT03), 5) Post Goods Issue (PGI) transferring ownership and reducing inventory, 6) Billing Document creation (VF01) generating customer invoices, and 7) Payment posting in SAP FI (F-28) clearing customer open items.",
    tip: "In interviews, emphasize the FI/MM integration points at PGI and Billing to stand out from purely theoretical candidates."
  },
  {
    category: "fundamentals",
    categoryLabel: "Fundamentals",
    question: "What is an Incompletion Log and how is it configured?",
    answer: "An Incompletion Log ensures that users cannot save or process sales documents without filling essential business data (such as payment terms, gross weight, or Incoterms). It is configured via T-Code OVA2 where fields are assigned to an Incompletion Procedure, and assigned to document headers or item categories via VUA2/VUA4. A 'Status Group' determines which downstream processes (delivery, billing, or pricing) are blocked until the missing fields are entered.",
    tip: "Mention that it prevents logistics or financial issues before orders reach warehouse personnel."
  },
  {
    category: "enterprise",
    categoryLabel: "Enterprise Structure",
    question: "How is a Sales Area formed, and why can a Sales Organization not be assigned to multiple Company Codes?",
    answer: "A Sales Area is the unique triad of Sales Organization + Distribution Channel + Division. In SAP's architectural design, a Sales Organization represents the legal sales entity responsible for product warranties and sales liability within a specific company. Because legal statutory financial accounting is consolidated at the Company Code level, one Sales Organization can belong to only one Company Code (1:1 relationship), although a Company Code can possess multiple Sales Organizations.",
    tip: "State clearly that Plants, however, can be assigned to multiple Sales Organizations via SPRO."
  },
  {
    category: "documents",
    categoryLabel: "Sales Documents",
    question: "What controls whether an item in a sales order is relevant for delivery and pricing?",
    answer: "The Item Category controls the behavioral characteristics of line items. In T-Code VOV7, configuration flags define: Item Relevant for Delivery, Pricing Relevance (e.g., standard price, free-of-charge, or statistical), Schedule Line Allowed, Bill of Material (BOM) explosion, and Billing Relevance (order-related vs delivery-related).",
    tip: "Give concrete examples: Standard item category TAN is relevant for both delivery and pricing, whereas TATX (text item) is relevant for neither, and TANN is free-of-charge (pricing irrelevant)."
  },
  {
    category: "documents",
    categoryLabel: "Sales Documents",
    question: "Explain Schedule Line Categories and how they are determined.",
    answer: "Schedule line categories contain delivery dates and confirmed quantities. Configured in VOV6, they determine whether an item triggers an Availability Check (ATP) and Transfer of Requirements (TOR) to MRP, and specify the Movement Type for goods issue (e.g., movement 601 for standard deliveries). Determination is made in VOV5 based on: Item Category + MRP Type of the material.",
    tip: "Common standard schedule line categories: CP (MRP relevant with ATP), CN (No MRP, no ATP)."
  },
  {
    category: "pricing",
    categoryLabel: "Pricing",
    question: "Walk through the SAP Condition Technique for Pricing.",
    answer: "The Condition Technique follows a 5-pillar structure: 1) Condition Tables (define field combinations like Customer/Material), 2) Access Sequence (defines the priority search order across tables), 3) Condition Types (represent business elements like PR00 base price, K004 discount, MWST tax), 4) Pricing Procedure (groups condition types in sequence with calculation logic and sub-totals), and 5) Pricing Determination (assigns the procedure based on Sales Area + Customer Pricing Procedure + Document Pricing Procedure).",
    tip: "Interviewers frequently test this. Knowing the exact sequence (Table -> Access Sequence -> Condition Type -> Procedure -> Determination) is crucial."
  },
  {
    category: "shipping",
    categoryLabel: "Shipping & Delivery",
    question: "How does SAP automatically determine the Shipping Point in a sales order?",
    answer: "SAP determines the Shipping Point automatically using three parameters configured in T-Code OVL2: Shipping Condition (from Customer Master Sales Area view or Sales Document Type) + Loading Group (from Material Master Sales: General/Plant view) + Delivering Plant (determined from Customer-Material Info Record, Customer Master, or Material Master). Formula: Shipping Condition + Loading Group + Plant = Shipping Point.",
    tip: "Always remember: If determination is missing or misconfigured in OVL2, the order item cannot be scheduled or delivered."
  },
  {
    category: "billing",
    categoryLabel: "Billing",
    question: "How does Revenue Account Determination work between SAP SD and SAP FI?",
    answer: "Revenue Account Determination automatically routes sales invoice amounts to appropriate General Ledger (GL) accounts without manual intervention. In T-Code VKOA, SAP evaluates: Application (V) + Condition Type (KOFI/KOFAC) + Chart of Accounts + Sales Organization + Customer Account Assignment Group + Material Account Assignment Group + Account Key (ERL for revenue, ERS for sales deductions) to pinpoint the exact GL account.",
    tip: "Explain that Account Keys (like ERL, ERS, MWS) are assigned to condition types inside the SD Pricing Procedure (V/08)."
  },
  {
    category: "integration",
    categoryLabel: "Integration",
    question: "Describe the integration touchpoints between SD and MM, and SD and FI.",
    answer: "SD-MM Integration: 1) Availability Check (ATP) verifies MM stock levels, 2) Post Goods Issue (PGI) triggers movement type 601, reducing MM inventory balance, 3) Third-party sales orders automatically trigger Purchase Requisitions in MM. SD-FI Integration: 1) PGI debits Cost of Goods Sold and credits Inventory, 2) Billing invoice debits Customer Accounts Receivable and credits Revenue and Sales Tax GLs via VKOA.",
    tip: "Clarify that SD consultants must coordinate with FI consultants for tax codes (MWST) and account assignments."
  },
  {
    category: "scenarios",
    categoryLabel: "Real-Time Scenarios",
    question: "A user reports: 'Sales Order is confirmed, but when creating Outbound Delivery in VL01N, system says No items available for delivery.' How do you troubleshoot this?",
    answer: "I check five common root causes: 1) Delivery Due Date: Has the requested delivery schedule date been reached? 2) Shipping Point: Is the user entering the correct shipping point in VL01N matching the order line item? 3) Delivery Block: Is there a credit block, delivery block, or incompletion block on the header/item? 4) Confirmed Quantity: Did the ATP check confirm stock on or before the selection date? 5) Route / Factory Calendar: Is the warehouse open on the planned goods issue date?",
    tip: "Consulting interviewers love this answer because it demonstrates structured operational diagnostic skills rather than rote textbook memorization."
  }
];

function initInterviewRoom() {
  const tabsContainer = document.getElementById('interview-tabs');
  const qaContainer = document.getElementById('interview-qa-container');
  if (!tabsContainer || !qaContainer) return;

  const categories = [
    { id: 'all', label: 'All Categories' },
    { id: 'fundamentals', label: 'SD Fundamentals' },
    { id: 'enterprise', label: 'Enterprise Structure' },
    { id: 'documents', label: 'Sales Documents' },
    { id: 'pricing', label: 'Pricing (Condition Technique)' },
    { id: 'shipping', label: 'Shipping & Delivery' },
    { id: 'billing', label: 'Billing & FI' },
    { id: 'integration', label: 'Cross-Module Integration' },
    { id: 'scenarios', label: 'Real-Time Scenarios' }
  ];

  tabsContainer.innerHTML = categories.map((cat, idx) => `
    <button class="interview-tab-btn ${idx === 0 ? 'active' : ''}" data-cat="${cat.id}">
      ${cat.label}
    </button>
  `).join('');

  function renderQuestions(selectedCategory) {
    const filtered = selectedCategory === 'all' 
      ? interviewData 
      : interviewData.filter(item => item.category === selectedCategory);

    qaContainer.innerHTML = filtered.map((item, idx) => `
      <div class="interview-qa-item" data-index="${idx}">
        <div class="interview-question-header" role="button" tabindex="0">
          <div style="display: flex; align-items: center; gap: 10px;">
            <span class="badge badge-teal">${item.categoryLabel}</span>
            <span class="interview-question-title">${item.question}</span>
          </div>
          <span style="font-size: 0.75rem; color: var(--color-teal); font-weight: 700; white-space: nowrap;">Show Answer ▾</span>
        </div>
        <div class="interview-answer-drawer">
          <div class="interview-answer-body">
            <p>${item.answer}</p>
            ${item.tip ? `
              <div style="background: var(--color-warm-ivory); border-left: 3px solid var(--color-muted-bronze); padding: 8px 12px; border-radius: 4px; font-size: 0.8rem; margin-top: 8px;">
                <strong style="color: var(--color-navy);">Consulting Pro-Tip:</strong> ${item.tip}
              </div>
            ` : ''}
          </div>
        </div>
      </div>
    `).join('');

    const headers = qaContainer.querySelectorAll('.interview-question-header');
    headers.forEach(hdr => {
      hdr.addEventListener('click', () => {
        const parent = hdr.closest('.interview-qa-item');
        const isOpen = parent.classList.contains('expanded');
        const promptSpan = hdr.querySelector('span:last-child');

        // Toggle state
        if (isOpen) {
          parent.classList.remove('expanded');
          promptSpan.textContent = 'Show Answer ▾';
        } else {
          parent.classList.add('expanded');
          promptSpan.textContent = 'Hide Answer ▴';
        }
      });
    });
  }

  const tabBtns = tabsContainer.querySelectorAll('.interview-tab-btn');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderQuestions(btn.getAttribute('data-cat'));
    });
  });

  renderQuestions('all');
}

document.addEventListener('DOMContentLoaded', initInterviewRoom);
