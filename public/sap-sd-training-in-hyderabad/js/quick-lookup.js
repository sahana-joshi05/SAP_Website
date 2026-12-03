/**
 * SV CurioTech - SAP Quick Lookup Tool
 * Searchable enterprise terminology explorer with instant filtering
 */

const glossaryData = [
  {
    term: "ATP (Available-to-Promise)",
    short: "Inventory verification algorithm checking stock & planned receipts against order demand.",
    definition: "An automated real-time verification process in SAP that checks whether requested product quantities can be confirmed on the customer's desired delivery date.",
    example: "Customer orders 100 laptops. ATP checks current warehouse stock (60) and scheduled manufacturing lot (40 ready in 4 days), confirming two delivery dates.",
    purpose: "Prevents over-promising inventory and protects customer delivery reliability.",
    concept: "Configured via Checking Group, Checking Rule, and Scope of Check in T-Code OVZ9."
  },
  {
    term: "PGI (Post Goods Issue)",
    short: "Logistical milestone deducting warehouse stock and generating accounting entries.",
    definition: "The critical transaction stage in outbound delivery execution where physical inventory is legally deducted from the warehouse and cost of goods sold (COGS) is posted.",
    example: "Truck departs the dock with 50 pumps. Clicking PGI triggers Movement 601, reducing inventory from 100 to 50 and posting COGS Dr, Inventory Cr.",
    purpose: "Transfers legal ownership and establishes accurate financial cost accounting.",
    concept: "T-Code VL02N. Integrates SD with SAP MM (Movement 601) and SAP FI (Automatic Account Determination)."
  },
  {
    term: "Sales Area",
    short: "The primary organizational triad: Sales Org + Distribution Channel + Division.",
    definition: "The fundamental operational unit in SAP SD. All customer master sales data, sales documents, pricing condition records, and statistics reside at the Sales Area level.",
    example: "Sales Org 1000 (India Domestic) + Dist Channel 10 (Direct Wholesale) + Division 00 (Finished Machinery) = Sales Area 1000/10/00.",
    purpose: "Enables multi-division enterprises to establish differentiated pricing, distribution channels, and sales reporting.",
    concept: "Enterprise Structure definition and assignment in SPRO / IMG."
  },
  {
    term: "Item Category",
    short: "Governs line item behavior in sales documents (pricing, delivery, billing relevance).",
    definition: "A 4-character configuration key (e.g. TAN, TAB, TANN) controlling whether an item triggers delivery, requires pricing, allows schedule lines, or explodes a bill of materials.",
    example: "Standard stock item = TAN (relevant for pricing and delivery). Free-of-charge bonus item = TANN (relevant for delivery, pricing excluded). Text note = TATX (neither).",
    purpose: "Provides granular business rule flexibility across diverse physical and service sales lines.",
    concept: "Customized in T-Code VOV7; determined automatically via Sales Doc Type + Item Category Group in VOV4."
  },
  {
    term: "Schedule Line Category",
    short: "Contains planned delivery dates, quantities, and MRP/inventory movement types.",
    definition: "Controls whether an item triggers an Availability Check (ATP), passes requirements to Material Requirements Planning (TOR), and defines the physical movement type for PGI.",
    example: "Category CP triggers MRP requirement and ATP check with movement 601. Category CN is non-MRP relevant.",
    purpose: "Bridges customer commercial delivery requirements with warehouse shipping and factory production.",
    concept: "Customized in T-Code VOV6; determined via Item Category + MRP Type in VOV5."
  },
  {
    term: "Condition Type",
    short: "Represents an individual pricing element (base price, discount, freight, tax).",
    definition: "A 4-character identifier in the SAP Condition Technique representing a commercial price component (e.g. PR00 for base price, K004 for customer discount, MWST for tax).",
    example: "PR00 calculates unit price; K004 subtracts 5% volume discount; KF00 adds flat freight of ₹2,500.",
    purpose: "Allows independent rules, calculation types, and access sequences for every commercial pricing factor.",
    concept: "Customized in T-Code V/06 within SPRO."
  },
  {
    term: "Access Sequence",
    short: "Hierarchical search strategy priority across condition pricing tables.",
    definition: "A predefined search strategy that instructs the pricing engine to search from the most specific commercial contract condition to the most general fallback price.",
    example: "Step 1: Check Customer + Material Table 005. If found, use negotiated rate. If not, Step 2: Check Material Table 004.",
    purpose: "Automates contractual pricing hierarchy without manual sales desk intervention.",
    concept: "Customized in T-Code V/07."
  },
  {
    term: "Copy Control",
    short: "Defines data transfer rules and document completion logic between workflow stages.",
    definition: "System rules that dictate which fields copy from predecessor documents to successor documents (e.g., Quotation to Sales Order, or Delivery to Invoice).",
    example: "Copy Control VTFL copies actual shipped quantities from Delivery to Billing Document, preventing over-invoicing.",
    purpose: "Guarantees process continuity, data integrity, and strict commercial compliance.",
    concept: "Configured via T-Codes VTAA (Sales to Sales), VTLA (Sales to Delivery), and VTFL (Delivery to Billing)."
  },
  {
    term: "Partner Function",
    short: "Identifies business roles in a transaction (Sold-to, Ship-to, Bill-to, Payer).",
    definition: "Differentiates the distinct legal and operational entities involved in an order: who ordered (Sold-to), who receives goods (Ship-to), who receives the bill (Bill-to), and who pays (Payer).",
    example: "A multinational company in Hyderabad orders equipment (Sold-to), asks it to be delivered to their Vijayawada branch (Ship-to), and invoices routed to their Bangalore HQ (Payer).",
    purpose: "Separates physical delivery logistics from corporate financial accounting.",
    concept: "Partner Determination Procedures configured in SPRO under Customer Master and Sales Documents."
  },
  {
    term: "Credit Management",
    short: "Automated risk management controlling customer exposure and order release.",
    definition: "System logic that evaluates open orders, deliveries, billing documents, and open receivables against customer credit limits, blocking orders when limits are breached.",
    example: "Customer with ₹20,00,000 credit limit tries to place order for ₹5,00,000 while having ₹18,00,000 in open invoices. SAP places an automatic credit block (VKM1).",
    purpose: "Protects enterprise cash flow and prevents unauthorized exposure to bad debts.",
    concept: "Configured in T-Code OVA8; reviewed and released via T-Codes VKM1 and VKM3."
  },
  {
    term: "Account Determination (VKOA)",
    short: "Maps billing line items automatically to General Ledger revenue and tax accounts.",
    definition: "The automated integration mechanism that evaluates customer account assignment groups, material groups, and account keys to post financial documents during billing.",
    example: "Sales invoice line item for domestic finished goods automatically credits GL Account 300000 (Domestic Product Revenue) and credits GL 175000 (Output GST).",
    purpose: "Eliminates manual bookkeeping errors and reconciles sales revenue with corporate balance sheets in real time.",
    concept: "Configured in T-Code VKOA using condition technique logic."
  },
  {
    term: "Document Flow",
    short: "Audit trail linking chronological predecessor and successor documents in an order.",
    definition: "A visual hierarchical tree showing the complete lifecycle history of a business transaction and the real-time status of each related document.",
    example: "Quotation #200045 -> Sales Order #450001092 -> Outbound Delivery #80004910 -> Invoice #90012398 -> Accounting Doc #5000129.",
    purpose: "Essential for operational tracking, customer service inquiries, and statutory financial audits.",
    concept: "Accessible via F5 or Environment -> Display Document Flow in any sales document."
  }
];

function initQuickLookup() {
  const searchInput = document.getElementById('lookup-search');
  const termsList = document.getElementById('lookup-terms-list');
  const detailCard = document.getElementById('lookup-detail-card');

  const termTitle = document.getElementById('lookup-term-title');
  const termShort = document.getElementById('lookup-term-short');
  const termDef = document.getElementById('lookup-term-def');
  const termEx = document.getElementById('lookup-term-ex');
  const termPurpose = document.getElementById('lookup-term-purpose');
  const termConcept = document.getElementById('lookup-term-concept');

  if (!searchInput || !termsList || !detailCard) return;

  function renderTerms(filter = '') {
    const q = filter.trim().toLowerCase();
    const filtered = glossaryData.filter(item => 
      item.term.toLowerCase().includes(q) || 
      item.short.toLowerCase().includes(q) ||
      item.definition.toLowerCase().includes(q)
    );

    if (filtered.length === 0) {
      termsList.innerHTML = `<div style="padding: 1.5rem; text-align: center; color: var(--color-charcoal-muted); font-size: 0.875rem;">No SAP SD terms found matching "${filter}".</div>`;
      return;
    }

    termsList.innerHTML = filtered.map((item, idx) => `
      <div class="lookup-term-item ${idx === 0 ? 'active' : ''}" data-term="${item.term}">
        <div style="font-weight: 700; color: var(--color-petrol); font-size: 0.95rem;">${item.term}</div>
        <div style="font-size: 0.78rem; color: var(--color-charcoal-muted); line-height: 1.4; margin-top: 2px;">${item.short}</div>
      </div>
    `).join('');

    const items = termsList.querySelectorAll('.lookup-term-item');
    items.forEach(el => {
      el.addEventListener('click', () => {
        items.forEach(i => i.classList.remove('active'));
        el.classList.add('active');
        const termName = el.getAttribute('data-term');
        const found = glossaryData.find(g => g.term === termName);
        if (found) displayDetail(found);
      });
    });

    if (filtered[0]) displayDetail(filtered[0]);
  }

  function displayDetail(data) {
    termTitle.textContent = data.term;
    termShort.textContent = data.short;
    termDef.textContent = data.definition;
    termEx.textContent = data.example;
    termPurpose.textContent = data.purpose;
    termConcept.textContent = data.concept;
  }

  searchInput.addEventListener('input', (e) => {
    renderTerms(e.target.value);
  });

  renderTerms();
}

document.addEventListener('DOMContentLoaded', initQuickLookup);
