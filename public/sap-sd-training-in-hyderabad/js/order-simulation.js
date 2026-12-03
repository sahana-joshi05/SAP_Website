/**
 * SV CurioTech - SAP Order Desk Experience
 * Interactive customer order simulation for beginners
 */

const simulationData = {
  customers: [
    { id: 'apex', name: 'Apex Technologies Ltd (HITEC City, Hyderabad)', custId: '1000214', salesArea: '1000 / 10 / 00', creditLimit: '₹25,00,000', creditStatus: 'Clean / Approved' },
    { id: 'deccan', name: 'Deccan Pharma Life Sciences (Genome Valley, Hyd)', custId: '1000388', salesArea: '1000 / 10 / 00', creditLimit: '₹50,00,000', creditStatus: 'Clean / Approved' },
    { id: 'telangana_motors', name: 'Telangana Precision Motors (Adibatla, Hyd)', custId: '1000492', salesArea: '1000 / 20 / 00', creditLimit: '₹15,00,000', creditStatus: 'Clean / Approved' }
  ],
  products: [
    { id: 'laptop', name: 'Enterprise Pro Workstation Laptop', sku: 'MAT-IT-8840', unitPrice: 65000, plant: '1000 (Hyd Central)', stock: 85 },
    { id: 'valve', name: 'Industrial High-Pressure Flow Valve', sku: 'MAT-ENG-9102', unitPrice: 18500, plant: '1000 (Hyd Central)', stock: 240 },
    { id: 'switch', name: 'Managed 48-Port Core Gigabit Switch', sku: 'MAT-NET-4800', unitPrice: 32000, plant: '1000 (Hyd Central)', stock: 45 }
  ],
  stages: [
    {
      num: '01',
      name: 'Customer Request',
      tcode: 'Inquiry / PO',
      actionTitle: 'Customer Purchase Order Received',
      description: 'The buyer submits a formal purchase request with delivery deadline and shipping address.',
      systemStatus: 'Draft Order Staged • Master Data Matched'
    },
    {
      num: '02',
      name: 'Sales Order (VA01)',
      tcode: 'VA01',
      actionTitle: 'Standard Sales Order (OR) Created',
      description: 'System validates sales area (1000/10/00), creates header data, and assigns standard item category TAN.',
      systemStatus: 'Sales Order #450001092 Saved • Incompletion Log: OK'
    },
    {
      num: '03',
      name: 'Pricing Determination',
      tcode: 'V/08 Schema',
      actionTitle: 'Dynamic Pricing Procedure Executed',
      description: 'SAP evaluates condition tables: PR00 base price determined, discount conditions evaluated, and 18% GST calculated.',
      systemStatus: 'Net Value Computed • Credit Exposure Committed'
    },
    {
      num: '04',
      name: 'Outbound Delivery',
      tcode: 'VL01N',
      actionTitle: 'Outbound Delivery Document Generated',
      description: 'Shipping point 1000 and route determined. Warehouse order created for item picking from storage bin.',
      systemStatus: 'Delivery #80004910 Open • Ready for Warehouse Staging'
    },
    {
      num: '05',
      name: 'Post Goods Issue (PGI)',
      tcode: 'VL02N (PGI)',
      actionTitle: 'Goods Issued • Inventory Decremented',
      description: 'Truck leaves warehouse. SAP triggers Movement 601, reducing physical stock and creating FI COGS accounting entry.',
      systemStatus: 'Stock Balance Reduced in MM • COGS Posted in FI'
    },
    {
      num: '06',
      name: 'Billing & Invoice',
      tcode: 'VF01',
      actionTitle: 'Commercial Billing Document (F2) Released',
      description: 'Invoice created referencing delivery. Revenue Account Determination (VKOA) routes revenue and tax to FI General Ledgers.',
      systemStatus: 'Invoice #90012398 Issued • Accounts Receivable Debited'
    }
  ]
};

function initOrderDeskSimulation() {
  const custSelect = document.getElementById('sim-customer');
  const prodSelect = document.getElementById('sim-product');
  const qtyInput = document.getElementById('sim-qty');
  const discountSelect = document.getElementById('sim-discount');

  const basePriceEl = document.getElementById('sim-val-base');
  const discountValEl = document.getElementById('sim-val-discount');
  const freightValEl = document.getElementById('sim-val-freight');
  const taxValEl = document.getElementById('sim-val-tax');
  const totalValEl = document.getElementById('sim-val-total');

  const stageNumberEl = document.getElementById('sim-stage-num');
  const stageNameEl = document.getElementById('sim-stage-name');
  const stageTcodeEl = document.getElementById('sim-stage-tcode');
  const stageActionEl = document.getElementById('sim-stage-action');
  const stageDescEl = document.getElementById('sim-stage-desc');
  const stageStatusEl = document.getElementById('sim-stage-status');

  const docRefEl = document.getElementById('sim-doc-ref');
  const docCustomerEl = document.getElementById('sim-doc-cust');
  const docPlantEl = document.getElementById('sim-doc-plant');
  const docNetEl = document.getElementById('sim-doc-net');

  const prevBtn = document.getElementById('sim-prev-stage');
  const nextBtn = document.getElementById('sim-next-stage');
  const restartBtn = document.getElementById('sim-restart');
  const stageIndicators = document.querySelectorAll('.sim-stage-pip');

  if (!custSelect || !prodSelect || !qtyInput) return;

  let currentStageIndex = 0;

  function calculatePricing() {
    const selectedProd = simulationData.products.find(p => p.id === prodSelect.value) || simulationData.products[0];
    const selectedCust = simulationData.customers.find(c => c.id === custSelect.value) || simulationData.customers[0];
    const qty = Math.max(1, parseInt(qtyInput.value, 10) || 1);
    const discountRate = parseFloat(discountSelect.value) || 0;

    const baseAmount = selectedProd.unitPrice * qty;
    const discountAmount = baseAmount * discountRate;
    const freightAmount = 2500; // Standard flat condition KF00
    const taxableAmount = Math.max(0, baseAmount - discountAmount + freightAmount);
    const taxAmount = taxableAmount * 0.18; // 18% GST (MWST)
    const grandTotal = taxableAmount + taxAmount;

    // Format currency INR
    const formatINR = val => '₹' + Math.round(val).toLocaleString('en-IN');

    basePriceEl.textContent = `${formatINR(baseAmount)} (${qty} × ${formatINR(selectedProd.unitPrice)})`;
    discountValEl.textContent = discountAmount > 0 ? `- ${formatINR(discountAmount)} (${discountRate * 100}%)` : '₹0 (None)';
    freightValEl.textContent = `+ ${formatINR(freightAmount)} (KF00)`;
    taxValEl.textContent = `+ ${formatINR(taxAmount)} (18% GST)`;
    totalValEl.textContent = formatINR(grandTotal);

    // Update document overview
    if (docCustomerEl) docCustomerEl.textContent = selectedCust.name;
    if (docPlantEl) docPlantEl.textContent = selectedProd.plant;
    if (docNetEl) docNetEl.textContent = formatINR(grandTotal);

    return { selectedCust, selectedProd, qty, grandTotal, formatINR };
  }

  function updateStageDisplay(index) {
    currentStageIndex = index;
    const stage = simulationData.stages[index];
    const { formatINR, grandTotal, selectedCust, selectedProd, qty } = calculatePricing();

    stageNumberEl.textContent = `Step ${stage.num} of 06`;
    stageNameEl.textContent = stage.name;
    stageTcodeEl.textContent = `T-Code: ${stage.tcode}`;
    stageActionEl.textContent = stage.actionTitle;
    stageDescEl.textContent = stage.description;
    stageStatusEl.textContent = stage.systemStatus;

    // Dynamic document reference based on stage
    if (docRefEl) {
      if (index === 0) docRefEl.textContent = 'PO-2026-HYD-9912';
      else if (index <= 2) docRefEl.textContent = 'Standard Order #450001092';
      else if (index <= 4) docRefEl.textContent = 'Outbound Delivery #80004910';
      else docRefEl.textContent = 'Commercial Invoice #90012398';
    }

    stageIndicators.forEach((pip, idx) => {
      if (idx === index) {
        pip.classList.add('active');
      } else if (idx < index) {
        pip.classList.add('completed');
        pip.classList.remove('active');
      } else {
        pip.classList.remove('active', 'completed');
      }
    });

    if (prevBtn) prevBtn.disabled = index === 0;
    if (nextBtn) {
      if (index === simulationData.stages.length - 1) {
        nextBtn.textContent = 'Order Complete ✓';
        nextBtn.disabled = true;
      } else {
        nextBtn.textContent = 'Next Stage →';
        nextBtn.disabled = false;
      }
    }
  }

  // Event Listeners for inputs
  custSelect.addEventListener('change', () => { calculatePricing(); updateStageDisplay(currentStageIndex); });
  prodSelect.addEventListener('change', () => { calculatePricing(); updateStageDisplay(currentStageIndex); });
  qtyInput.addEventListener('input', () => { calculatePricing(); updateStageDisplay(currentStageIndex); });
  discountSelect.addEventListener('change', () => { calculatePricing(); updateStageDisplay(currentStageIndex); });

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (currentStageIndex > 0) updateStageDisplay(currentStageIndex - 1);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (currentStageIndex < simulationData.stages.length - 1) {
        updateStageDisplay(currentStageIndex + 1);
      }
    });
  }

  if (restartBtn) {
    restartBtn.addEventListener('click', () => {
      qtyInput.value = 10;
      discountSelect.value = '0.05';
      custSelect.selectedIndex = 0;
      prodSelect.selectedIndex = 0;
      updateStageDisplay(0);
    });
  }

  stageIndicators.forEach((pip, idx) => {
    pip.addEventListener('click', () => updateStageDisplay(idx));
  });

  // Initial render
  calculatePricing();
  updateStageDisplay(0);
}

document.addEventListener('DOMContentLoaded', initOrderDeskSimulation);
