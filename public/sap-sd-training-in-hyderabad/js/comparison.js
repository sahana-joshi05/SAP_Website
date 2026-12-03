/**
 * SV CurioTech - SAP Module Comparison (SD vs MM vs FICO)
 * Helps prospective students understand module differences, workflows, and career alignments
 */

const comparisonData = {
  all: [
    {
      feature: "Primary Focus",
      sd: "Sales, customer orders, shipping logistics, pricing & customer invoicing (Outbound)",
      mm: "Purchasing, vendor management, inventory control & invoice verification (Inbound)",
      fico: "General ledger, financial accounting, accounts payable/receivable & cost controlling"
    },
    {
      feature: "Core Business Cycle",
      sd: "Order-to-Cash (O2C): Inquiry → Quotation → Sales Order → Delivery → PGI → Billing",
      mm: "Procure-to-Pay (P2P): Requisition → Purchase Order → Goods Receipt → Invoice Verification",
      fico: "Record-to-Report (R2R): Financial transactions, balance sheets, profit & loss, cost centers"
    },
    {
      feature: "Key Master Data",
      sd: "Customer Master (Business Partner), Material Master (Sales Views), Condition Records (Pricing)",
      mm: "Vendor Master (Business Partner), Material Master (Purchasing/Storage Views), Purchasing Info Records",
      fico: "General Ledger Accounts, Chart of Accounts, Cost Centers, Profit Centers, Vendor/Customer Sub-ledgers"
    },
    {
      feature: "Primary Daily Activities",
      sd: "Configuring pricing conditions, document types, shipping routes, delivery scheduling & credit controls",
      mm: "Configuring purchase order types, valuation classes, automatic account assignment (OBYC) & release strategies",
      fico: "Setting up company codes, fiscal year variants, tax codes, asset accounting & financial statement versions"
    },
    {
      feature: "Integration Points",
      sd: "Integrates with MM for stock availability/PGI, FI for revenue/tax posting, and PP for production schedules",
      mm: "Integrates with SD for goods movement/PGI, FI for inventory valuation & Accounts Payable (AP), PP for raw materials",
      fico: "Integrates with SD for customer revenue/invoicing, MM for vendor payments/inventory valuation, HR for payroll"
    },
    {
      feature: "Ideal Candidate Background",
      sd: "Any graduate, sales/marketing, commerce, supply chain, customer service, or IT professionals seeking functional roles",
      mm: "Engineering, logistics, warehouse management, purchasing, procurement, or operations professionals",
      fico: "Commerce, B.Com, M.Com, MBA Finance, CA, ICWA, accounts, and financial management professionals"
    }
  ]
};

function initModuleComparison() {
  const tableBody = document.getElementById('comparison-table-body');
  const tabs = document.querySelectorAll('.comparison-tab-btn');
  if (!tableBody) return;

  function renderRows(viewFilter) {
    tableBody.innerHTML = comparisonData.all.map(row => `
      <tr>
        <td><strong>${row.feature}</strong></td>
        <td style="${viewFilter === 'sd' ? 'background: #F0F8F6; font-weight: 600;' : ''}">${row.sd}</td>
        <td style="${viewFilter === 'mm' ? 'background: #F0F8F6; font-weight: 600;' : ''}">${row.mm}</td>
        <td style="${viewFilter === 'fico' ? 'background: #F0F8F6; font-weight: 600;' : ''}">${row.fico}</td>
      </tr>
    `).join('');
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderRows(tab.getAttribute('data-module'));
    });
  });

  renderRows('all');
}

document.addEventListener('DOMContentLoaded', initModuleComparison);
