/**
 * SV CurioTech - Sample Real-World Business Scenario
 * Walkthrough: TechnoPumps India Ltd. sells 50 High-Pressure Pumps to Global Infra Hyderabad
 */

const scenarioSteps = [
  {
    step: "1. Customer PO Received",
    phase: "Sales Order Booking (VA01)",
    desc: "Global Infra sends Purchase Order PO-HYD-8821 for 50 Heavy Duty Industrial Pumps. The sales team enters VA01 under Sales Area (1000/10/00). SAP confirms customer credit limit is clean.",
    sapAction: "Sales Order #450001092 created with Order Type 'OR' and Item Category 'TAN'. Total Net Value: ₹37,50,000 + GST.",
    systemStatus: "Order Status: Open | Credit: Approved | Incompletion: Complete"
  },
  {
    step: "2. Availability Check (ATP)",
    phase: "Stock Verification (MM/PP)",
    desc: "SAP automatically runs the ATP check against Hyderabad Plant (1000) and Storage Location (0001). 50 units are currently in unrestricted warehouse stock.",
    sapAction: "Schedule Line Category 'CP' confirms delivery date for 5 business days out. Stock is allocated to Order #450001092.",
    systemStatus: "Stock Confirmed: 50 / 50 Units | Delivery Date: Confirmed"
  },
  {
    step: "3. Outbound Delivery Staging",
    phase: "Shipping Logistics (VL01N)",
    desc: "On the shipping due date, logistics runs VL01N. SAP determines Shipping Point (1000 - Hyd Central Dock) and Route (R001 - Hyd Industrial Transit).",
    sapAction: "Outbound Delivery document #80004910 generated. Shipping papers and pallet labels printed.",
    systemStatus: "Delivery Status: Open for Picking | Shipping Point: 1000"
  },
  {
    step: "4. Warehouse Pick & Pack",
    phase: "Logistics Execution (VL02N / LT03)",
    desc: "Warehouse operators pick 50 pumps from Bin A-14. Serial numbers SN-1001 through SN-1050 are scanned and packed onto 10 heavy transport pallets.",
    sapAction: "Picking status in Delivery document changes from 'A' (Not picked) to 'C' (Fully picked).",
    systemStatus: "Picking: Completed (50/50) | Packing: Completed (10 Pallets)"
  },
  {
    step: "5. Post Goods Issue (PGI)",
    phase: "Ownership Transfer & FI Entry",
    desc: "Delivery truck departs the gate. The logistics manager clicks Post Goods Issue in VL02N. SAP triggers Movement Type 601.",
    sapAction: "Inventory reduced by 50 units in MM. SAP FI generates Accounting Document #5000129: Dr Cost of Goods Sold (₹25,00,000), Cr Inventory (₹25,00,000).",
    systemStatus: "Goods Movement: Posted | Stock Balance: Reduced | COGS Recorded"
  },
  {
    step: "6. Commercial Invoice Generation",
    phase: "Billing & Revenue Posting (VF01)",
    desc: "Billing clerk generates invoice VF01 referencing Delivery #80004910. Pricing conditions automatically calculate base amount, 18% GST, and freight charges.",
    sapAction: "Billing document #90008812 created. Account Determination (VKOA) posts Dr Global Infra (₹44,25,000), Cr Revenue GL (₹37,50,000), Cr Output GST GL (₹6,75,000).",
    systemStatus: "Invoice: Generated | FI Document: Cleared to AR | Order Flow: Complete"
  }
];

function initBusinessScenario() {
  let activeIndex = 0;
  const stepContainer = document.getElementById('scenario-step-content');
  const prevBtn = document.getElementById('scenario-prev-btn');
  const nextBtn = document.getElementById('scenario-next-btn');
  const progressPills = document.querySelectorAll('.scenario-nav-pill');

  if (!stepContainer) return;

  function renderScenario(index) {
    const data = scenarioSteps[index];
    stepContainer.innerHTML = `
      <div style="background: var(--color-white); border: 1px solid var(--color-border-subtle); border-radius: 8px; padding: 1.5rem; box-shadow: var(--shadow-sm);">
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--color-border-subtle); padding-bottom: 0.75rem; margin-bottom: 1rem; flex-wrap: wrap; gap: 8px;">
          <span class="badge badge-teal" style="font-size: 0.8rem;">${data.step}</span>
          <span style="font-family: var(--font-mono); font-size: 0.75rem; color: var(--color-charcoal-muted);">${data.phase}</span>
        </div>
        <p style="font-size: 0.95rem; color: var(--color-charcoal); line-height: 1.6; margin-bottom: 1rem;">${data.desc}</p>
        <div style="background: var(--color-warm-ivory); border-left: 4px solid var(--color-teal); padding: 0.875rem; border-radius: 4px; margin-bottom: 1rem; font-size: 0.85rem;">
          <strong style="color: var(--color-navy); display: block; margin-bottom: 4px;">SAP System Execution:</strong>
          ${data.sapAction}
        </div>
        <div style="font-size: 0.75rem; font-family: var(--font-mono); color: var(--color-navy); background: #EEF3F5; padding: 6px 12px; border-radius: 4px;">
          ${data.systemStatus}
        </div>
      </div>
    `;

    progressPills.forEach((p, idx) => {
      if (idx === index) {
        p.classList.add('active');
        p.style.background = 'var(--color-navy)';
        p.style.color = '#fff';
      } else {
        p.classList.remove('active');
        p.style.background = 'var(--color-bg-page)';
        p.style.color = 'var(--color-charcoal)';
      }
    });

    if (prevBtn) prevBtn.disabled = index === 0;
    if (nextBtn) {
      nextBtn.textContent = index === scenarioSteps.length - 1 ? 'Start Over ↺' : 'Next Stage →';
    }
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (activeIndex > 0) {
        activeIndex--;
        renderScenario(activeIndex);
      }
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (activeIndex < scenarioSteps.length - 1) {
        activeIndex++;
      } else {
        activeIndex = 0;
      }
      renderScenario(activeIndex);
    });
  }

  progressPills.forEach((pill, idx) => {
    pill.addEventListener('click', () => {
      activeIndex = idx;
      renderScenario(activeIndex);
    });
  });

  renderScenario(0);
}

document.addEventListener('DOMContentLoaded', initBusinessScenario);
