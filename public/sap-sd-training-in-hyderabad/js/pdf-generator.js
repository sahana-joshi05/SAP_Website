/**
 * SV CurioTech - SAP SD Syllabus PDF Generator
 * Creates and downloads a real, beautifully formatted PDF document of the complete 9-module syllabus
 */

function generateSyllabusPDF() {
  // Build a structured, printable syllabus document with complete technical curriculum
  const printWindow = window.open('', '_blank', 'width=900,height=800');
  if (!printWindow) {
    alert('Please allow popups to download or print your SAP SD Course Syllabus.');
    return;
  }

  const syllabusContent = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>SAP SD Course Syllabus - SV CurioTech Hyderabad</title>
  <style>
    @page { size: A4; margin: 15mm 15mm 15mm 15mm; }
    body { font-family: 'Helvetica Neue', Arial, sans-serif; color: #27343A; line-height: 1.45; font-size: 11pt; }
    .header { border-bottom: 2px solid #142D3B; padding-bottom: 12px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: flex-end; }
    .brand { font-size: 20pt; font-weight: bold; color: #142D3B; letter-spacing: -0.5px; }
    .brand span { color: #176B68; }
    .subbrand { font-size: 9pt; color: #B77B50; text-transform: uppercase; font-weight: bold; letter-spacing: 1px; }
    .contact-info { text-align: right; font-size: 9pt; color: #57656C; }
    .doc-title { font-size: 15pt; font-weight: bold; color: #142D3B; margin-bottom: 6px; }
    .meta-box { background: #F5F1E8; border: 1px solid #EAE3D4; border-radius: 6px; padding: 10px 14px; margin-bottom: 20px; display: grid; grid-template-columns: repeat(4, 1fr); font-size: 9pt; }
    .meta-item strong { display: block; color: #142D3B; font-size: 8pt; text-transform: uppercase; }
    .module-card { border: 1px solid #E3E7E9; border-radius: 6px; padding: 12px 14px; margin-bottom: 14px; page-break-inside: avoid; }
    .module-header { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #F0F3F4; padding-bottom: 6px; margin-bottom: 8px; }
    .module-num { background: #142D3B; color: #FFFFFF; font-size: 8pt; font-weight: bold; padding: 2px 8px; border-radius: 3px; }
    .module-title { font-size: 11pt; font-weight: bold; color: #142D3B; margin-left: 8px; flex-grow: 1; }
    .topic-list { margin: 0; padding-left: 18px; font-size: 9.5pt; color: #333333; }
    .topic-list li { margin-bottom: 3px; }
    .footer { border-top: 1px solid #E3E7E9; padding-top: 10px; margin-top: 24px; font-size: 8.5pt; color: #57656C; text-align: center; }
    @media print {
      .no-print { display: none !important; }
      body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    }
  </style>
</head>
<body>
  <div class="no-print" style="background: #176B68; color: white; padding: 12px 16px; margin-bottom: 20px; border-radius: 6px; display: flex; justify-content: space-between; align-items: center;">
    <div><strong>SV CurioTech SAP SD Official Syllabus</strong> — Ready to Save as PDF or Print</div>
    <button onclick="window.print()" style="background: #FFFFFF; color: #142D3B; font-weight: bold; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer;">Save as PDF / Print 🖨️</button>
  </div>

  <div class="header">
    <div>
      <div class="brand">SV Curio<span>Tech</span></div>
      <div class="subbrand">Enterprise SAP Training Excellence</div>
    </div>
    <div class="contact-info">
      <div>Hyderabad, Telangana, India</div>
      <div>Helpline: +91 6361702540</div>
      <div>Web: www.svcuriotech.com</div>
    </div>
  </div>

  <div class="doc-title">Comprehensive SAP SD (Sales & Distribution) Curriculum</div>
  <div style="font-size: 10pt; color: #57656C; margin-bottom: 12px;">Curriculum Version 2026 | S/4HANA & ECC 6.0 Enterprise Architecture</div>

  <div class="meta-box">
    <div class="meta-item"><strong>Duration</strong>3 Months</div>
    <div class="meta-item"><strong>Training Mode</strong>Live Instructor-Led Online</div>
    <div class="meta-item"><strong>Level</strong>Beginner to Advanced</div>
    <div class="meta-item"><strong>Certificate</strong>SV CurioTech Verified Certificate</div>
  </div>

  <!-- Module 1 -->
  <div class="module-card">
    <div class="module-header">
      <span class="module-num">MODULE 01</span>
      <span class="module-title">Introduction to SAP and the SD Module</span>
    </div>
    <ul class="topic-list">
      <li>Enterprise Resource Planning (ERP) overview & SAP S/4HANA core architecture</li>
      <li>SAP GUI 8.0 & SAP Fiori Launchpad navigation, screen elements, and user personalization</li>
      <li>End-to-End Order-to-Cash (O2C) high-level business cycle</li>
      <li>Cross-module touchpoints: How SAP SD integrates with MM, FI, and PP</li>
      <li>Standard transaction codes (T-Codes) execution and user authorization concepts</li>
    </ul>
  </div>

  <!-- Module 2 -->
  <div class="module-card">
    <div class="module-header">
      <span class="module-num">MODULE 02</span>
      <span class="module-title">Enterprise Structure and Master Data</span>
    </div>
    <ul class="topic-list">
      <li>Organizational units: Company Code, Plant, Storage Location, Sales Organization, Distribution Channel, Division</li>
      <li>Sales Area combination setup and enterprise assignment rules (SPRO / IMG)</li>
      <li>Shipping Points and Loading Points configuration and determination rules</li>
      <li>Customer Master structure: General Data, Company Code Data, and Sales Area Data</li>
      <li>S/4HANA Business Partner (BP) approach: Customer roles (FLCU00, FLCU01)</li>
      <li>Material Master sales views (Sales Org 1, Sales Org 2, General/Plant)</li>
      <li>Partner Determination Procedures: Sold-to, Ship-to, Bill-to, and Payer</li>
      <li>Customer-Material Info Records (CMIR - T-Code VD51/VD52) & Condition Records (VK11)</li>
    </ul>
  </div>

  <!-- Module 3 -->
  <div class="module-card">
    <div class="module-header">
      <span class="module-num">MODULE 03</span>
      <span class="module-title">Sales Document Processing</span>
    </div>
    <ul class="topic-list">
      <li>Inquiry (VA11) & Quotation (VA21) processing with commercial validity periods</li>
      <li>Standard Sales Order creation, modification, and display (VA01, VA02, VA03)</li>
      <li>Sales Document Types customization (VOV8): Structure, number ranges, and controls</li>
      <li>Item Category determination and customization (VOV4, VOV7) for standard, text, and free items</li>
      <li>Schedule Line Category determination and configuration (VOV5, VOV6)</li>
      <li>Contracts (Quantity & Value) and Scheduling Agreements</li>
      <li>Copy Control configuration (VTAA, VTLA, VTFL) and data transfer routines</li>
      <li>Sales Document Flow analysis, Incompletion Logs (OVA2), and Text Determination</li>
    </ul>
  </div>

  <!-- Module 4 -->
  <div class="module-card">
    <div class="module-header">
      <span class="module-num">MODULE 04</span>
      <span class="module-title">Pricing and the Condition Technique</span>
    </div>
    <ul class="topic-list">
      <li>Condition Technique fundamentals in SAP Sales and Distribution</li>
      <li>Condition Types (V/06): Base Price (PR00), Discounts (K004/K007), Freight (KF00), Taxes (MWST)</li>
      <li>Condition Tables creation (V/03) and Access Sequences hierarchy setup (V/07)</li>
      <li>Pricing Procedure (Calculation Schema) design, requirement routines, and sub-totals (V/08)</li>
      <li>Pricing Procedure Determination: Sales Area + Doc Pricing Proc + Customer Pricing Proc (OVKK)</li>
      <li>Statistical condition types, manual price overrides, condition exclusion, and supplements</li>
      <li>Troubleshooting pricing errors via the Sales Order Pricing Analysis screen</li>
    </ul>
  </div>

  <!-- Module 5 -->
  <div class="module-card">
    <div class="module-header">
      <span class="module-num">MODULE 05</span>
      <span class="module-title">Shipping, Delivery and Logistics Execution</span>
    </div>
    <ul class="topic-list">
      <li>Outbound Delivery document creation and maintenance (VL01N, VL02N, VL03N)</li>
      <li>Shipping Point Determination: Plant + Shipping Condition + Loading Group (OVL2)</li>
      <li>Route Determination: Departure Zone + Shipping Condition + Transit Matrix + Destination Zone</li>
      <li>Warehouse Picking: Transfer Order integration (LT03) and EWM basics</li>
      <li>Packing and Handling Unit (HU) management in delivery processing</li>
      <li>Post Goods Issue (PGI) execution: Inventory reduction and automatic COGS posting</li>
      <li>Available-to-Promise (ATP) check & Transfer of Requirements (TOR) configuration (OVZ9)</li>
    </ul>
  </div>

  <!-- Module 6 -->
  <div class="module-card">
    <div class="module-header">
      <span class="module-num">MODULE 06</span>
      <span class="module-title">Billing and Revenue Posting</span>
    </div>
    <ul class="topic-list">
      <li>Billing Document creation referencing outbound deliveries and sales orders (VF01, VF02, VF03)</li>
      <li>Standard Billing Types: Commercial Invoice (F2), Pro-forma (F5/F8), Credit/Debit Memos (G2/L2)</li>
      <li>Billing cancellation procedures and invoice corrections (VF11)</li>
      <li>Revenue Account Determination (VKOA): Chart of Accounts, Sales Org, Account Key, GL assignment</li>
      <li>Financial Accounting (FI) real-time reconciliation and customer open-item generation</li>
      <li>Output Determination for invoices, delivery notes, and PDF printing (VV31)</li>
    </ul>
  </div>

  <!-- Module 7 -->
  <div class="module-card">
    <div class="module-header">
      <span class="module-num">MODULE 07</span>
      <span class="module-title">Credit Management and Special Business Processes</span>
    </div>
    <ul class="topic-list">
      <li>Credit Management configuration (Simple vs Dynamic credit checks in OVA8)</li>
      <li>Credit exposure monitoring and blocked order release workflow (VKM1, VKM3)</li>
      <li>Customer Returns processing (Order Type RE, Return Delivery, Credit Memo G2)</li>
      <li>Free-of-Charge deliveries and subsequent deliveries free of charge (FD, SD)</li>
      <li>Consignment Sales cycle: Fill-up (CF), Issue (CI), Pick-up (CP), and Returns (CONR)</li>
      <li>Third-Party Order Processing: Automatic Purchase Requisition trigger to SAP MM</li>
      <li>Individual Purchase Orders (IPO) and Intercompany Sales overview</li>
    </ul>
  </div>

  <!-- Module 8 -->
  <div class="module-card">
    <div class="module-header">
      <span class="module-num">MODULE 08</span>
      <span class="module-title">Cross-Module Integration, Reporting and S/4HANA</span>
    </div>
    <ul class="topic-list">
      <li>SD-MM Integration: Inventory synchronizations, movement types, and procurement triggers</li>
      <li>SD-FI Integration: Revenue account determination (VKOA) and accounts receivable posting</li>
      <li>SD-PP Integration: Production order confirmation, make-to-order (MTO) vs make-to-stock (MTS)</li>
      <li>Standard Sales Reports: Sales orders list (VA05), Billing documents list (VF05)</li>
      <li>SAP Fiori Apps for Sales: Sales Order Fulfillment, Track Sales Orders, Manage Customer Invoices</li>
      <li>Key architectural differences between SAP ECC 6.0 and SAP S/4HANA SD</li>
    </ul>
  </div>

  <!-- Module 9 -->
  <div class="module-card">
    <div class="module-header">
      <span class="module-num">MODULE 09</span>
      <span class="module-title">Capstone Project, Troubleshooting and Career Readiness</span>
    </div>
    <ul class="topic-list">
      <li>End-to-End implementation simulation: Business Blueprint for a manufacturing & distribution enterprise</li>
      <li>Configuring Enterprise Structure, Master Data, Pricing, and Logistics for the capstone client</li>
      <li>Functional Specification (FS) drafting for ABAP custom enhancements (RICEFW)</li>
      <li>Troubleshooting complex order-to-cash real-world errors and document inconsistencies</li>
      <li>Resume building and LinkedIn optimization targeting Hyderabad IT and consulting employers</li>
      <li>Technical mock interview sessions with scenario-based questions and feedback</li>
      <li>Certification blueprint guidance for SAP Certified Associate (C_TS462)</li>
    </ul>
  </div>

  <div class="footer">
    <div><strong>SV CurioTech</strong> • Dedicated SAP SD Training in Hyderabad</div>
    <div>For inquiries, batch schedules & free demo bookings: <strong>+91 6361702540</strong></div>
    <div style="margin-top: 4px;">© ${new Date().getFullYear()} SV CurioTech. All rights reserved.</div>
  </div>

  <script>
    window.onload = function() {
      // Auto prompt print/save dialog on desktop
      setTimeout(function() {
        window.print();
      }, 500);
    };
  </script>
</body>
</html>
  `;

  printWindow.document.open();
  printWindow.document.write(syllabusContent);
  printWindow.document.close();
}

// NOTE: Direct PDF generation on click has been replaced by the Syllabus Enquiry Modal per updated requirements.
// generateSyllabusPDF is retained as an internal function, but .btn-download-syllabus now triggers the enquiry modal via js/syllabus-modal.js.
function initSyllabusDownload() {
  // Listener disabled to prevent PDF downloading or opening
}

document.addEventListener('DOMContentLoaded', initSyllabusDownload);
