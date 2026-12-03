/**
 * SV CurioTech - Interview Practice Workspace
 * Interactive question workstation with category selection, answer reveals, and progress tracking
 */

const interviewWorkspaceData = {
  fundamentals: [
    {
      q: "Can you explain the end-to-end Order-to-Cash (O2C) cycle in SAP SD?",
      thinkAbout: "Think about the chronological sequence from preliminary customer contact to final ledger clearing in FI.",
      answer: "The Order-to-Cash cycle encompasses 7 core stages: 1) Pre-sales Inquiry (VA11) & Quotation (VA21), 2) Sales Order processing (VA01) with master data, ATP checks, and pricing calculation, 3) Outbound Delivery (VL01N) for shipping point and route staging, 4) Warehouse Picking & Packing (VL02N / LT03), 5) Post Goods Issue (PGI) transferring ownership and reducing MM stock via movement 601, 6) Commercial Billing (VF01) creating customer invoices, and 7) Payment reconciliation in SAP FI (F-28) clearing open receivables.",
      proTip: "Highlighting the exact MM and FI integration handoffs at PGI and Billing proves to interviewers that you understand enterprise cross-module architecture."
    },
    {
      q: "What is an Incompletion Log and how is it configured in SPRO?",
      thinkAbout: "Consider which business problems arise if mandatory commercial fields are missing when orders reach warehouse staff.",
      answer: "An Incompletion Log ensures that users cannot save or process sales documents without entering mandatory operational data (e.g. Incoterms, payment terms, or gross weight). It is configured in T-Code OVA2 where fields are assigned to an Incompletion Procedure, and assigned to document headers or item categories via VUA2/VUA4. A 'Status Group' determines which downstream processes (delivery, billing, or pricing) are blocked until the missing fields are entered.",
      proTip: "Mention that it prevents logistics or financial issues before orders reach warehouse personnel."
    }
  ],
  documents: [
    {
      q: "What controls whether an item in a sales order is relevant for delivery and pricing?",
      thinkAbout: "Recall which configuration object in VOV7 defines line-level behavior.",
      answer: "The Item Category (configured in T-Code VOV7) controls line item behavior. Configuration switches dictate: Item Relevant for Delivery, Pricing Relevance (standard, statistical, or free), Schedule Line Allowed, Bill of Material (BOM) explosion, and Billing Relevance (delivery-related vs order-related). Determination occurs automatically in VOV4 based on Sales Document Type + Item Category Group + Usage + Higher-Level Item Category.",
      proTip: "Cite standard examples: TAN (standard stock item, relevant for both), TANN (free-of-charge bonus, delivery relevant, pricing excluded), and TATX (text note, neither)."
    },
    {
      q: "Explain Schedule Line Categories and how they are determined.",
      thinkAbout: "How does SAP know which movement type to trigger for goods issue and whether to check inventory?",
      answer: "Schedule Line Categories (configured in VOV6) define delivery dates, confirmed quantities, whether an Availability Check (ATP) is triggered, whether requirements transfer to MRP (TOR), and the physical Movement Type for goods issue (Movement 601 for standard sales). Determination is set in VOV5 based on: Item Category + MRP Type of the material.",
      proTip: "Common categories: CP (MRP relevant with ATP check) and CN (no MRP, no ATP)."
    }
  ],
  pricing: [
    {
      q: "Walk through the SAP Condition Technique for Pricing.",
      thinkAbout: "Remember the 5-pillar hierarchy from condition tables up to determination.",
      answer: "The Condition Technique follows 5 structured components: 1) Condition Tables (V/03) define field combinations (e.g., Customer/Material), 2) Access Sequence (V/07) defines the search priority from most specific to general tables, 3) Condition Types (V/06) represent commercial elements like PR00 base price or K004 discount, 4) Pricing Procedure (V/08) arranges condition types in mathematical sequence with calculation formulas and account keys, and 5) Pricing Determination (OVKK) assigns the procedure using: Sales Area + Document Pricing Proc + Customer Pricing Proc.",
      proTip: "Interviewers frequently test this. Reciting the exact 5-step sequence with T-Codes demonstrates authentic configuration experience."
    },
    {
      q: "How do you troubleshoot a pricing error when an order saves with an unexpected price?",
      thinkAbout: "Where in the sales order screen can you see the exact access sequence path taken by the engine?",
      answer: "I open the Sales Order in VA02, double-click the affected line item, select the 'Conditions' tab, and click the 'Analysis' button at the bottom. The Pricing Analysis tree displays every condition type in the calculation schema, every table checked in the access sequence, whether condition records were found or rejected, and why a specific condition type was or was not applied.",
      proTip: "This shows you diagnose problems systematically in standard SAP tools rather than guessing."
    }
  ],
  delivery: [
    {
      q: "How does SAP automatically determine the Shipping Point in an outbound delivery?",
      thinkAbout: "Which three master data parameters combine in OVL2 to determine shipping points?",
      answer: "SAP determines the Shipping Point automatically using three configuration parameters in T-Code OVL2: Shipping Condition (from Customer Master Sales Area view or Sales Document Type) + Loading Group (from Material Master Sales: General/Plant view) + Delivering Plant (from CMIR, Customer Master, or Material Master). Formula: Shipping Condition + Loading Group + Plant = Shipping Point.",
      proTip: "State clearly that if determination is missing in OVL2, the sales order line item cannot schedule deliveries."
    },
    {
      q: "What is the difference between Backward and Forward Delivery Scheduling?",
      thinkAbout: "What happens when requested delivery date cannot be met due to lead times?",
      answer: "When a customer requests a delivery date, SAP first runs Backward Scheduling: subtracting transit time, loading time, and pick/pack time from the requested delivery date to calculate the required material staging date. If that calculated staging date lies in the past, SAP switches automatically to Forward Scheduling: starting from today, adding lead times, and proposing the earliest confirmed delivery date.",
      proTip: "Explaining both backward and forward scheduling demonstrates deep logistics execution competence."
    }
  ],
  billing: [
    {
      q: "How does Revenue Account Determination work between SAP SD and SAP FI?",
      thinkAbout: "How does an invoice automatically credit revenue without the billing clerk choosing a GL account?",
      answer: "Revenue Account Determination automatically routes sales invoice amounts to correct General Ledger (GL) accounts without manual intervention. In T-Code VKOA, SAP evaluates: Application (V) + Condition Type (KOFI) + Chart of Accounts + Sales Organization + Customer Account Assignment Group + Material Account Assignment Group + Account Key (ERL for revenue, ERS for sales deductions) to pinpoint the exact GL account number.",
      proTip: "Clarify that Account Keys (such as ERL, ERS, MWS) are assigned to condition types inside the SD Pricing Procedure (V/08)."
    }
  ],
  integration: [
    {
      q: "Describe the integration touchpoints between SD and MM, and SD and FI.",
      thinkAbout: "What happens across modules during Post Goods Issue (PGI) and Billing?",
      answer: "SD-MM Integration: 1) Availability Check (ATP) verifies MM stock levels, 2) Post Goods Issue (PGI) triggers movement type 601, reducing MM inventory balance, 3) Third-party sales orders automatically trigger Purchase Requisitions in MM. SD-FI Integration: 1) PGI debits Cost of Goods Sold and credits Inventory, 2) Billing invoice debits Customer Accounts Receivable and credits Revenue and Sales Tax GLs via VKOA.",
      proTip: "Emphasize that SD consultants coordinate with FI consultants for tax codes (MWST) and customer reconciliation accounts."
    }
  ],
  troubleshooting: [
    {
      q: "A user reports: 'Order is confirmed, but when creating Outbound Delivery in VL01N, system says No items available for delivery.' How do you troubleshoot this?",
      thinkAbout: "Walk through the 5 common operational root causes in order.",
      answer: "I check five common root causes: 1) Delivery Due Date: Has the requested delivery schedule date been reached? 2) Shipping Point: Is the user entering the correct shipping point in VL01N matching the order line item? 3) Delivery Block: Is there a credit block, delivery block, or incompletion block on the header/item? 4) Confirmed Quantity: Did the ATP check confirm stock on or before the selection date? 5) Route / Factory Calendar: Is the warehouse open on the planned goods issue date?",
      proTip: "Structured root-cause enumeration is the single best way to prove real-world consulting readiness."
    }
  ]
};

function initInterviewWorkspace() {
  const catButtons = document.querySelectorAll('.workspace-cat-btn');
  const qText = document.getElementById('workspace-q-text');
  const thinkBox = document.getElementById('workspace-think-box');
  const ansBox = document.getElementById('workspace-ans-box');
  const ansContent = document.getElementById('workspace-ans-content');
  const proTipText = document.getElementById('workspace-protip-text');
  const revealBtn = document.getElementById('workspace-reveal-btn');
  const prevBtn = document.getElementById('workspace-prev-btn');
  const nextBtn = document.getElementById('workspace-next-btn');
  const progressTag = document.getElementById('workspace-progress-tag');
  const progressBar = document.getElementById('workspace-progress-fill');

  if (!qText || !revealBtn) return;

  let currentCategory = 'fundamentals';
  let currentIndex = 0;

  function loadQuestion() {
    const questions = interviewWorkspaceData[currentCategory] || interviewWorkspaceData['fundamentals'];
    const currentQ = questions[currentIndex];

    qText.textContent = currentQ.q;
    thinkBox.textContent = currentQ.thinkAbout;
    ansContent.textContent = currentQ.answer;
    proTipText.textContent = currentQ.proTip;

    ansBox.style.display = 'none';
    revealBtn.textContent = 'Reveal Suggested Answer ▾';
    revealBtn.classList.remove('btn-petrol');
    revealBtn.classList.add('btn-orange');

    progressTag.textContent = `Question ${currentIndex + 1} of ${questions.length} (${currentCategory.toUpperCase()})`;
    const pct = ((currentIndex + 1) / questions.length) * 100;
    if (progressBar) progressBar.style.width = `${pct}%`;

    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === questions.length - 1;
  }

  catButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      catButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.getAttribute('data-cat');
      currentIndex = 0;
      loadQuestion();
    });
  });

  revealBtn.addEventListener('click', () => {
    if (ansBox.style.display === 'none' || ansBox.style.display === '') {
      ansBox.style.display = 'block';
      revealBtn.textContent = 'Hide Answer ▴';
    } else {
      ansBox.style.display = 'none';
      revealBtn.textContent = 'Reveal Suggested Answer ▾';
    }
  });

  prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
      currentIndex--;
      loadQuestion();
    }
  });

  nextBtn.addEventListener('click', () => {
    const questions = interviewWorkspaceData[currentCategory];
    if (currentIndex < questions.length - 1) {
      currentIndex++;
      loadQuestion();
    }
  });

  loadQuestion();
}

document.addEventListener('DOMContentLoaded', initInterviewWorkspace);
