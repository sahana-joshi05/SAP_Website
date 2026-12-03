/**
 * SV CurioTech - SAP SD Beginner Knowledge Quiz
 * Interactive 5-question preview with immediate feedback and scoring
 */

const quizQuestions = [
  {
    question: "What is the primary business focus of the SAP SD (Sales and Distribution) module?",
    options: [
      "Managing shop-floor production work centers and machine maintenance",
      "Handling the complete Order-to-Cash cycle from customer inquiry to invoice collection",
      "Purchasing raw materials and negotiating vendor master contracts",
      "Calculating annual company tax liabilities and preparing statutory audit reports"
    ],
    correctIndex: 1,
    explanation: "SAP SD governs the entire commercial sales lifecycle (Order-to-Cash), managing customer relations, sales quotations, sales orders, delivery shipments, pricing condition techniques, and customer billing."
  },
  {
    question: "Which SAP transaction code is commonly used to create a standard Sales Order?",
    options: [
      "MM01",
      "VF01",
      "VA01",
      "VL01N"
    ],
    correctIndex: 2,
    explanation: "VA01 creates sales orders (with VA02 for modifications and VA03 for display). In contrast, MM01 creates materials, VF01 generates billing documents, and VL01N creates outbound deliveries."
  },
  {
    question: "In SAP SD Enterprise Structure, which three units combine to form a 'Sales Area'?",
    options: [
      "Company Code, Plant, and Storage Location",
      "Sales Organization, Distribution Channel, and Division",
      "Purchasing Organization, Purchasing Group, and Plant",
      "Credit Control Area, Business Area, and Controlling Area"
    ],
    correctIndex: 1,
    explanation: "A Sales Area is the fundamental organizational unit for sales transactions, defined strictly by the combination of Sales Organization + Distribution Channel + Division. All customer master sales data and pricing condition records exist at the Sales Area level."
  },
  {
    question: "At which specific stage in the Order-to-Cash cycle does physical inventory reduce and the accounting entry for Cost of Goods Sold (COGS) occur?",
    options: [
      "When the Sales Order is saved in VA01",
      "When the Outbound Delivery is generated in VL01N",
      "When Post Goods Issue (PGI) is confirmed in VL02N",
      "When the commercial Billing Invoice is printed in VF01"
    ],
    correctIndex: 2,
    explanation: "Post Goods Issue (PGI) is the critical operational point where inventory balance physically drops, ownership transfers, and SAP automatically creates material and accounting documents debiting Cost of Goods Sold and crediting Inventory."
  },
  {
    question: "In SAP SD Pricing Configuration, what is the role of an 'Access Sequence'?",
    options: [
      "It provides password security for sales managers approving discounts",
      "It defines the search strategy that SAP follows from the most specific to most general condition tables to find a valid price",
      "It determines the physical loading route taken by delivery trucks",
      "It controls the sequence in which users log in to the SAP GUI"
    ],
    correctIndex: 1,
    explanation: "In the SAP Condition Technique, an Access Sequence is a predefined search hierarchy. It instructs the pricing engine to search for valid pricing condition records (e.g., first looking for a specific Customer-Material price, and if not found, falling back to a general Material price)."
  }
];

function initQuiz() {
  let currentIndex = 0;
  let score = 0;
  let answered = false;

  const questionEl = document.getElementById('quiz-question');
  const optionsEl = document.getElementById('quiz-options');
  const stepIndicator = document.getElementById('quiz-step');
  const scoreBadge = document.getElementById('quiz-score');
  const feedbackBox = document.getElementById('quiz-feedback');
  const nextBtn = document.getElementById('quiz-next-btn');
  const restartBtn = document.getElementById('quiz-restart-btn');

  if (!questionEl || !optionsEl) return;

  function loadQuestion(index) {
    answered = false;
    const q = quizQuestions[index];
    stepIndicator.textContent = `Question ${index + 1} of ${quizQuestions.length}`;
    scoreBadge.textContent = `Score: ${score} / ${quizQuestions.length}`;
    questionEl.textContent = q.question;
    feedbackBox.className = 'quiz-feedback-box';
    feedbackBox.innerHTML = '';
    nextBtn.style.display = 'none';
    restartBtn.style.display = 'none';

    optionsEl.innerHTML = q.options.map((opt, i) => `
      <button class="quiz-option-btn" data-index="${i}">
        <span class="quiz-option-letter">${String.fromCharCode(65 + i)}</span>
        <span>${opt}</span>
      </button>
    `).join('');

    const buttons = optionsEl.querySelectorAll('.quiz-option-btn');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        const selectedIndex = parseInt(btn.getAttribute('data-index'), 10);
        handleSelection(selectedIndex, buttons, q);
      });
    });
  }

  function handleSelection(selectedIndex, buttons, q) {
    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.correctIndex) {
        btn.classList.add('correct');
      } else if (idx === selectedIndex) {
        btn.classList.add('incorrect');
      }
    });

    const isCorrect = selectedIndex === q.correctIndex;
    if (isCorrect) {
      score++;
      scoreBadge.textContent = `Score: ${score} / ${quizQuestions.length}`;
      feedbackBox.className = 'quiz-feedback-box show correct';
      feedbackBox.innerHTML = `<strong>Correct!</strong> ${q.explanation}`;
    } else {
      feedbackBox.className = 'quiz-feedback-box show incorrect';
      feedbackBox.innerHTML = `<strong>Not quite.</strong> ${q.explanation}`;
    }

    if (currentIndex < quizQuestions.length - 1) {
      nextBtn.style.display = 'inline-flex';
      nextBtn.textContent = 'Next Question →';
    } else {
      showSummary();
    }
  }

  function showSummary() {
    questionEl.textContent = `Quiz Completed! Your Score: ${score} out of ${quizQuestions.length}`;
    optionsEl.innerHTML = `
      <div style="background: var(--color-warm-ivory); padding: 1.5rem; border-radius: 8px; border: 1px solid var(--color-ivory-dark); text-align: center;">
        <h4 style="color: var(--color-navy); margin-bottom: 0.5rem;">
          ${score >= 4 ? 'Impressive! You have great aptitude for SAP SD concepts.' : 'Good start! SAP SD concepts will become crystal clear during our structured live training.'}
        </h4>
        <p style="font-size: 0.875rem; color: var(--color-charcoal); margin-bottom: 1rem;">
          This interactive check is designed for self-evaluation. Our course starts right from the basics and builds your expertise up to advanced S/4HANA configurations.
        </p>
        <a href="#enquiry" class="btn btn-teal btn-sm">Book a Free Live Demo Class</a>
      </div>
    `;
    restartBtn.style.display = 'inline-flex';
    nextBtn.style.display = 'none';
  }

  nextBtn.addEventListener('click', () => {
    if (currentIndex < quizQuestions.length - 1) {
      currentIndex++;
      loadQuestion(currentIndex);
    }
  });

  restartBtn.addEventListener('click', () => {
    currentIndex = 0;
    score = 0;
    loadQuestion(0);
  });

  loadQuestion(0);
}

document.addEventListener('DOMContentLoaded', initQuiz);
