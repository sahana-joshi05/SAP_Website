/**
 * SV CurioTech — Central Configuration for All 12 SAP Course Modules
 * ------------------------------------------------------------------
 * Verified existing SV CurioTech course URLs are configured below.
 * To add or update a dedicated course URL later (for example, once a
 * dedicated SAP Business One page is published), simply update `url`
 * for that module below—every course card, navbar dropdown item, and
 * footer reference reads from this single source of truth.
 */
window.SV_COURSES_CONFIG = {
  brand: {
    name: 'SV CurioTech',
    tagline: 'Innovating Education Through Technology',
    whatsappNumber: '916361702540',
    whatsappDisplay: '+91-6361702540',
    phoneHref: 'tel:+916361702540',
    email: 'svcuriotech@gmail.com',
    mainSiteUrl: 'https://www.svcuriotech.com/',
    allCoursesUrl: 'https://www.svcuriotech.com/courses',
    brochureUrl: '/assets/brochure/SV-CurioTech-SAP-Courses-Hyderabad-Brochure.pdf',
    social: {
      instagram: 'https://www.instagram.com/sv_curiotech?stkn=MW96eG5sNWpla3h3cQ==',
      youtube: 'https://www.youtube.com/@SVCURIOTECH',
      linkedin: 'https://www.linkedin.com/in/sv-curiotech-7764a0419'
    }
  },

  courses: [
    {
      id: 'sap-sd',
      name: 'SAP SD',
      fullName: 'Sales & Distribution',
      category: 'functional',
      categoryLabel: 'Functional',
      description: 'Master order-to-cash: sales orders, pricing, shipping and billing.',
      url: 'https://www.svcuriotech.com/sap-sd-training-in-hyderabad/',
      urlStatus: 'live'
    },
    {
      id: 'sap-fico',
      name: 'SAP FICO',
      fullName: 'Finance & Controlling',
      category: 'functional',
      categoryLabel: 'Functional',
      description: 'Learn financial accounting and controlling from ledgers to cost analysis.',
      url: 'https://www.svcuriotech.com/sap-fico-training-in-hyderabad/',
      urlStatus: 'live'
    },
    {
      id: 'sap-mm',
      name: 'SAP MM',
      fullName: 'Materials Management',
      category: 'functional',
      categoryLabel: 'Functional',
      description: 'Handle procurement, inventory and invoice verification end to end.',
      url: 'https://www.svcuriotech.com/sap-mm-training-in-hyderabad/',
      urlStatus: 'live'
    },
    {
      id: 'sap-pp',
      name: 'SAP PP',
      fullName: 'Production Planning',
      category: 'functional',
      categoryLabel: 'Functional',
      description: 'Plan and run production with BOMs, routings, MRP and orders.',
      url: 'https://www.svcuriotech.com/sap-pp-training-in-bangalore/',
      urlStatus: 'live'
    },
    {
      id: 'sap-hcm',
      name: 'SAP HCM',
      fullName: 'Human Capital Management',
      category: 'functional',
      categoryLabel: 'Functional',
      description: 'Manage organisation, personnel, time and payroll processes.',
      url: 'https://www.svcuriotech.com/sap-hcm-training-in-hsr-layout',
      urlStatus: 'live'
    },
    {
      id: 'sap-successfactors',
      name: 'SAP SuccessFactors',
      fullName: 'Cloud HR & Talent Suite',
      category: 'cloud',
      categoryLabel: 'Cloud & ERP',
      description: 'Configure cloud HR: Employee Central, recruiting, performance and more.',
      url: 'https://www.svcuriotech.com/sap-successfactors-training-in-bangalore/',
      urlStatus: 'live'
    },
    {
      id: 'sap-security',
      name: 'SAP Security',
      fullName: 'Roles & Authorisations',
      category: 'technical',
      categoryLabel: 'Technical & Admin',
      description: 'Design roles and authorisations that protect business data.',
      url: 'https://www.svcuriotech.com/courses/sap-security',
      urlStatus: 'live'
    },
    {
      id: 'sap-grc',
      name: 'SAP GRC',
      fullName: 'Governance, Risk & Compliance',
      category: 'technical',
      categoryLabel: 'Technical & Admin',
      description: 'Control access risk and compliance with GRC tools.',
      url: 'https://www.svcuriotech.com/courses/sap-grc',
      urlStatus: 'live'
    },
    {
      id: 'sap-basis',
      name: 'SAP Basis',
      fullName: 'System Administration',
      category: 'technical',
      categoryLabel: 'Technical & Admin',
      description: 'Administer the SAP landscape: installation, transports, performance.',
      url: 'https://www.svcuriotech.com/sap-basis-training-in-hsr-layout',
      urlStatus: 'live'
    },
    {
      id: 'sap-abap',
      name: 'SAP ABAP',
      fullName: 'Enterprise Development',
      category: 'technical',
      categoryLabel: 'Technical & Admin',
      description: 'Develop reports, forms, interfaces and enhancements.',
      url: 'https://www.svcuriotech.com/sap-abap-training-in-bangalore/',
      urlStatus: 'live'
    },
    {
      id: 'sap-ariba',
      name: 'SAP Ariba',
      fullName: 'Cloud Procurement',
      category: 'cloud',
      categoryLabel: 'Cloud & ERP',
      description: 'Run cloud procurement, sourcing and contract management.',
      url: 'https://www.svcuriotech.com/sap-ariba-training-in-bangalore/',
      urlStatus: 'live'
    },
    {
      id: 'sap-business-one',
      name: 'SAP Business One',
      fullName: 'SME ERP Solution',
      category: 'cloud',
      categoryLabel: 'Cloud & ERP',
      description: 'Implement and use SAP\u2019s ERP for growing small and mid-sized businesses.',
      // Dedicated SAP Business One URL is not yet published on svcuriotech.com.
      // Replace `null` with the live URL when available; meanwhile clicking Explore
      // opens the SAP Business One syllabus & demo enquiry modal cleanly.
      url: null,
      urlStatus: 'pending_url'
    }
  ]
};
