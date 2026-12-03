/**
 * SV CurioTech - SAP SD Course Syllabus Accordion Manager
 * All 9 technical modules with full topics, transactions, and learning outcomes
 */

const syllabusModules = [
  {
    num: "01",
    title: "Introduction to SAP & the SD Module",
    summary: "ERP principles, SAP S/4HANA architecture, GUI/Fiori navigation, and core Order-to-Cash foundations.",
    topics: [
      "Enterprise Resource Planning (ERP) concepts & evolution from SAP R/3 to S/4HANA",
      "Overview of the SAP SD (Sales and Distribution) functional domain",
      "SAP GUI 8.0 & SAP Fiori Launchpad interface navigation and personalization",
      "End-to-end Order-to-Cash (O2C) high-level business cycle walkthrough",
      "Cross-functional touchpoints: How SD interacts with SAP MM, FI, and PP",
      "Understanding Client, Company Code, and Plant organizational layers",
      "Standard SAP transaction code mechanics & user role authorization overview"
    ]
  },
  {
    num: "02",
    title: "Enterprise Structure & Master Data Management",
    summary: "Sales organization setup, distribution channels, divisions, sales areas, customer master & material views.",
    topics: [
      "Defining organizational units in Enterprise Structure (SPRO / IMG)",
      "Sales Organization, Distribution Channel, Division & Sales Area combination",
      "Assignment of Sales Organizations to Company Codes and Plants",
      "Shipping Points and Loading Points configuration and assignments",
      "Customer Master Architecture (General Data, Company Code Data, Sales Area Data)",
      "S/4HANA Business Partner (BP) approach: Customer roles (FLCU00, FLCU01)",
      "Material Master SD Views: Sales Org 1, Sales Org 2, Sales: General/Plant",
      "Partner Determination Procedure: Sold-to, Ship-to, Bill-to, and Payer functions",
      "Customer-Material Info Records (CMIR - T-Code VD51/VD52)",
      "Condition Records master data structure overview (VK11)"
    ]
  },
  {
    num: "03",
    title: "Sales Document Processing & Configuration",
    summary: "Inquiries, Quotations, Standard Orders, Item Categories, Schedule Lines, and Copy Controls.",
    topics: [
      "Inquiry processing (VA11, VA12, VA13) & Quotation management (VA21, VA22, VA23)",
      "Standard Sales Order creation and maintenance (VA01, VA02, VA03)",
      "Sales Document Types configuration (VOV8): Structure, controls, number ranges",
      "Item Category determination & customization (VOV4, VOV7) for standard and text items",
      "Schedule Line Category determination & customization (VOV5, VOV6)",
      "Contracts (Value & Quantity) and Scheduling Agreements",
      "Copy Control configuration (VTAA, VTLA, VTFL) and data transfer routines",
      "Sales Document Flow analysis and item status tracking",
      "Incompletion Log procedure configuration (OVA2, VUA2)",
      "Text Determination and Output Proposal determination in sales documents"
    ]
  },
  {
    num: "04",
    title: "Pricing Procedures & Condition Technique",
    summary: "Condition types, tables, access sequences, calculation schemas, discounts, freight, and taxes.",
    topics: [
      "Fundamentals of the SAP Condition Technique in Sales and Distribution",
      "Condition Types configuration (V/06): Base Price (PR00), Discounts (K004/K007), Freight (KF00), Taxes (MWST)",
      "Condition Tables creation and field catalogs (V/03, V/04, V/05)",
      "Access Sequences setup and determination logic (V/07)",
      "Pricing Procedure (Calculation Schema) design and maintenance (V/08)",
      "Pricing Procedure Determination: Sales Area + Document Pricing Proc + Customer Pricing Proc (OVKK)",
      "Statistical conditions, manual price overrides, and pricing exclusion groups",
      "Condition Supplements and scales (Quantity, Value, Weight-based)",
      "Troubleshooting pricing errors using the Sales Order Pricing Analysis screen"
    ]
  },
  {
    num: "05",
    title: "Shipping, Delivery & Logistics Execution",
    summary: "Shipping point determination, route calculation, picking, packing, PGI, and ATP checks.",
    topics: [
      "Outbound Delivery document processing (VL01N, VL02N, VL03N)",
      "Shipping Point Determination rule: Plant + Shipping Condition + Loading Group (OVL2)",
      "Route Determination logic: Departure Zone + Shipping Condition + Transit Matrix + Destination Zone",
      "Warehouse Picking process: Integration with Transfer Orders (LT03) and EWM basics",
      "Packing functionality and Handling Unit (HU) management in delivery",
      "Post Goods Issue (PGI) execution: Material document generation & COGS posting",
      "Delivery blocks, delivery tolerances, and partial delivery controls",
      "Available-to-Promise (ATP) check & Transfer of Requirements (TOR) configuration (OVZ9)",
      "Backward and Forward delivery scheduling (transit time, loading time, pick/pack time)"
    ]
  },
  {
    num: "06",
    title: "Billing Documents & Revenue Posting",
    summary: "Invoice creation, debit/credit memos, account determination (VKOA), and SAP FI integration.",
    topics: [
      "Billing Document creation referencing delivery and orders (VF01, VF02, VF03)",
      "Standard Billing Types: Commercial Invoice (F2), Pro-forma (F5/F8), Returns Credit (G2), Debit Memo (L2)",
      "Billing cancellation procedures and invoice corrections (VF11)",
      "Revenue Account Determination (VKOA): Chart of Accounts, Sales Org, Account Key, GL assignment",
      "Financial Accounting (FI) document flow and real-time reconciliation",
      "Billing blocks and release procedures to Financial Accounting",
      "Output Determination for commercial invoices, PDF generation, and EDI transmission (VV31)"
    ]
  },
  {
    num: "07",
    title: "Credit Management & Special Business Processes",
    summary: "Credit checks, credit exposure, returns, free-of-charge, consignment, and third-party sales.",
    topics: [
      "Credit Management configuration (Simple vs Dynamic credit checks in OVA8)",
      "Credit exposure monitoring and blocked order release workflow (VKM1, VKM3)",
      "Customer Returns processing (Order Type RE, Return Delivery, Credit Memo G2)",
      "Free-of-Charge deliveries and subsequent deliveries free of charge (FD, SD)",
      "Consignment Sales cycle: Fill-up (CF), Issue (CI), Pick-up (CP), and Returns (CONR)",
      "Third-Party Order Processing: Automatic Purchase Requisition trigger to SAP MM",
      "Individual Purchase Orders (IPO) and Intercompany Sales overview",
      "Sales, delivery, and billing blocks management and authorization roles"
    ]
  },
  {
    num: "08",
    title: "Cross-Module Integration, Reporting & S/4HANA",
    summary: "MM, FI, PP integration touchpoints, standard SD reports, Fiori apps, and S/4HANA innovations.",
    topics: [
      "SD-MM Integration: Master material synchronization, PGI movement 601, third-party procurement",
      "SD-FI Integration: Revenue account determination, customer open items, tax postings",
      "SD-PP Integration: Production order confirmation, make-to-order (MTO) vs make-to-stock (MTS)",
      "Standard Sales Reports: Sales orders list (VA05), Billing documents list (VF05), Delivery list (VL06O)",
      "SAP Fiori Apps for Sales: Sales Order Fulfillment, Track Sales Orders, Manage Customer Invoices",
      "Key architectural differences: SAP ECC 6.0 vs SAP S/4HANA SD (simplified data models, MATDOC, ACDOCA, BP)"
    ]
  },
  {
    num: "09",
    title: "Capstone Project, Troubleshooting & Career Readiness",
    summary: "Real-time implementation project, configuration documentation, resume tuning, and mock interviews.",
    topics: [
      "End-to-end enterprise implementation simulation: Manufacturing & Distribution company business blueprint",
      "Configuring Enterprise Structure, Master Data, Pricing, and Logistics for the capstone client",
      "Writing Functional Specification (FS) documents for ABAP custom developments (RICEFW)",
      "Troubleshooting complex order-to-cash real-world errors and document inconsistencies",
      "SAP SD Consultant Resume & LinkedIn profile optimization targeting Hyderabad IT employers",
      "Technical mock interview sessions with realistic scenario questions and feedback",
      "Certification blueprint guidance for C_TS462 (SAP Certified Associate - SAP S/4HANA Sales)"
    ]
  }
];

function initSyllabusAccordion() {
  const container = document.getElementById('syllabus-accordion-container');
  if (!container) return;

  container.innerHTML = syllabusModules.map((mod, index) => `
    <div class="syllabus-module-card ${index === 0 ? 'expanded' : ''}" data-module="${index}">
      <div class="syllabus-module-header" role="button" tabindex="0" aria-expanded="${index === 0}">
        <div class="module-meta-group">
          <span class="module-num-tag">Module ${mod.num}</span>
          <div class="module-title-group">
            <h3>${mod.title}</h3>
            <p>${mod.summary}</p>
          </div>
        </div>
        <div class="module-expand-btn" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </div>
      </div>
      <div class="syllabus-module-body">
        <div class="syllabus-topics-grid">
          ${mod.topics.map(t => `<div class="syllabus-topic-item">${t}</div>`).join('')}
        </div>
      </div>
    </div>
  `).join('');

  const headers = container.querySelectorAll('.syllabus-module-header');
  headers.forEach(header => {
    header.addEventListener('click', () => {
      const card = header.closest('.syllabus-module-card');
      const isExpanded = card.classList.contains('expanded');

      // Keep page concise: collapse other modules unless user explicitly wants all
      container.querySelectorAll('.syllabus-module-card').forEach(c => {
        c.classList.remove('expanded');
        c.querySelector('.syllabus-module-header').setAttribute('aria-expanded', 'false');
      });

      if (!isExpanded) {
        card.classList.add('expanded');
        header.setAttribute('aria-expanded', 'true');
      }
    });

    header.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        header.click();
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', initSyllabusAccordion);
