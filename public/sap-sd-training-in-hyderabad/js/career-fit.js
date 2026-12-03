/**
 * SV CurioTech - SAP Career Fit Finder
 * Interactive questionnaire providing personalized guidance on SAP SD suitability
 */

function initCareerFitFinder() {
  const form = document.getElementById('career-fit-form');
  const resultsCard = document.getElementById('career-fit-results');

  const fitScoreEl = document.getElementById('fit-score-badge');
  const fitSummaryEl = document.getElementById('fit-summary-text');
  const fitModulesList = document.getElementById('fit-modules-list');
  const fitSkillsList = document.getElementById('fit-skills-list');
  const fitRelatedList = document.getElementById('fit-related-list');
  const resetBtn = document.getElementById('career-fit-reset');

  if (!form || !resultsCard) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const profile = document.getElementById('fit-profile').value;
    const interest = document.getElementById('fit-interest').value;
    const background = document.getElementById('fit-background').value;
    const sapExp = document.getElementById('fit-sapexperience').value;

    let score = "High Fit (92% Alignment)";
    let summary = "";
    let modules = [];
    let skills = [];
    let related = [];

    if (interest === 'sales' || background === 'sales_exp') {
      score = "Exceptional Fit (96% Alignment)";
      summary = "Your prior exposure to customer sales ordering, commercial negotiations, or supply logistics translates effortlessly into SAP SD. You already understand why companies discount products and hold credit; our training gives you the software configuration mastery to build those processes in enterprise systems.";
      modules = [
        "Module 3: Sales Document Processing (VA01/VOV8)",
        "Module 4: Pricing & Condition Technique (V/08)",
        "Module 7: Credit Management & Special Sales"
      ];
      skills = ["Pricing Procedure Design", "Customer Partner Determination", "Order-to-Cash Workflow Optimization"];
      related = ["SAP MM (Procure-to-Pay Integration)", "SAP CRM / CX Solutions"];
    } else if (interest === 'finance') {
      score = "Strong Cross-Functional Fit (88% Alignment)";
      summary = "Your appreciation for accounting controls and revenue recognition makes you an ideal candidate to master the critical SD-FI integration layer. Companies highly value consultants who understand how sales invoices interface with Accounts Receivable and General Ledgers.";
      modules = [
        "Module 6: Billing Documents & Revenue Posting",
        "Module 4: Pricing & Tax Condition Determination",
        "Module 8: SD-FI Integration & S/4HANA Accounting"
      ];
      skills = ["VKOA Revenue Account Determination", "Credit Management (OVA8)", "Tax Condition Configuration"];
      related = ["SAP FICO (Financials & Controlling)", "SAP S/4HANA Finance"];
    } else if (interest === 'tech') {
      score = "Strong Functional-Consulting Fit (85% Alignment)";
      summary = "Your technical background provides a distinct edge in system architecture, table logic (VBAK, VBAP, VBRK), and writing Functional Specifications for ABAP developers. Transitioning to SAP SD allows you to combine software structure with high-visibility business consulting.";
      modules = [
        "Module 2: Enterprise Structure & Data Models",
        "Module 3: Copy Control Logic & Routines",
        "Module 9: Capstone RICEFW Specifications"
      ];
      skills = ["Functional Specification (FS) Writing", "Copy Control Customization", "Table & Document Flow Diagnostics"];
      related = ["SAP ABAP (Technical Development)", "SAP S/4HANA Architecture"];
    } else {
      score = "Promising Career Entry Fit (82% Alignment)";
      summary = "Starting fresh in SAP SD is a proven path for ambitious graduates and career changers. Because SAP SD is functional and business-logic oriented, our step-by-step curriculum builds your confidence from basic navigation through live system configuration.";
      modules = [
        "Module 1: Introduction to SAP & Navigation",
        "Module 2: Master Data Management (Business Partner)",
        "Module 9: Real-Time Capstone Project & Mock Interviews"
      ];
      skills = ["SAP GUI & Fiori Navigation", "End-to-End O2C Process Flow", "Customer Master Setup"];
      related = ["SAP MM (Materials Management)", "SAP SD Support Analyst Track"];
    }

    fitScoreEl.textContent = score;
    fitSummaryEl.textContent = summary;
    fitModulesList.innerHTML = modules.map(m => `<li>${m}</li>`).join('');
    fitSkillsList.innerHTML = skills.map(s => `<span class="badge badge-orange" style="margin-right: 6px; margin-bottom: 6px;">${s}</span>`).join('');
    fitRelatedList.innerHTML = related.map(r => `<li>${r}</li>`).join('');

    form.style.display = 'none';
    resultsCard.style.display = 'block';
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      resultsCard.style.display = 'none';
      form.style.display = 'block';
    });
  }
}

document.addEventListener('DOMContentLoaded', initCareerFitFinder);
