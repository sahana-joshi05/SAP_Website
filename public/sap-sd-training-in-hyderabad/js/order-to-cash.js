/**
 * SV CurioTech - Order-to-Cash (O2C) Interactive Explorer
 * Simulates the 7 core stages of SAP Sales and Distribution
 */

const o2cStages = [
  {
    id: 'inquiry',
    stepNumber: '01',
    name: 'Inquiry',
    tcode: 'VA11',
    shortDesc: 'Customer requests pricing & delivery terms without commercial commitment.',
    whatHappens: 'The sales team captures preliminary customer interest. An inquiry document is recorded in SAP with desired materials, target quantities, and requested timelines. No inventory is allocated, and no financial entry occurs.',
    businessPurpose: 'Helps sales managers track lead pipelines, forecast seasonal demand, and evaluate potential order win rates.',
    practicalExample: 'A Hyderabad hospital network contacts a medical equipment manufacturer requesting quotation terms for 25 ICU patient monitors.',
    tcodes: [
      { code: 'VA11', desc: 'Create Sales Inquiry' },
      { code: 'VA12', desc: 'Change Sales Inquiry' },
      { code: 'VA13', desc: 'Display Sales Inquiry' }
    ],
    configPoints: 'Document type IN, item category AFN, incompletion log check.'
  },
  {
    id: 'quotation',
    stepNumber: '02',
    name: 'Quotation',
    tcode: 'VA21',
    shortDesc: 'Legally binding commercial proposal submitted to the customer with validity dates.',
    whatHappens: 'A formal quotation is generated referencing the inquiry or created directly. It includes legally binding unit pricing, discounts, freight estimates, taxes, and a defined expiration date.',
    businessPurpose: 'Locks commercial terms for a specific period (e.g., 30 days) ensuring pricing consistency and customer commitment.',
    practicalExample: 'The manufacturer sends Quotation #200045 offering each monitor at ₹1,85,000 with a 5% volume discount, valid until month-end.',
    tcodes: [
      { code: 'VA21', desc: 'Create Quotation' },
      { code: 'VA22', desc: 'Change Quotation' },
      { code: 'VA23', desc: 'Display Quotation' }
    ],
    configPoints: 'Document type QT, item category AGN, pricing condition determination (PR00, K004).'
  },
  {
    id: 'sales-order',
    stepNumber: '03',
    name: 'Sales Order',
    tcode: 'VA01',
    shortDesc: 'Formal contract confirming customer purchase, triggering supply chain execution.',
    whatHappens: 'Upon customer PO receipt, the sales order is booked. SAP triggers an automated Availability Check (ATP), checks customer credit limits via Credit Management, runs pricing procedures, and determines shipping points.',
    businessPurpose: 'Serves as the central operational backbone connecting sales demand with warehouse inventory and production planning (PP).',
    practicalExample: 'Customer issues PO #PO-9912. Order #450001092 is confirmed for delivery within 10 business days from the Hyderabad Plant (1000).',
    tcodes: [
      { code: 'VA01', desc: 'Create Standard Order (OR)' },
      { code: 'VA02', desc: 'Change Sales Order' },
      { code: 'VA03', desc: 'Display Sales Order' }
    ],
    configPoints: 'Order Type OR, Item Category TAN, Schedule Line Category CP, Partner determination (Sold-to, Ship-to, Bill-to, Payer).'
  },
  {
    id: 'delivery',
    stepNumber: '04',
    name: 'Outbound Delivery',
    tcode: 'VL01N',
    shortDesc: 'Warehouse shipping notification grouping items ready for dispatch.',
    whatHappens: 'SAP calculates delivery scheduling (transit time, loading time, pick/pack time) and generates the Outbound Delivery Document. Shipping point and route determination ensure goods ship via the optimal warehouse hub.',
    businessPurpose: 'Authorizes warehouse personnel to stage goods and initiates logistical tracking.',
    practicalExample: 'Warehouse supervisor runs VL01N for Order #450001092, staging 25 monitors at Hyderabad Warehouse Dock 02.',
    tcodes: [
      { code: 'VL01N', desc: 'Create Outbound Delivery with Order Ref' },
      { code: 'VL02N', desc: 'Change Outbound Delivery' },
      { code: 'VL03N', desc: 'Display Outbound Delivery' }
    ],
    configPoints: 'Delivery type LF, item category LF-TAN, shipping point determination rule (Plant + Shipping Condition + Loading Group).'
  },
  {
    id: 'picking-packing',
    stepNumber: '05',
    name: 'Picking & Packing',
    tcode: 'VL02N',
    shortDesc: 'Physically retrieving stock and packing into transport containers.',
    whatHappens: 'Warehouse pickers retrieve physical materials from designated storage bins. Picking quantities are recorded, and items are packed into shipping handling units (cartons, pallets) with barcode labels.',
    businessPurpose: 'Ensures physical inventory matches system data accurately before goods leave the facility, preventing shipping errors.',
    practicalExample: 'Pickers confirm 25 serial numbers verified and packed into protective foam crates on 2 pallets.',
    tcodes: [
      { code: 'VL02N', desc: 'Confirm Pick Quantities' },
      { code: 'LT03', desc: 'Create Transfer Order (WM Integration)' },
      { code: 'HU02', desc: 'Create Handling Unit' }
    ],
    configPoints: 'Picking relevance indicator, Warehouse Management (WM) / EWM interface, packing instructions.'
  },
  {
    id: 'pgi',
    stepNumber: '06',
    name: 'Post Goods Issue (PGI)',
    tcode: 'VL02N',
    shortDesc: 'Ownership transfers; inventory reduces and financial COGS is posted.',
    whatHappens: 'The truck departs. Clicking Post Goods Issue (PGI) triggers automatic inventory deduction in SAP MM and generates accounting entries in SAP FI (Cost of Goods Sold Dr, Inventory Cr).',
    businessPurpose: 'Critical legal and financial milestone: inventory risk transfers to carrier/customer, and material consumption is officially accounted for.',
    practicalExample: 'Truck departs Hyderabad warehouse. System reduces inventory balance from 100 to 75 units and posts COGS entry to GL Account 510000.',
    tcodes: [
      { code: 'VL02N', desc: 'Execute Post Goods Issue' },
      { code: 'MB03 / MIGO', desc: 'Display Material Document' },
      { code: 'FB03', desc: 'Display Accounting Document' }
    ],
    configPoints: 'Movement type 601 (Goods Issue for Delivery), Automatic Account Assignment (OBYC / BSX / GBB).'
  },
  {
    id: 'billing',
    stepNumber: '07',
    name: 'Billing & Invoice',
    tcode: 'VF01',
    shortDesc: 'Customer invoice generated; Accounts Receivable updated in FI.',
    whatHappens: 'SAP SD generates the commercial invoice referencing the delivery document. Account Determination (VKOA) automatically routes revenue, taxes, and freight to respective GL accounts, debiting the customer accounts receivable.',
    businessPurpose: 'Concludes the operational cycle, triggering cash collection workflows and revenue realization.',
    practicalExample: 'Invoice #90012398 created for ₹43,93,750 (inclusive of GST). Customer account debited; GST liability credited.',
    tcodes: [
      { code: 'VF01', desc: 'Create Billing Document' },
      { code: 'VF02', desc: 'Change / Release Billing Document to FI' },
      { code: 'VF03', desc: 'Display Billing Document' },
      { code: 'VKOA', desc: 'Account Determination Configuration' }
    ],
    configPoints: 'Billing type F2, copy control VTFL (Delivery to Billing), pricing copy rules, G/L account assignment.'
  }
];

function initOrderToCashExplorer() {
  const stageButtons = document.querySelectorAll('.o2c-stage-btn');
  const detailTitle = document.getElementById('o2c-stage-title');
  const detailStep = document.getElementById('o2c-stage-step');
  const detailTcode = document.getElementById('o2c-stage-tcode');
  const detailWhat = document.getElementById('o2c-stage-what');
  const detailPurpose = document.getElementById('o2c-stage-purpose');
  const detailExample = document.getElementById('o2c-stage-example');
  const detailConfig = document.getElementById('o2c-stage-config');
  const detailTcodeList = document.getElementById('o2c-tcode-list');

  if (!stageButtons.length || !detailTitle) return;

  function renderStage(stage) {
    detailStep.textContent = `Stage ${stage.stepNumber} of 07`;
    detailTitle.textContent = `${stage.name} Phase`;
    detailTcode.textContent = `T-Code: ${stage.tcode}`;
    detailWhat.textContent = stage.whatHappens;
    detailPurpose.textContent = stage.businessPurpose;
    detailExample.textContent = stage.practicalExample;
    detailConfig.textContent = stage.configPoints;

    detailTcodeList.innerHTML = stage.tcodes.map(tc => `
      <div class="o2c-tcode-row">
        <span class="badge-tcode">${tc.code}</span>
        <span>${tc.desc}</span>
      </div>
    `).join('');
  }

  stageButtons.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      stageButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderStage(o2cStages[index]);
    });
  });

  // Render initial first stage
  renderStage(o2cStages[0]);
}

document.addEventListener('DOMContentLoaded', initOrderToCashExplorer);
