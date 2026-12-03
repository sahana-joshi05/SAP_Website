/**
 * SV CurioTech - SAP SD Interactive Practice
 * Application-style single interactive quiz testing 10 core SAP SD topics
 */

const practiceQuestions = [
  {
    topic: "SAP SD Fundamentals",
    question: "What is the primary operational purpose of the SAP Sales and Distribution (SD) module?",
    options: [
      "Managing shop-floor machinery and plant maintenance schedules",
      "Governing the complete Order-to-Cash (O2C) cycle from customer inquiry to commercial invoice",
      "Purchasing raw materials from external suppliers and handling vendor evaluations",
      "Calculating corporate income tax filings and generating statutory balance sheets"
    ],
    correctIndex: 1,
    explanation: "SAP SD governs the entire commercial lifecycle (Order-to-Cash), managing customer relations, sales quotations, sales orders, pricing condition procedures, shipping deliveries, and customer billing."
  },
  {
    topic: "Organizational Structure",
    question: "In SAP SD Enterprise Structure, which three organizational units combine to form a 'Sales Area'?",
    options: [
      "Company Code, Plant, and Storage Location",
      "Sales Organization, Distribution Channel, and Division",
      "Purchasing Organization, Purchasing Group, and Plant",
      "Credit Control Area, Business Area, and Controlling Area"
    ],
    correctIndex: 1,
    explanation: "A Sales Area is the fundamental organizational unit for all sales transactions, defined strictly by the combination of Sales Organization + Distribution Channel + Division. All customer master records and pricing condition records reside at the Sales Area level."
  },
  {
    topic: "Customer Master Data (S/4HANA)",
    question: "In SAP S/4HANA, which modern master data architecture replaces the legacy customer/vendor transaction codes (XD01/VD01)?",
    options: [
      "Material Master (MM01)",
      "Business Partner (BP) with customer roles (FLCU00 / FLCU01)",
      "Purchasing Info Record (ME11)",
      "Cost Center Accounting (KS01)"
    ],
    correctIndex: 1,
    explanation: "In SAP S/4HANA, the Business Partner (BP) approach consolidates all customer and vendor master data under a single unified entity. Transactions like XD01 and VD01 redirect to transaction BP with roles FLCU00 (Financials) and FLCU01 (Sales Area)."
  },
  {
    topic: "Sales Order Processing",
    question: "Which standard SAP transaction code is used to create a new Standard Sales Order?",
    options: [
      "VA01",
      "VL01N",
      "VF01",
      "VK11"
    ],
    correctIndex: 0,
    explanation: "VA01 creates sales orders (with VA02 to modify and VA03 to display). In comparison, VL01N creates outbound deliveries, VF01 creates billing invoices, and VK11 creates pricing condition records."
  },
  {
    topic: "Pricing & Condition Technique",
    question: "What is the primary role of an 'Access Sequence' in the SAP SD Condition Technique for pricing?",
    options: [
      "It restricts sales representatives from viewing confidential pricing discounts",
      "It defines the hierarchical search strategy across condition tables from most specific to most general",
      "It calculates the physical transit time between the warehouse and the customer site",
      "It locks the sales order when credit limit is exceeded"
    ],
    correctIndex: 1,
    explanation: "An Access Sequence (T-Code V/07) instructs the SAP pricing engine where to look for a valid price record—checking the most specific table first (e.g. Customer + Material) and falling back to general tables (e.g. Material only) if no match is found."
  },
  {
    topic: "Delivery Processing",
    question: "Which transaction code and document initiates warehouse fulfillment, picking, and packing?",
    options: [
      "Quotation creation in VA21",
      "Outbound Delivery creation in VL01N",
      "Invoice creation in VF01",
      "Purchase Order creation in ME21N"
    ],
    correctIndex: 1,
    explanation: "The Outbound Delivery document (T-Code VL01N) serves as the shipping notification and logistics authorization, triggering warehouse picking, handling unit packing, and shipping point staging."
  },
  {
    topic: "Post Goods Issue (PGI)",
    question: "At which specific stage does warehouse inventory officially reduce and accounting Cost of Goods Sold (COGS) post?",
    options: [
      "When the customer inquiry is received in VA11",
      "When the sales order is saved in VA01",
      "When Post Goods Issue (PGI Movement 601) is executed in VL02N",
      "When the final billing invoice is printed in VF01"
    ],
    correctIndex: 2,
    explanation: "Post Goods Issue (PGI) triggers inventory deduction in SAP MM via movement type 601 and generates an automatic accounting document in SAP FI debiting Cost of Goods Sold and crediting Inventory."
  },
  {
    topic: "Billing & Revenue Integration",
    question: "Which SPRO configuration tool automatically maps billing document lines to FI General Ledger revenue accounts without manual clerk entry?",
    options: [
      "VKOA (Revenue Account Determination)",
      "OVA8 (Credit Management)",
      "OVL2 (Shipping Point Determination)",
      "VOV8 (Sales Document Types)"
    ],
    correctIndex: 0,
    explanation: "Revenue Account Determination (T-Code VKOA) maps billing amounts to exact General Ledger accounts by evaluating Application (V), Chart of Accounts, Sales Org, Customer/Material Account Groups, and Account Keys (e.g., ERL for revenue, MWS for tax)."
  },
  {
    topic: "Sales Document Types",
    question: "What is the standard SAP Document Type code for a Standard Sales Order?",
    options: [
      "OR (Standard Order)",
      "QT (Quotation)",
      "RE (Returns Order)",
      "FD (Free of Charge Delivery)"
    ],
    correctIndex: 0,
    explanation: "'OR' is the standard SAP document type for customer sales orders configured in T-Code VOV8. QT represents quotations, RE represents returns, and FD represents free-of-charge deliveries."
  },
  {
    topic: "Real-Time Business Scenarios",
    question: "A sales order is saved with confirmed quantities, but when creating Outbound Delivery in VL01N, SAP says: 'No items available for delivery'. What is the most likely cause?",
    options: [
      "The customer exceeded their credit threshold triggering an automated delivery block in OVA8, or the delivery date has not reached the confirmed schedule date",
      "The client computer monitor resolution is unsupported",
      "Outbound deliveries can only be created by the Finance accounting team in VF01",
      "The material description contains lower-case characters"
    ],
    correctIndex: 0,
    explanation: "Common causes in live consulting: 1) Credit Management (OVA8) placed an automated delivery block due to overdue invoices or credit limit breach (VKM1/VKM4). 2) The shipping date in VL01N precedes the confirmed ATP schedule line date."
  }
];

function initInteractivePractice() {
  let currentIndex = 0;
  let score = 0;
  let hasAnswered = false;

  const topicBadge = document.getElementById("quiz-topic-badge");
  const stepCount = document.getElementById("quiz-step-count");
  const progressBar = document.getElementById("quiz-progress-bar");
  const questionText = document.getElementById("quiz-question-text");
  const optionsGrid = document.getElementById("quiz-options-grid");
  const feedbackBox = document.getElementById("quiz-feedback-box");
  const nextBtn = document.getElementById("quiz-next-btn");
  const completionCard = document.getElementById("quiz-completion-card");
  const quizActiveBox = document.getElementById("quiz-active-box");
  const finalScoreEl = document.getElementById("quiz-final-score");
  const finalPctEl = document.getElementById("quiz-final-pct");
  const finalVerdictEl = document.getElementById("quiz-final-verdict");
  const restartBtn = document.getElementById("quiz-restart-btn");

  if (!questionText || !optionsGrid) return;

  function loadQuestion(index) {
    hasAnswered = false;
    const q = practiceQuestions[index];

    topicBadge.textContent = q.topic;
    stepCount.textContent = `Question ${index + 1} of ${practiceQuestions.length}`;
    const pct = ((index + 1) / practiceQuestions.length) * 100;
    progressBar.style.width = `${pct}%`;

    questionText.textContent = q.question;
    feedbackBox.style.display = "none";
    feedbackBox.className = "quiz-feedback-card";
    feedbackBox.innerHTML = "";
    nextBtn.style.display = "none";

    const letters = ["A", "B", "C", "D"];
    optionsGrid.innerHTML = q.options.map((opt, i) => `
      <button type="button" class="quiz-option-card" data-index="${i}">
        <span class="quiz-option-pill">${letters[i]}</span>
        <span class="quiz-option-content">${opt}</span>
      </button>
    `).join("");

    const optionCards = optionsGrid.querySelectorAll(".quiz-option-card");
    optionCards.forEach(card => {
      card.addEventListener("click", () => {
        if (hasAnswered) return;
        hasAnswered = true;
        const selectedIndex = parseInt(card.getAttribute("data-index"), 10);
        handleAnswer(selectedIndex, optionCards, q);
      });
    });
  }

  function handleAnswer(selectedIndex, cards, q) {
    cards.forEach((card, idx) => {
      card.disabled = true;
      if (idx === q.correctIndex) {
        card.classList.add("correct");
      } else if (idx === selectedIndex) {
        card.classList.add("incorrect");
      }
    });

    const isCorrect = selectedIndex === q.correctIndex;
    if (isCorrect) {
      score++;
      feedbackBox.className = "quiz-feedback-card feedback-correct";
      feedbackBox.innerHTML = `
        <div style="font-weight: 700; margin-bottom: 4px; display: flex; align-items: center; gap: 6px;">
          <span>✓ Correct Answer!</span>
        </div>
        <p style="margin: 0; font-size: 0.875rem; line-height: 1.55;">${q.explanation}</p>
      `;
    } else {
      feedbackBox.className = "quiz-feedback-card feedback-incorrect";
      feedbackBox.innerHTML = `
        <div style="font-weight: 700; margin-bottom: 4px; display: flex; align-items: center; gap: 6px;">
          <span>✕ Incorrect</span>
        </div>
        <p style="margin: 0; font-size: 0.875rem; line-height: 1.55;">${q.explanation}</p>
      `;
    }

    feedbackBox.style.display = "block";

    if (currentIndex < practiceQuestions.length - 1) {
      nextBtn.style.display = "inline-flex";
      nextBtn.textContent = "Next Question →";
    } else {
      nextBtn.style.display = "inline-flex";
      nextBtn.textContent = "View Final Results ✓";
    }
  }

  function showCompletion() {
    quizActiveBox.style.display = "none";
    completionCard.style.display = "block";

    const percentage = Math.round((score / practiceQuestions.length) * 100);
    finalScoreEl.textContent = `${score} / ${practiceQuestions.length}`;
    finalPctEl.textContent = `${percentage}% Accuracy`;

    if (percentage >= 80) {
      finalVerdictEl.textContent = "Excellent Aptitude! You have a solid natural grasp of enterprise sales and logistics logic. Our 3-month course will elevate you to consultant-grade configuration competency.";
    } else if (percentage >= 50) {
      finalVerdictEl.textContent = "Good Potential! You understand basic commercial concepts. Our live instructor-led training will systematically clarify SPRO configuration and cross-module touchpoints.";
    } else {
      finalVerdictEl.textContent = "Great starting point! No previous SAP experience is required for this course. We start right from the fundamentals and build your expertise step by step.";
    }
  }

  nextBtn.addEventListener("click", () => {
    if (currentIndex < practiceQuestions.length - 1) {
      currentIndex++;
      loadQuestion(currentIndex);
    } else {
      showCompletion();
    }
  });

  restartBtn.addEventListener("click", () => {
    currentIndex = 0;
    score = 0;
    completionCard.style.display = "none";
    quizActiveBox.style.display = "block";
    loadQuestion(0);
  });

  loadQuestion(0);
}

document.addEventListener("DOMContentLoaded", initInteractivePractice);
