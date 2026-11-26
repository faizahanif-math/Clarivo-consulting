export const aboutContent = {
  heading: 'Who We Are',
  paragraphs: [
    'Clarivo Consulting is a modern tax and accounting consultancy dedicated to helping individuals and businesses manage taxation, accounting, compliance, and financial reporting with confidence.',
    'Our mission is to simplify complex financial processes through expert guidance, technology-driven solutions, and professional client support.',
    'We believe in transparency, accuracy, confidentiality, and long-term relationships.',
  ],
  mission:
    'Deliver reliable tax and accounting solutions that help businesses grow with confidence.',
  vision:
    "Become one of Pakistan's most trusted tax and accounting consulting firms by combining financial expertise with modern technology.",
  values: [
    {
      name: 'Integrity',
      description: 'Unwavering ethical conduct in every statutory filing, audit schedule, and client engagement.',
    },
    {
      name: 'Transparency',
      description: 'Clear fee structures, upfront timelines, and honest regulatory guidance with zero hidden surprises.',
    },
    {
      name: 'Professionalism',
      description: 'Institutional standards inspired by global advisory practices across every interaction.',
    },
    {
      name: 'Innovation',
      description: 'Modern cloud accounting, digital documentation, and automated workflows that eliminate friction.',
    },
    {
      name: 'Client Success',
      description: 'Proactive tax planning and financial clarity designed around your long-term growth.',
    },
    {
      name: 'Accuracy',
      description: 'Multi-level reconciliation and CA-trained review ensuring error-free statutory compliance.',
    },
    {
      name: 'Confidentiality',
      description: 'Strict data governance protecting your financial statements, identities, and corporate records.',
    },
  ],
};

export const statsData = [
  { value: 100, suffix: '+', label: 'Happy Clients' },
  { value: 98, suffix: '%', label: 'Client Satisfaction' },
  { value: 4, suffix: '+', label: 'Years Experience' },
  { value: 100, suffix: '%', label: 'Confidential Services' },
];

export const whyChooseUsData = [
  {
    title: 'CA Finalist Expertise',
    description:
      'Advisory and compliance overseen by CA Finalist leadership with completed articleship in audit, taxation, and financial reporting.',
    icon: 'Award' as const,
  },
  {
    title: 'Technology Driven',
    description:
      'Streamlined cloud accounting, digital document workflows, and analytics-backed financial reporting for modern businesses.',
    icon: 'Cpu' as const,
  },
  {
    title: 'Affordable Pricing',
    description:
      'Structured, transparent fee packages tailored for freelancers, startups, SMEs, and established corporations without hidden charges.',
    icon: 'BadgeCheck' as const,
  },
  {
    title: 'Confidential Service',
    description:
      'Strict non-disclosure protocols and controlled access safeguarding your sensitive tax, banking, and corporate records.',
    icon: 'Lock' as const,
  },
  {
    title: 'Fast Response',
    description:
      'Dedicated digital communication channels ensuring timely updates on FBR deadlines, SECP filings, and regulatory queries.',
    icon: 'Zap' as const,
  },
  {
    title: 'Professional Support',
    description:
      'Responsive online and physical consultations providing clear, actionable guidance at every stage of your business lifecycle.',
    icon: 'Headset' as const,
  },
];

export const trustReasonsData = [
  {
    title: 'Qualified Professionals',
    description: 'Guided by CA Finalist audit & tax training paired with specialized technology and analytics expertise.',
  },
  {
    title: 'Technology Driven Services',
    description: 'Digital onboarding, structured cloud bookkeeping, and rapid e-portal submissions.',
  },
  {
    title: 'Transparent Pricing',
    description: 'Clear engagement scope and predictable fees agreed upfront prior to commencement.',
  },
  {
    title: 'Confidential Client Information',
    description: 'Enterprise-grade discretion across personal wealth statements, payroll, and corporate financials.',
  },
  {
    title: 'Fast Turnaround Time',
    description: 'Proactive deadline tracking so returns, registrations, and statutory forms are filed well on time.',
  },
  {
    title: 'Personalized Business Support',
    description: 'Tailored advisory aligned with your industry, entity type, and growth objectives.',
  },
];

export const industriesData = [
  {
    name: 'Freelancers',
    focus: 'NTN registration, IT remittance tax exemptions, and annual IRIS wealth statements.',
    icon: 'Laptop' as const,
  },
  {
    name: 'IT Exporters',
    focus: 'PSEB registration, export proceeds compliance, and corporate tax structuring.',
    icon: 'Globe' as const,
  },
  {
    name: 'SMEs',
    focus: 'Full-cycle monthly bookkeeping, payroll management, and FBR withholding filings.',
    icon: 'Store' as const,
  },
  {
    name: 'Private Companies',
    focus: 'SECP annual statutory returns, IFRS financial statements, and audit support.',
    icon: 'Building2' as const,
  },
  {
    name: 'Manufacturing',
    focus: 'Cost accounting, inventory valuation, and federal sales tax input reconciliation.',
    icon: 'Factory' as const,
  },
  {
    name: 'Retail',
    focus: 'POS compliance, multi-branch ledger consolidation, and sales tax reporting.',
    icon: 'ShoppingBag' as const,
  },
  {
    name: 'Healthcare',
    focus: 'Clinic & hospital accounting, practitioner tax returns, and regulatory reporting.',
    icon: 'HeartPulse' as const,
  },
  {
    name: 'Education',
    focus: 'Institutional budgeting, payroll compliance, and exempt/non-profit governance.',
    icon: 'GraduationCap' as const,
  },
  {
    name: 'Construction',
    focus: 'Project-wise cost tracking, contractor withholding tax, and provincial tax filings.',
    icon: 'HardHat' as const,
  },
  {
    name: 'Real Estate',
    focus: 'Capital gains structuring, Section 7E compliance, and developer accounting.',
    icon: 'Landmark' as const,
  },
  {
    name: 'Landlords',
    focus: 'Rental income tax computation, property wealth reconciliation, and ATL status.',
    icon: 'KeyRound' as const,
  },
  {
    name: 'Overseas Pakistanis',
    focus: 'Non-resident filer status, remittance documentation, and asset advisory.',
    icon: 'Plane' as const,
  },
  {
    name: 'Import Export',
    focus: 'PSW/WeBOC tax alignment, customs withholding credits, and trade compliance.',
    icon: 'Ship' as const,
  },
  {
    name: 'E-commerce Businesses',
    focus: 'Payment gateway reconciliation, COD ledger tracking, and sales tax filings.',
    icon: 'ShoppingCart' as const,
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  sector: string;
  rating: number;
}

export const testimonialsData: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'Clarivo Consulting made our tax filing process simple and stress-free. Highly recommended.',
    author: 'Tariq Mahmood',
    role: 'Managing Director',
    sector: 'Private Limited Enterprise',
    rating: 5,
  },
  {
    id: 't2',
    quote:
      'Professional team, quick response, and excellent accounting services.',
    author: 'Ayesha Siddiqui',
    role: 'Founder & Lead Consultant',
    sector: 'IT & Digital Exports',
    rating: 5,
  },
  {
    id: 't3',
    quote:
      'Reliable financial consultants with outstanding client support.',
    author: 'Kamran Qureshi',
    role: 'Operations Director',
    sector: 'Manufacturing & Trade SME',
    rating: 5,
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqsData: FaqItem[] = [
  {
    id: 'ntn-docs',
    question: 'What documents are required for NTN Registration?',
    answer:
      'For individual NTN registration (salaried, freelancer, or sole proprietor), you typically need a clear copy of your valid CNIC, active mobile number registered in your own name, personal email address, recent electricity/gas bill or tenancy agreement for business premises (if applicable), and letterhead/bank maintenance certificate for business NTN. For companies or AOPs, SECP incorporation documents or partnership deeds are also required.',
  },
  {
    id: 'company-reg-time',
    question: 'How long does company registration take?',
    answer:
      'Under normal SECP processing, Private Limited or Single Member Company (SMC) incorporation typically takes 5 to 10 business days from name reservation approval, provided all director CNICs, digital signatures/e-Services verifications, and Memorandum & Articles details are complete. Subsequent NTN and bank account documentation are coordinated immediately upon incorporation.',
  },
  {
    id: 'freelancer-tax',
    question: 'Can freelancers file tax returns?',
    answer:
      'Yes. Freelancers and remote IT/software service providers in Pakistan should register their NTN and file annual income tax returns on FBR IRIS to appear on the Active Taxpayer List (ATL). Doing so reduces withholding taxes on banking transactions, property, and vehicles, and allows eligible IT exporters (especially PSEB-registered freelancers) to benefit from reduced final tax rates.',
  },
  {
    id: 'online-consultation',
    question: 'Do you provide online consultation?',
    answer:
      'Yes. Clarivo Consulting offers seamless online consultations via Zoom, Google Meet, Microsoft Teams, and WhatsApp across Pakistan and internationally, alongside scheduled physical consultations for clients who prefer in-person advisory.',
  },
  {
    id: 'overseas-pakistanis',
    question: 'Can overseas Pakistanis use your services?',
    answer:
      'Absolutely. We assist Overseas Pakistanis with non-resident FBR filer status, Active Taxpayer List (ATL) maintenance, property & rental income compliance, Section 7E exemptions where applicable, remittance documentation, and remote business or company registration in Pakistan.',
  },
  {
    id: 'contact-team',
    question: 'How can I contact your team?',
    answer:
      'You can reach our advisory team directly by calling or messaging 0339-4900149 or 0329-8898834 on WhatsApp, submitting an inquiry through our Contact page, or scheduling a dedicated session via the Book Free Consultation form.',
  },
];

export const blogCategories = [
  'All',
  'Tax Updates',
  'FBR News',
  'Accounting Tips',
  'Company Registration',
  'Business Growth',
  'Compliance',
] as const;

export type BlogCategory = (typeof blogCategories)[number];

export interface BlogArticle {
  id: string;
  title: string;
  category: Exclude<BlogCategory, 'All'>;
  readTime: string;
  date: string;
  excerpt: string;
  content: string[];
  author: string;
}

export const blogArticles: BlogArticle[] = [
  {
    id: 'atl-compliance-guide',
    title: 'Active Taxpayer List (ATL) 2026: Key Deadlines & Benefits for Individuals and SMEs',
    category: 'Tax Updates',
    readTime: '4 min read',
    date: 'November 2026',
    excerpt:
      'Understanding how timely income tax filing protects your business from elevated withholding tax rates on banking, property, and commercial transactions.',
    content: [
      'Maintaining Active Taxpayer List (ATL) status on the Federal Board of Revenue (FBR) registry is one of the highest-return compliance steps for individuals, freelancers, and corporate entities in Pakistan.',
      'Non-filers face substantially higher withholding deductions across bank cash withdrawals, vehicle registrations, property transfers, dividend distributions, and vendor payments—directly eroding working capital.',
      'Clarivo Consulting recommends reconciling bank statements, tax deduction certificates (CPRs), and wealth statements at least 45 days prior to statutory deadlines to ensure accurate and penalty-free submission.',
    ],
    author: 'Shamas Choudhary',
  },
  {
    id: 'fbr-iris-it-exports',
    title: 'FBR Documentation Checklist for IT Exporters & Freelance Service Providers',
    category: 'FBR News',
    readTime: '5 min read',
    date: 'November 2026',
    excerpt:
      'Essential Proceeds Realization Certificates (PRCs), PSEB registration steps, and IRIS reporting rules for foreign remittance earners.',
    content: [
      'Pakistan’s IT and IT-enabled services (ITeS) exporters enjoy preferential tax treatment provided export proceeds are brought into Pakistan through formal banking channels and properly documented.',
      'Key records include bank-issued Proceeds Realization Certificates (PRCs), export service invoices/contracts, and valid Pakistan Software Export Board (PSEB) registration where reduced tax rates apply.',
      'Proper classification under FBR IRIS prevents inadvertent classification of foreign remittances as unverified local income during automated compliance reviews.',
    ],
    author: 'Shamas Choudhary',
  },
  {
    id: 'cloud-bookkeeping-controls',
    title: '5 Monthly Bookkeeping Controls Every Growing SME Should Standardize',
    category: 'Accounting Tips',
    readTime: '4 min read',
    date: 'October 2026',
    excerpt:
      'Move from year-end spreadsheet scrambles to disciplined monthly close routines that keep management decisions sharp and audit-ready.',
    content: [
      'Waiting until the tax filing season to organize invoices and bank statements frequently leads to missed input tax credits and inaccurate profit visibility.',
      'Implementing a 5-point monthly close—bank reconciliation, accounts receivable aging, vendor withholding verification, payroll ledger sign-off, and digital voucher archiving—creates complete financial clarity year-round.',
    ],
    author: 'Laiba Hanif',
  },
  {
    id: 'secp-smc-vs-pvt',
    title: 'SMC vs. Private Limited Company in Pakistan: Choosing the Right SECP Structure',
    category: 'Company Registration',
    readTime: '6 min read',
    date: 'October 2026',
    excerpt:
      'Comparing liability protection, shareholder governance, banking readiness, and annual SECP compliance obligations before incorporation.',
    content: [
      'Solo founders often weigh registering as a Single Member Company (SMC-Pvt. Ltd.) against a standard multi-director Private Limited Company.',
      'While an SMC offers limited liability for a single owner with a nominee director requirement, a standard Pvt. Ltd. structure provides cleaner flexibility when onboarding co-founders, institutional partners, or equity investors.',
      'Evaluating future capital plans and regulatory licensing early avoids costly restructuring post-incorporation.',
    ],
    author: 'Shamas Choudhary',
  },
  {
    id: 'analytics-financial-growth',
    title: 'Turning Financial Data into Executive Decisions: A Practical Guide for Founders',
    category: 'Business Growth',
    readTime: '5 min read',
    date: 'October 2026',
    excerpt:
      'How structured cash-flow metrics, margin analytics, and automated reporting empower SME leadership to scale sustainably.',
    content: [
      'Revenue growth without margin and cash-conversion visibility can strain business liquidity.',
      'By pairing clean accounting ledgers with automated KPI dashboards—tracking gross margin by service line, debtor days, and operating expense ratios—founders gain real-time foresight before cash bottlenecks occur.',
    ],
    author: 'Faiza Hanif & Laiba Hanif',
  },
  {
    id: 'secp-annual-compliance',
    title: 'Post-Incorporation Compliance Calendar: Form A, Form 29 & Statutory Registers',
    category: 'Compliance',
    readTime: '4 min read',
    date: 'September 2026',
    excerpt:
      'A practical reference for newly incorporated companies to stay penalty-free with SECP annual returns and statutory filings.',
    content: [
      'Incorporating a company with the SECP is only the beginning of corporate governance. Companies must appoint auditors where applicable, hold Annual General Meetings (AGMs), and file Form A and financial statements within statutory timelines.',
      'Maintaining an updated statutory compliance calendar protects directors from regulatory penalties and preserves good standing with banks and corporate counterparties.',
    ],
    author: 'Shamas Choudhary',
  },
];
