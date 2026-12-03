/**
 * SV CurioTech - Career Role Explorer
 * Realistic career role information, responsibilities, skills, and preparation guidance
 */

const careerRoles = [
  {
    id: 'sd-consultant',
    title: 'SAP SD Functional Consultant',
    badge: 'Implementation & Configuration',
    shortDesc: 'Designs, configures, and customizes SAP SD solutions for enterprise clients during greenfield implementations or rollouts.',
    overview: 'As an SAP SD Consultant, you bridge business sales requirements with SAP system architecture. You run design workshops, configure enterprise structures, document business blueprints, and test end-to-end sales processes.',
    responsibilities: [
      'Conduct requirement-gathering sessions with client sales and distribution leadership',
      'Configure Sales Document Types, Item Categories, and Schedule Line Categories in SPRO',
      'Design and validate complex Pricing Procedures, Condition Tables, and Access Sequences',
      'Draft Functional Specifications (FS) for ABAP developers for custom RICEFW enhancements',
      'Execute Unit Testing, System Integration Testing (SIT), and User Acceptance Testing (UAT)'
    ],
    skills: ['SPRO Configuration', 'Pricing Condition Technique', 'Copy Control Logic', 'Blueprint Documentation', 'Integration (MM/FI)'],
    relatedModules: ['Module 2: Enterprise Structure', 'Module 3: Sales Documents', 'Module 4: Pricing', 'Module 8: S/4HANA & Integration', 'Module 9: Capstone Project'],
    prepAreas: 'Focus on explaining end-to-end blueprinting, client workshops, and real-time troubleshooting scenarios during your mock interviews.'
  },
  {
    id: 'functional-analyst',
    title: 'SAP SD Functional Analyst',
    badge: 'Business Analysis & Enhancement',
    shortDesc: 'Translates business change requests into functional system specifications and coordinates enhancement lifecycles.',
    overview: 'Functional Analysts collaborate closely with internal commercial teams in corporations running SAP. They analyze sales process bottlenecks, recommend standard SAP optimizations, and supervise change management.',
    responsibilities: [
      'Analyze internal business change requests for sales ordering, credit, or invoicing workflows',
      'Perform root-cause diagnostics on billing failures and pricing determination discrepancies',
      'Collaborate with business stakeholders to map new product launches to SAP sales views',
      'Prepare test scripts and validate quarterly system releases and enhancement packs'
    ],
    skills: ['Business Process Mapping', 'Document Flow Analysis', 'Functional Specifications', 'Test Case Design', 'Fiori App Evaluation'],
    relatedModules: ['Module 3: Sales Documents', 'Module 6: Billing & Invoicing', 'Module 7: Credit & Special Processes', 'Module 8: Reporting'],
    prepAreas: 'Practice drafting clear Functional Specifications (FS) and explaining how business requirements translate to standard vs custom SAP objects.'
  },
  {
    id: 'support-analyst',
    title: 'SAP SD Support Analyst (L2/L3)',
    badge: 'Application Maintenance & Operations',
    shortDesc: 'Investigates and resolves daily operational incidents, blocked orders, and system exceptions for live production environments.',
    overview: 'Support Analysts are vital to maintaining daily business continuity. Operating in IT consulting service desks or Global In-House Centers (GICs), they resolve user incidents according to agreed Service Level Agreements (SLAs).',
    responsibilities: [
      'Investigate production tickets relating to order blocks, ATP delivery failures, and billing locks',
      'Analyze and release orders blocked by Credit Management (VKM1/VKM3)',
      'Resolve revenue account assignment errors (VKOA) preventing invoice release to Accounting',
      'Provide root-cause analysis (RCA) and identify recurring problems for permanent bug-fixes'
    ],
    skills: ['Incident Troubleshooting', 'Pricing Error Analysis', 'T-Codes VA02/VL02N/VF02', 'VKOA Account Resolution', 'ITIL SLA Frameworks'],
    relatedModules: ['Module 4: Pricing Troubleshooting', 'Module 5: Delivery Blocks', 'Module 6: Revenue Determination', 'Module 7: Credit Checks'],
    prepAreas: 'Master document flow investigation, incompletion status codes, and common VKOA revenue account assignment error codes.'
  },
  {
    id: 'order-specialist',
    title: 'Order Management Specialist / Lead',
    badge: 'Operations & Process Excellence',
    shortDesc: 'Oversees day-to-day order execution, contract compliance, fulfillment tracking, and customer satisfaction metrics.',
    overview: 'This role combines commercial acumen with strong SAP hands-on operational capability. Professionals in manufacturing, pharma, and consumer goods oversee multi-million-rupee sales order books.',
    responsibilities: [
      'Manage complex customer sales orders, export contracts, and high-value bulk consignments',
      'Monitor open orders reports (VA05) and delivery backlogs to ensure SLA compliance',
      'Coordinate with warehouse logistics teams to prioritize pick/pack and dispatch schedules',
      'Audit customer credit balances and resolve order-to-invoice reconciliation gaps'
    ],
    skills: ['Advanced SAP Transaction Mastery', 'Order Backlog Management', 'Customer Relationship Skills', 'Export Documentation', 'Consignment Processing'],
    relatedModules: ['Module 1: Navigation', 'Module 3: Order Processing', 'Module 5: Shipping', 'Module 7: Consignment & Special Sales'],
    prepAreas: 'Highlight proficiency in operational SAP transactions, reporting tools, and experience managing high-volume order flows.'
  },
  {
    id: 'sales-ops',
    title: 'Sales Operations & Commercial Analyst',
    badge: 'Analytics & Revenue Enablement',
    shortDesc: 'Leverages SAP reporting, Fiori analytical dashboards, and sales data to optimize sales pipelines and discount strategies.',
    overview: 'Sales Operations Analysts extract intelligence from SAP SD data to help commercial leadership identify customer purchase trends, optimize condition discounts, and streamline pricing policies.',
    responsibilities: [
      'Extract, aggregate, and analyze sales order and invoice performance using standard reports and Fiori',
      'Audit discount condition usage (K004/K007) to prevent unauthorized margin dilution',
      'Track customer payment compliance and sales return patterns across sales divisions',
      'Partner with IT to design automated executive sales dashboards and KPI scorecards'
    ],
    skills: ['SAP Fiori Analytics', 'Standard SD Reports (VA05, VF05)', 'Excel / Business Intelligence', 'Condition Margin Analysis', 'Cross-Functional Reporting'],
    relatedModules: ['Module 4: Pricing & Discounts', 'Module 6: Billing & Revenue', 'Module 8: Fiori Apps & Analytics'],
    prepAreas: 'Understand standard sales reports, condition pricing metrics, and how transactional data rolls into management reporting.'
  },
  {
    id: 'key-user-trainer',
    title: 'SAP End-User & Key-User Corporate Trainer',
    badge: 'Change Enablement & User Adoption',
    shortDesc: 'Trains business users across departments on new SAP rollouts, SOPs, and system upgrade workflows.',
    overview: 'When corporations implement or upgrade to SAP S/4HANA, user adoption determines project success. Key user trainers develop standard operating procedures (SOPs), job aids, and conduct hands-on training sessions.',
    responsibilities: [
      'Develop end-user training documentation, process flowcharts, and quick-reference job aids',
      'Conduct interactive training sessions for order desk staff, shipping clerks, and billing teams',
      'Perform user capability assessments and identify operational knowledge gaps',
      'Facilitate smooth post-go-live hypercare support and transition management'
    ],
    skills: ['Instructional Communication', 'Process Flowcharting', 'Standard Operating Procedures', 'SAP GUI & Fiori Navigation', 'Hypercare Support'],
    relatedModules: ['Module 1: SAP GUI/Fiori Navigation', 'Module 3: Sales Orders', 'Module 5: Shipping', 'Module 6: Billing'],
    prepAreas: 'Emphasize your ability to explain complex ERP concepts in plain, business-friendly language and create structured documentation.'
  }
];

function initCareerExplorer() {
  const container = document.getElementById('career-roles-container');
  const modal = document.getElementById('career-role-modal');
  const modalClose = document.getElementById('career-modal-close');
  const modalTitle = document.getElementById('career-modal-title');
  const modalBadge = document.getElementById('career-modal-badge');
  const modalOverview = document.getElementById('career-modal-overview');
  const modalRespList = document.getElementById('career-modal-resp');
  const modalSkills = document.getElementById('career-modal-skills');
  const modalModules = document.getElementById('career-modal-modules');
  const modalPrep = document.getElementById('career-modal-prep');

  if (!container || !modal) return;

  container.innerHTML = careerRoles.map(role => `
    <div class="role-card" data-role-id="${role.id}">
      <div>
        <span class="role-card-badge">${role.badge}</span>
        <h3 class="role-card-title">${role.title}</h3>
        <p class="role-card-desc">${role.shortDesc}</p>
      </div>
      <div class="role-card-footer">
        <span>Explore Role Details</span>
        <span>→</span>
      </div>
    </div>
  `).join('');

  function openRoleModal(role) {
    modalTitle.textContent = role.title;
    modalBadge.textContent = role.badge;
    modalOverview.textContent = role.overview;
    modalPrep.textContent = role.prepAreas;

    modalRespList.innerHTML = role.responsibilities.map(r => `<li>${r}</li>`).join('');
    modalSkills.innerHTML = role.skills.map(s => `<span class="badge badge-teal" style="margin-right: 6px; margin-bottom: 6px;">${s}</span>`).join('');
    modalModules.innerHTML = role.relatedModules.map(m => `<li>${m}</li>`).join('');

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeRoleModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  container.querySelectorAll('.role-card').forEach(card => {
    card.addEventListener('click', () => {
      const roleId = card.getAttribute('data-role-id');
      const role = careerRoles.find(r => r.id === roleId);
      if (role) openRoleModal(role);
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeRoleModal);
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeRoleModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeRoleModal();
    }
  });
}

document.addEventListener('DOMContentLoaded', initCareerExplorer);
