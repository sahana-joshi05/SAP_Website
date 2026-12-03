/**
 * SV CurioTech - Connected 9-Stage Learning Roadmap
 * Visual learning journey engine showing progressive competency development
 */

const roadmapStages = [
  {
    step: "01",
    name: "SAP Fundamentals & Navigation",
    tagline: "Architecture, GUI 8.0, and Fiori Launchpad Mastery",
    topics: "ERP evolution, SAP R/3 to S/4HANA architecture, client/company concepts, transaction codes, screen layouts, user parameters.",
    understanding: "You will understand how enterprise systems centralize business data and how to navigate SAP GUI and modern Fiori tiles with ease.",
    task: "Personalize SAP GUI favorites, explore menu trees, execute basic reporting commands, and verify user role authorizations."
  },
  {
    step: "02",
    name: "Enterprise Structure Modeling",
    tagline: "Building the Company's Commercial Framework in SPRO",
    topics: "Company Code, Plant, Storage Location, Sales Organization, Distribution Channel, Division, Sales Area, Shipping Points.",
    understanding: "You will master how multi-national corporations model their physical plants and legal sales entities within the backend Implementation Guide (IMG).",
    task: "Configure a complete enterprise hierarchy for a manufacturing client in Hyderabad and assign sales orgs to company codes."
  },
  {
    step: "03",
    name: "Master Data & Business Partners",
    tagline: "Customer BP Roles, Material Views, and CMIR",
    topics: "S/4HANA Business Partner (BP) architecture, Customer roles (FLCU00/FLCU01), Material Master sales views, Partner Determination.",
    understanding: "You will learn how customer relationship master data and product catalog parameters dictate automated order behavior.",
    task: "Create customer business partners with Sold-to/Ship-to functions, define CMIR info records, and set up delivering plant defaults."
  },
  {
    step: "04",
    name: "Sales Document Processing",
    tagline: "Inquiries, Quotations, Orders, Contracts & Incompletion Logs",
    topics: "Sales Document Types (VOV8), Item Categories (VOV7), Schedule Line Categories (VOV6), Incompletion Logs (OVA2), Copy Controls (VTAA).",
    understanding: "You will understand the business mechanics that control whether a line item can be delivered, priced, or billed.",
    task: "Configure custom order type 'ZOR', customize item category 'ZTAN', and define incompletion rules that block delivery if terms are missing."
  },
  {
    step: "05",
    name: "Pricing & Condition Technique",
    tagline: "Dynamic Pricing Procedures, Condition Types & Access Sequences",
    topics: "Condition Tables (V/03), Access Sequences (V/07), Condition Types (PR00, K004, KF00), Pricing Procedures (V/08), Pricing Analysis.",
    understanding: "You will master the most valued functional skill in SAP SD: creating automated calculation schemas for prices, discounts, and taxes.",
    task: "Build a multi-tier pricing calculation schema with volume discount scales and troubleshoot access failures using Pricing Analysis."
  },
  {
    step: "06",
    name: "Shipping, Delivery & Logistics",
    tagline: "Outbound Logistics, Picking, Packing, ATP, and PGI",
    topics: "Outbound Delivery (VL01N), Shipping Point Determination (OVL2), Route Determination, Warehouse Picking, Movement 601 (PGI), ATP.",
    understanding: "You will comprehend the physical fulfillment flow—how orders schedule shipping points, verify warehouse stock, and deduct inventory.",
    task: "Execute an outbound delivery document, confirm pick quantities, generate packing handling units, and post goods issue."
  },
  {
    step: "07",
    name: "Billing & Revenue Posting",
    tagline: "Invoicing, Credit Memos, and VKOA Account Determination",
    topics: "Commercial Invoices (VF01), Billing Types (F2, G2, L2), Cancellation (VF11), Revenue Account Determination (VKOA), FI Document Flow.",
    understanding: "You will learn how commercial invoices reconcile automatically with company financial ledgers without manual accounting entries.",
    task: "Configure VKOA account keys to route sales revenue and GST to designated GL accounts and verify FI reconciliation documents."
  },
  {
    step: "08",
    name: "Cross-Module Integration & S/4HANA",
    tagline: "Touchpoints with MM, FI, and PP & Real-Time Analytics",
    topics: "SD-MM stock integration, SD-FI general ledger posting, SD-PP production triggers, Fiori analytical apps, ECC vs S/4HANA differences.",
    understanding: "You will gain the cross-functional vision required of lead consultants, understanding how sales orders ripple across the supply chain.",
    task: "Process a third-party sales order triggering an automatic purchase requisition in MM and monitor fulfillment via Fiori apps."
  },
  {
    step: "09",
    name: "Real-Time Project & Career Readiness",
    tagline: "Capstone Implementation Blueprint, Testing & Mock Drills",
    topics: "End-to-end implementation simulation, Business Blueprint (BBP), Functional Specs (FS), Unit/Integration Testing, Resume tuning, Mock interviews.",
    understanding: "You will transition from technical student to job-ready consultant who can speak with authority about client implementations.",
    task: "Complete a full corporate implementation scenario from enterprise structure to final billing and present your solution in a mock interview."
  }
];

function initLearningRoadmap() {
  const stepsTrack = document.getElementById('roadmap-steps-track');
  const stageNumEl = document.getElementById('roadmap-stage-num');
  const stageNameEl = document.getElementById('roadmap-stage-name');
  const stageTagEl = document.getElementById('roadmap-stage-tag');
  const stageTopicsEl = document.getElementById('roadmap-stage-topics');
  const stageUnderEl = document.getElementById('roadmap-stage-under');
  const stageTaskEl = document.getElementById('roadmap-stage-task');
  const prevBtn = document.getElementById('roadmap-prev');
  const nextBtn = document.getElementById('roadmap-next');

  if (!stepsTrack || !stageNumEl) return;

  let activeIndex = 0;

  stepsTrack.innerHTML = roadmapStages.map((stage, idx) => `
    <button class="roadmap-step-node ${idx === 0 ? 'active' : ''}" data-index="${idx}">
      <span class="roadmap-node-num">${stage.step}</span>
      <span class="roadmap-node-title">${stage.name.split('&')[0].trim()}</span>
    </button>
  `).join('');

  const nodes = stepsTrack.querySelectorAll('.roadmap-step-node');

  function renderStage(index) {
    activeIndex = index;
    const stage = roadmapStages[index];
    stageNumEl.textContent = `Stage ${stage.step} of 09`;
    stageNameEl.textContent = stage.name;
    stageTagEl.textContent = stage.tagline;
    stageTopicsEl.textContent = stage.topics;
    stageUnderEl.textContent = stage.understanding;
    stageTaskEl.textContent = stage.task;

    nodes.forEach((node, i) => {
      if (i === index) {
        node.classList.add('active');
      } else if (i < index) {
        node.classList.add('completed');
        node.classList.remove('active');
      } else {
        node.classList.remove('active', 'completed');
      }
    });

    if (prevBtn) prevBtn.disabled = index === 0;
    if (nextBtn) nextBtn.disabled = index === roadmapStages.length - 1;
  }

  nodes.forEach((node, idx) => {
    node.addEventListener('click', () => renderStage(idx));
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (activeIndex > 0) renderStage(activeIndex - 1);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (activeIndex < roadmapStages.length - 1) renderStage(activeIndex + 1);
    });
  }

  renderStage(0);
}

document.addEventListener('DOMContentLoaded', initLearningRoadmap);
