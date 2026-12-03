/**
 * SV CurioTech - SAP SD Terminology Glossary
 * Interactive reference for key enterprise terminology
 */

const sapGlossary = [
  {
    term: "Order-to-Cash (O2C)",
    definition: "The end-to-end commercial cycle covering customer inquiries, sales quotes, order booking, warehouse delivery, shipping, post goods issue, and invoice billing."
  },
  {
    term: "Sales Area",
    definition: "The composite organizational entity in SAP SD composed of: Sales Organization + Distribution Channel + Division. All customer master records and condition pricing reside within a sales area."
  },
  {
    term: "Condition Technique",
    definition: "The powerful SAP algorithm used to determine prices, discounts, surcharges, freight, and taxes dynamically based on predefined condition tables and access sequences."
  },
  {
    term: "Available-to-Promise (ATP)",
    definition: "An automated real-time verification in SAP that checks whether requested product quantities can be delivered on the customer's desired date by analyzing warehouse stock and planned production."
  },
  {
    term: "Post Goods Issue (PGI)",
    definition: "The transaction stage in outbound delivery execution where physical inventory is legally deducted from the warehouse and cost of goods sold (COGS) is posted to accounting."
  },
  {
    term: "Item Category (VOV7)",
    definition: "A configuration key that governs how a line item behaves in sales documents—controlling whether it is relevant for pricing, delivery, billing, and schedule lines."
  },
  {
    term: "Revenue Account Determination (VKOA)",
    definition: "The automated interface between SAP SD and SAP FI that maps billing line items to specific General Ledger revenue and tax accounts based on sales area, customer, and material groups."
  },
  {
    term: "SPRO / SAP IMG",
    definition: "SAP Project Reference Object / Implementation Guide—the centralized backend customization menu where SAP consultants configure enterprise structures and business rules."
  },
  {
    term: "Business Partner (BP)",
    definition: "The unified master data approach in SAP S/4HANA replacing legacy customer/vendor transaction codes, consolidating all business relationships under a single entity ID."
  },
  {
    term: "Document Flow",
    definition: "An audit trail tool in SAP displaying all chronological predecessor and successor documents linked to a transaction (e.g., Quote -> Sales Order -> Delivery -> Invoice -> Accounting Doc)."
  }
];

function initGlossary() {
  const glossaryGrid = document.getElementById('glossary-grid');
  if (!glossaryGrid) return;

  glossaryGrid.innerHTML = sapGlossary.map((item, index) => `
    <div class="glance-card" style="padding: 1.25rem;">
      <span class="badge badge-teal" style="margin-bottom: 0.5rem;">SAP Concept ${index + 1}</span>
      <h4 style="font-size: 1rem; color: var(--color-navy); margin-bottom: 0.35rem;">${item.term}</h4>
      <p style="font-size: 0.8rem; color: var(--color-charcoal-muted); line-height: 1.45; margin: 0;">${item.definition}</p>
    </div>
  `).join('');
}

document.addEventListener('DOMContentLoaded', initGlossary);
