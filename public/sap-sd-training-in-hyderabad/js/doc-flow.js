/**
 * SV CurioTech - Document Flow Visualizer
 * Interactive chronological audit trail showing relationships between sales documents
 */

const docFlowItems = [
  {
    id: 'inquiry',
    step: '01',
    name: 'Customer Inquiry',
    tcode: 'VA11 / VA13',
    docCategory: 'A (Inquiry)',
    purpose: 'Captures non-binding pre-sales intent from a potential buyer who wishes to check material availability and estimate pricing.',
    contains: 'Desired material SKU, estimated purchase quantities, requested delivery timeframe, and buyer contact details.',
    predecessor: 'None (Initial pre-sales starting touchpoint or external RFP)',
    successor: 'Quotation (VA21)',
    copyControl: 'Copy Control VTAA (Inquiry to Quotation) copies customer and material line items without price lock.'
  },
  {
    id: 'quotation',
    step: '02',
    name: 'Sales Quotation',
    tcode: 'VA21 / VA23',
    docCategory: 'B (Quotation)',
    purpose: 'Commercial legal offer sent to the customer guaranteeing fixed unit pricing, discounts, and terms up to a specified expiry date.',
    contains: 'Net pricing condition records, payment terms, validity start and end dates, freight estimates, and delivery tolerances.',
    predecessor: 'Customer Inquiry (VA11)',
    successor: 'Standard Sales Order (VA01)',
    copyControl: 'Copy Control VTAA (Quotation to Order) transfers agreed pricing conditions directly into the sales order.'
  },
  {
    id: 'sales_order',
    step: '03',
    name: 'Standard Sales Order (OR)',
    tcode: 'VA01 / VA03',
    docCategory: 'C (Sales Order)',
    purpose: 'The central contract of commercial engagement authorizing warehouse fulfillment and triggering manufacturing or procurement.',
    contains: 'Sold-to / Ship-to / Bill-to / Payer partners, item category (TAN), schedule lines (CP), ATP confirmed dates, and pricing procedures.',
    predecessor: 'Sales Quotation (VA21) or Direct Customer Purchase Order',
    successor: 'Outbound Delivery (VL01N)',
    copyControl: 'Copy Control VTLA (Sales Order to Delivery) validates shipping points, delivery blocks, and schedule line dates.'
  },
  {
    id: 'outbound_delivery',
    step: '04',
    name: 'Outbound Delivery Document (LF)',
    tcode: 'VL01N / VL03N',
    docCategory: 'J (Delivery)',
    purpose: 'Authorizes warehouse execution—grouping items that are scheduled to ship together from a specific shipping point on a given date.',
    contains: 'Delivering plant, shipping point, delivery priority, gross weight, volume, route calculation, and pick/pack staging instructions.',
    predecessor: 'Standard Sales Order (VA01)',
    successor: 'Picking, Packing & Post Goods Issue (PGI)',
    copyControl: 'Controls split criteria: orders with different shipping points or ship-to parties automatically create separate deliveries.'
  },
  {
    id: 'goods_issue',
    step: '05',
    name: 'Post Goods Issue (PGI) Movement 601',
    tcode: 'VL02N / MIGO',
    docCategory: 'R (Goods Movement)',
    purpose: 'The decisive operational milestone where ownership legally passes to the carrier/customer, deducting stock and posting accounting values.',
    contains: 'Material document number, movement type 601, batch numbers, storage location deducted, and FI accounting document reference.',
    predecessor: 'Outbound Delivery (VL01N) with completed Picking/Packing',
    successor: 'Commercial Billing Document (VF01)',
    copyControl: 'Links MM material document to FI General Ledger via Automatic Account Assignment (OBYC / BSX / GBB).'
  },
  {
    id: 'billing_document',
    step: '06',
    name: 'Commercial Billing Document (F2)',
    tcode: 'VF01 / VF03',
    docCategory: 'M (Invoice)',
    purpose: 'Official tax invoice issued to the payer requesting commercial payment and registering revenue in Financial Accounting (FI).',
    contains: 'Gross amount, GST breakdown, customer account assignment, payment terms, and automatically generated FI accounting document number.',
    predecessor: 'Outbound Delivery with confirmed PGI (or Order for service items)',
    successor: 'Customer Cash Payment Clearance in FI (T-Code F-28)',
    copyControl: 'Copy Control VTFL (Delivery to Billing) copies actual shipped quantities from delivery and executes VKOA account determination.'
  }
];

function initDocFlowVisualizer() {
  const nodeButtons = document.querySelectorAll('.docflow-node-btn');
  const titleEl = document.getElementById('docflow-title');
  const tcodeEl = document.getElementById('docflow-tcode');
  const catEl = document.getElementById('docflow-cat');
  const purposeEl = document.getElementById('docflow-purpose');
  const containsEl = document.getElementById('docflow-contains');
  const predEl = document.getElementById('docflow-pred');
  const succEl = document.getElementById('docflow-succ');
  const copyEl = document.getElementById('docflow-copy');

  if (!nodeButtons.length || !titleEl) return;

  function renderDocument(item) {
    titleEl.textContent = `${item.step}. ${item.name}`;
    tcodeEl.textContent = `T-Code: ${item.tcode}`;
    catEl.textContent = `SAP Doc Category: ${item.docCategory}`;
    purposeEl.textContent = item.purpose;
    containsEl.textContent = item.contains;
    predEl.textContent = item.predecessor;
    succEl.textContent = item.successor;
    copyEl.textContent = item.copyControl;
  }

  nodeButtons.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      nodeButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderDocument(docFlowItems[index]);
    });
  });

  renderDocument(docFlowItems[2]); // Default on Sales Order
}

document.addEventListener('DOMContentLoaded', initDocFlowVisualizer);
