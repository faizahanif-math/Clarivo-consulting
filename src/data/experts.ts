export interface ExpertProfile {
  id: string;
  name: string;
  designation: string;
  practiceDivision: string;
  roleBadge?: string;
  /**
   * Image path inside /public. To replace a placeholder with a real photo later,
   * update this path (e.g., '/images/team/faiza-hanif.jpg') without changing any layout code.
   */
  photo: string;
  photoAlt: string;
  isPlaceholderPhoto?: boolean;
  bio: string;
  expertiseTags: string[];
  linkedinUrl?: string;
  email?: string;
}

export const practiceDivisions = [
  {
    title: 'Qualified Accounting Professionals',
    description:
      'IFRS financial reporting, remote general ledger governance, audit readiness, and virtual CFO oversight.',
    icon: 'Calculator' as const,
  },
  {
    title: 'Tax & Compliance Specialists',
    description:
      'Domestic and cross-border tax compliance, statutory registrations, corporate filings, and regulatory advisory.',
    icon: 'Scale' as const,
  },
  {
    title: 'Technology & Digital Solutions',
    description:
      'Cloud accounting deployment, automated client workflows, secure documentation, and digital service delivery.',
    icon: 'Cpu' as const,
  },
  {
    title: 'Business Analytics Specialists',
    description:
      'Management reporting, cash-flow intelligence, KPI dashboards, and structured financial data management.',
    icon: 'TrendingUp' as const,
  },
];

export const expertsData: ExpertProfile[] = [
  {
    id: 'shamas-choudhary',
    name: 'Shamas Choudhary',
    designation: 'Qualified Accounting Professional | Tax & Compliance Specialist',
    practiceDivision: 'Tax, Audit & Accounting Practice',
    photo: '/images/team/shamas-choudhary.jpg',
    photoAlt:
      'Shamas Choudhary — Qualified Accounting Professional and Tax & Compliance Specialist at Clarivo Consulting',
    isPlaceholderPhoto: false,
    bio: 'Shamas Choudhary is a Qualified Accounting Professional with extensive experience in audit support, domestic and international taxation, IFRS financial reporting, and regulatory compliance. He advises businesses across multiple jurisdictions on corporate governance, tax compliance, and practical financial strategy.',
    expertiseTags: [
      'Tax Compliance',
      'Financial Reporting',
      'Audit Support',
      'Virtual CFO Support',
      'SECP Compliance',
      'Business Advisory',
      'Risk Assessment',
    ],
    linkedinUrl: 'https://www.linkedin.com/in/shamas-choudhary',
    email: 'shamasch149@gmail.com',
  },
  {
    id: 'faiza-hanif',
    name: 'Faiza Hanif',
    designation: 'Team Leader | Technology & Digital Solutions',
    practiceDivision: 'Technology & Digital Operations',
    roleBadge: 'Team Leader',
    // Easily replace with Faiza Hanif's real photo later: e.g., '/images/team/faiza-hanif.jpg'
    photo: '/images/team/female-placeholder.jpg',
    photoAlt:
      'Faiza Hanif — Team Leader and Technology & Digital Solutions Specialist at Clarivo Consulting',
    isPlaceholderPhoto: true,
    bio: 'Faiza Hanif leads technology and digital operations at Clarivo Consulting. She oversees digital infrastructure, automated client onboarding, remote delivery workflows, and technology-driven solutions that ensure seamless international client support.',
    expertiseTags: [
      'Technology & Digital Solutions',
      'Business Technology',
      'Workflow Automation',
      'Client Operations',
      'Process Improvement',
      'Digital Governance',
    ],
    linkedinUrl: 'https://www.linkedin.com/in/faiza-hanif-b84561352',
    email: 'faizahanif192@gmail.com',
  },
  {
    id: 'laiba-hanif',
    name: 'Laiba Hanif',
    designation: 'Business Analytics Specialist | Financial Reporting & Insights',
    practiceDivision: 'Business Analytics & Reporting',
    // Easily replace with Laiba Hanif's real photo later: e.g., '/images/team/laiba-hanif.jpg'
    photo: '/images/team/female-placeholder.jpg',
    photoAlt:
      'Laiba Hanif — Business Analytics Specialist at Clarivo Consulting',
    isPlaceholderPhoto: true,
    bio: 'Laiba Hanif is a Business Analytics Specialist focused on financial data management, executive reporting, and operational intelligence. She transforms complex accounting and business data into clear insights that strengthen organizational decision-making.',
    expertiseTags: [
      'Business Analytics',
      'Financial Reporting',
      'Business Intelligence',
      'Data Management',
      'Documentation',
      'Executive Insights',
    ],
    // LinkedIn intentionally omitted until available
  },
];
