/**
 * SV CurioTech - Can You Find the SAP SD Error?
 * Interactive troubleshooting challenge testing real enterprise diagnostics
 */

const mistakeScenarios = [
  {
    id: 1,
    title: "Scenario 1: The Zero-Price Sales Order Mystery",
    situation: "A sales representative enters a standard sales order for 20 Industrial Valves in VA01. The line item appears, but Net Value shows ₹0.00 and the system flags a mandatory pricing error preventing save.",
    options: [
      { text: "The customer has an overdue invoice from last quarter.", correct: false },
      { text: "No valid Condition Record exists for condition type PR00 in VK11, or the order pricing date falls outside the validity date range.", correct: true },
      { text: "The warehouse shipping dock is temporarily closed for physical counting.", correct: false },
      { text: "The sales representative lacks ABAP programmer authorizations.", correct: false }
    ],
    explanation: "In SAP SD, PR00 is typically marked as a 'Mandatory' condition in the Pricing Procedure (V/08). If no condition record was maintained in VK11 for the Customer-Material or Material combination, or if the order date is outside the record's validity period, SAP cannot calculate a base price and halts document save.",
    troubleshooting: "Go to VA02 -> Item Conditions -> Click 'Analysis' button. The pricing analysis tree shows exactly which condition tables were searched and why access failed."
  },
  {
    id: 2,
    title: "Scenario 2: The Blocked Delivery in VL01N",
    situation: "Sales Order #450001092 was saved with confirmed quantity, but when the logistics clerk runs VL01N to create the Outbound Delivery, SAP returns: 'No items available for delivery'.",
    options: [
      { text: "The customer exceeded their credit limit triggering an automated delivery block in Credit Management (OVA8), or the delivery selection date precedes the confirmed schedule line date.", correct: true },
      { text: "The SAP GUI client color theme was customized incorrectly.", correct: false },
      { text: "Outbound deliveries must always be created in Finance transaction VF01.", correct: false },
      { text: "The material description contains special punctuation symbols.", correct: false }
    ],
    explanation: "Two standard reasons cause this error: 1) Dynamic Credit Check (OVA8) placed an automated delivery block on the order due to overdue receivables or credit exposure breach (check VKM1/VKM4). 2) The clerk entered today's date in VL01N, but the schedule line was confirmed for next week.",
    troubleshooting: "Check VA03 Header Status -> Credit Status. Then verify the Item Schedule Lines tab for the exact 'Confirmed Delivery Date' and shipping point match."
  },
  {
    id: 3,
    title: "Scenario 3: The Unreleased Billing Invoice",
    situation: "Invoice #90012480 was generated in VF01 referencing the outbound delivery, but its posting status shows 'Error in Account Determination' and no FI accounting document was generated.",
    options: [
      { text: "The warehouse laser printer ran out of pre-printed invoice stationery.", correct: false },
      { text: "In T-Code VKOA, the G/L revenue or tax account assignment is missing for the combination of Sales Org + Chart of Accounts + Account Key (ERL/MWS).", correct: true },
      { text: "The customer has already made cash payment before invoice printing.", correct: false },
      { text: "Standard billing documents cannot exceed 10 line items in SAP.", correct: false }
    ],
    explanation: "Revenue Account Determination (VKOA) is the automated bridge between SD billing and FI general ledgers. If a new material account assignment group or customer account group was assigned without maintaining the corresponding GL account in VKOA for account key ERL (revenue) or MWS (tax), the billing document saves but cannot release to FI.",
    troubleshooting: "Open invoice in VF02 -> Environment -> Account Determination Analysis -> Revenue Accounts. SAP highlights the missing condition row in red."
  },
  {
    id: 4,
    title: "Scenario 4: Incomplete Customer Order",
    situation: "When clicking Save on an export sales order in VA01, a dialog immediately halts the transaction: 'Document is incomplete. You cannot process delivery until resolved'.",
    options: [
      { text: "An Incompletion Log Procedure (OVA2) detected missing mandatory fields such as Incoterms, Payment Terms, or Gross Weight.", correct: true },
      { text: "The SAP ECC application server was rebooted during peak hours.", correct: false },
      { text: "The customer is not registered in the company's corporate directory.", correct: false },
      { text: "Export sales orders require a manual approval from the ABAP database admin.", correct: false }
    ],
    explanation: "Incompletion Control (OVA2/VUA2) defines which fields are mandatory for sales processing. If a sales rep leaves Incoterms (e.g., FOB Hyderabad) or shipping conditions blank, the status group configured on the procedure blocks downstream delivery and billing.",
    troubleshooting: "Click 'Edit' -> 'Incompletion Log' inside VA02. SAP presents an interactive checklist of missing fields; clicking each item navigates directly to the exact screen."
  },
  {
    id: 5,
    title: "Scenario 5: Requested Quantity Pushed Forward",
    situation: "A priority customer requests 50 servers for delivery this Friday. Upon entering the order in VA01, SAP confirms zero units for this Friday and schedules the entire delivery for 30 days later.",
    options: [
      { text: "The customer master record has expired and needs renewal.", correct: false },
      { text: "The ATP (Available-to-Promise) check detected zero unrestricted warehouse stock, and backward scheduling calculated that replenishment will take 30 days.", correct: true },
      { text: "Standard SAP restricts sales orders to a maximum of 5 servers per order.", correct: false },
      { text: "The sales division is configured for weekend delivery only.", correct: false }
    ],
    explanation: "The Available-to-Promise (ATP) check evaluates current unrestricted stock, safety stock, planned purchase orders, and production schedules. If stock is unavailable, forward scheduling calculates pick/pack time, transit time, and production lead time to propose the earliest feasible date.",
    troubleshooting: "Inspect T-Code CO09 (Availability Overview) or MD04 (Stock/Requirements List) for Material + Plant 1000 to analyze open sales requirements and inward receipts."
  }
];

function initMistakeChallenge() {
  let currentIndex = 0;
  let score = 0;
  let answered = false;

  const titleEl = document.getElementById('challenge-title');
  const sitEl = document.getElementById('challenge-situation');
  const optionsEl = document.getElementById('challenge-options');
  const feedbackEl = document.getElementById('challenge-feedback');
  const nextBtn = document.getElementById('challenge-next-btn');
  const restartBtn = document.getElementById('challenge-restart-btn');
  const progressEl = document.getElementById('challenge-progress');
  const scoreEl = document.getElementById('challenge-score');

  if (!titleEl || !optionsEl) return;

  function loadScenario(index) {
    answered = false;
    const sc = mistakeScenarios[index];
    progressEl.textContent = `Scenario ${index + 1} of ${mistakeScenarios.length}`;
    scoreEl.textContent = `Score: ${score} / ${mistakeScenarios.length}`;
    titleEl.textContent = sc.title;
    sitEl.textContent = sc.situation;

    feedbackEl.className = 'challenge-feedback-box';
    feedbackEl.innerHTML = '';
    nextBtn.style.display = 'none';
    restartBtn.style.display = 'none';

    optionsEl.innerHTML = sc.options.map((opt, i) => `
      <button class="challenge-option-btn" data-index="${i}">
        <span class="challenge-option-num">${String.fromCharCode(65 + i)}</span>
        <span>${opt.text}</span>
      </button>
    `).join('');

    const btns = optionsEl.querySelectorAll('.challenge-option-btn');
    btns.forEach(btn => {
      btn.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        const selIdx = parseInt(btn.getAttribute('data-index'), 10);
        handleSelection(selIdx, btns, sc);
      });
    });
  }

  function handleSelection(selIdx, btns, sc) {
    btns.forEach((btn, idx) => {
      btn.disabled = true;
      if (sc.options[idx].correct) {
        btn.classList.add('correct');
      } else if (idx === selIdx) {
        btn.classList.add('incorrect');
      }
    });

    const isCorrect = sc.options[selIdx].correct;
    if (isCorrect) {
      score++;
      scoreEl.textContent = `Score: ${score} / ${mistakeScenarios.length}`;
      feedbackEl.className = 'challenge-feedback-box show correct';
      feedbackEl.innerHTML = `
        <strong>Diagnostic Correct!</strong> ${sc.explanation}
        <div style="margin-top: 8px; font-size: 0.825rem; background: rgba(63, 112, 77, 0.1); padding: 8px 12px; border-radius: 4px;">
          <strong>Consulting Fix:</strong> ${sc.troubleshooting}
        </div>
      `;
    } else {
      feedbackEl.className = 'challenge-feedback-box show incorrect';
      feedbackEl.innerHTML = `
        <strong>Incorrect Diagnosis.</strong> ${sc.explanation}
        <div style="margin-top: 8px; font-size: 0.825rem; background: rgba(185, 56, 46, 0.1); padding: 8px 12px; border-radius: 4px;">
          <strong>Consulting Fix:</strong> ${sc.troubleshooting}
        </div>
      `;
    }

    if (currentIndex < mistakeScenarios.length - 1) {
      nextBtn.style.display = 'inline-flex';
    } else {
      showSummary();
    }
  }

  function showSummary() {
    titleEl.textContent = `Troubleshooting Challenge Complete!`;
    sitEl.textContent = `You scored ${score} out of ${mistakeScenarios.length}. Troubleshooting these exact real-world business scenarios is how our live training prepares you to speak like an experienced consultant in client interviews.`;
    optionsEl.innerHTML = `
      <div style="background: var(--color-parchment); padding: 1.5rem; border-radius: 6px; border: 1px solid var(--color-border-subtle); text-align: center;">
        <h4 style="color: var(--color-petrol); margin-bottom: 0.5rem;">
          ${score >= 4 ? 'Exceptional Diagnostic Aptitude!' : 'Solid Effort! These consulting diagnostics will become second nature in our live sessions.'}
        </h4>
        <p style="font-size: 0.875rem; margin-bottom: 1rem;">
          Our capstone project provides hours of guided hands-on troubleshooting just like this.
        </p>
        <button type="button" class="btn btn-orange btn-sm btn-open-demo-drawer">Book a Live Demo to Learn More</button>
      </div>
    `;
    restartBtn.style.display = 'inline-flex';
    nextBtn.style.display = 'none';
  }

  nextBtn.addEventListener('click', () => {
    if (currentIndex < mistakeScenarios.length - 1) {
      currentIndex++;
      loadScenario(currentIndex);
    }
  });

  restartBtn.addEventListener('click', () => {
    currentIndex = 0;
    score = 0;
    loadScenario(0);
  });

  loadScenario(0);
}

document.addEventListener('DOMContentLoaded', initMistakeChallenge);
