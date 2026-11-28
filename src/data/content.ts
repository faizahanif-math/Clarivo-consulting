export const aboutContent = {
  heading: 'Who We Are',
  paragraphs: [
    'Clarivo Consulting is an international tax, accounting, and business consulting practice dedicated to helping individuals and organizations manage taxation, financial reporting, compliance, and advisory with clarity and precision.',
    'Our mission is to simplify complex cross-border and domestic financial obligations through qualified professional guidance, technology-driven workflows, and dependable client support.',
    'We operate on the core pillars of transparency, accuracy, strict confidentiality, and long-term institutional partnerships across every jurisdiction we serve.',
  ],
  mission:
    'Deliver reliable, standards-driven tax, accounting, and advisory solutions that empower businesses to operate and scale with confidence locally and internationally.',
  vision:
    'Serve as a globally respected tax, accounting, and financial consulting partner combining institutional financial rigor with modern technology.',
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
      description: 'Institutional standards aligned with leading international consulting firms across every interaction.',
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
      description: 'Multi-level reconciliation and qualified professional review ensuring error-free reporting.',
    },
    {
      name: 'Confidentiality',
      description: 'Strict data governance protecting your financial statements, identities, and corporate records.',
    },
  ],
};

export const statsData = [
  { value: 100, suffix: '+', label: 'Corporate & Individual Clients' },
  { value: 98, suffix: '%', label: 'Client Retention & Satisfaction' },
  { value: 8, suffix: '', label: 'Countries Served Globally' },
  { value: 100, suffix: '%', label: 'Confidential Data Governance' },
];

export const whyChooseClarivoIntro =
  'Clarivo Consulting is backed by a team of experienced accounting, taxation, compliance, and technology professionals dedicated to delivering accurate, reliable, and confidential financial solutions for individuals and businesses.';

export const whyChooseUsData = [
  {
    title: 'Qualified Accounting Professionals',
    description:
      'Experienced accounting specialists delivering IFRS-aligned financial statements, structured reconciliations, and disciplined ledger governance.',
    icon: 'Calculator' as const,
  },
  {
    title: 'Tax & Compliance Experts',
    description:
      'Dedicated tax and regulatory specialists managing domestic and cross-border filings, VAT/sales tax compliance, and statutory governance.',
    icon: 'Scale' as const,
  },
  {
    title: 'Technology-Driven Solutions',
    description:
      'Modern cloud accounting platforms, digital documentation workflows, and automated reporting built for seamless remote execution.',
    icon: 'Cpu' as const,
  },
  {
    title: 'Confidential & Secure Services',
    description:
      'Strict non-disclosure protocols and controlled access safeguarding sensitive tax, payroll, banking, and corporate records.',
    icon: 'Lock' as const,
  },
  {
    title: 'Client-Centric Approach',
    description:
      'Tailored advisory engagements structured around your industry, entity structure, and operational priorities.',
    icon: 'Users' as const,
  },
  {
    title: 'Timely & Accurate Reporting',
    description:
      'Proactive statutory calendars and multi-level reviews ensuring error-free monthly closes and on-time submissions.',
    icon: 'BadgeCheck' as const,
  },
  {
    title: 'Local & International Business Support',
    description:
      'Cross-border accounting, bookkeeping, and financial advisory supporting enterprises across Pakistan, the GCC, the UK, and the USA.',
    icon: 'Globe' as const,
  },
  {
    title: 'Professional Advisory Services',
    description:
      'Strategic financial planning, Virtual CFO guidance, feasibility modeling, and internal control assessments for sustainable growth.',
    icon: 'Briefcase' as const,
  },
  {
    title: 'Transparent Communication',
    description:
      'Clear engagement scopes, upfront fee structures, and responsive updates at every stage of your financial cycle.',
    icon: 'FileText' as const,
  },
  {
    title: 'Reliable Long-Term Partnership',
    description:
      'Consistent year-round governance built to support your organization from initial registration through multi-market expansion.',
    icon: 'ShieldCheck' as const,
  },
];

export const trustReasonsData = [
  {
    title: 'Qualified Accounting & Tax Teams',
    description: 'Multidisciplinary specialists across accounting, cross-border tax compliance, digital systems, and business analytics.',
  },
  {
    title: 'Technology Driven Delivery',
    description: 'Cloud-based ledger management, automated reconciliations, and streamlined digital portals.',
  },
  {
    title: 'Transparent Engagement Scope',
    description: 'Clear deliverables and predictable corporate retainers agreed upfront prior to commencement.',
  },
  {
    title: 'Strict Confidentiality Standards',
    description: 'Enterprise-grade discretion across personal wealth statements, payroll registers, and board financials.',
  },
  {
    title: 'Timely Global Turnaround',
    description: 'Dedicated multi-time-zone coordination ensuring zero missed statutory or management reporting deadlines.',
  },
  {
    title: 'Personalized Executive Support',
    description: 'Tailored advisory aligned with your corporate structure, jurisdiction, and expansion roadmap.',
  },
];

export type CountryCode = 'PK' | 'AE' | 'SA' | 'QA' | 'OM' | 'BH' | 'GB' | 'US';

export interface GlobalCountryItem {
  code: CountryCode;
  name: string;
  region: string;
  focus: string;
  servicesHighlight: string[];
}

export const globalClientsIntro =
  'We provide remote tax, accounting, bookkeeping, financial reporting, compliance support and business advisory services for individuals and businesses across multiple countries.';

export const globalCountriesData: GlobalCountryItem[] = [
  {
    code: 'PK',
    name: 'Pakistan',
    region: 'South Asia Hub',
    focus: 'Full-scope FBR income & sales tax, SECP company incorporation, IFRS accounting, and audit readiness.',
    servicesHighlight: ['FBR & SECP Compliance', 'Audit Support', 'Corporate Advisory'],
  },
  {
    code: 'AE',
    name: 'United Arab Emirates (UAE)',
    region: 'GCC',
    focus: 'Remote IFRS bookkeeping, UAE Corporate Tax & VAT compliance support, and management reporting for Dubai & Abu Dhabi entities.',
    servicesHighlight: ['UAE VAT & Tax Support', 'IFRS Reporting', 'Virtual CFO'],
  },
  {
    code: 'SA',
    name: 'Saudi Arabia',
    region: 'GCC',
    focus: 'Structured financial accounting, ZATCA-aligned bookkeeping schedules, payroll processing, and business advisory.',
    servicesHighlight: ['Remote Accounting', 'Bookkeeping', 'Financial Reporting'],
  },
  {
    code: 'QA',
    name: 'Qatar',
    region: 'GCC',
    focus: 'Outsourced accounting desks, financial statement compilation, and executive cash-flow reporting for Qatari SMEs.',
    servicesHighlight: ['Accounting Outsourcing', 'Financial Statements', 'Business Advisory'],
  },
  {
    code: 'OM',
    name: 'Oman',
    region: 'GCC',
    focus: 'Cloud bookkeeping, VAT reconciliation schedules, payroll management, and compliance consulting.',
    servicesHighlight: ['International Bookkeeping', 'VAT Support', 'Payroll Processing'],
  },
  {
    code: 'BH',
    name: 'Bahrain',
    region: 'GCC',
    focus: 'Remote ledger maintenance, financial reporting packs, and virtual finance department support.',
    servicesHighlight: ['Remote Accounting', 'Compliance Consulting', 'Virtual CFO'],
  },
  {
    code: 'GB',
    name: 'United Kingdom (UK)',
    region: 'Europe',
    focus: 'Cloud bookkeeping (Xero / QuickBooks), UK management accounts, payroll schedules, and accounting outsourcing.',
    servicesHighlight: ['International Bookkeeping', 'Management Reporting', 'Outsourcing'],
  },
  {
    code: 'US',
    name: 'United States (USA)',
    region: 'North America',
    focus: 'Remote US bookkeeping, accrual financial reporting, Virtual CFO forecasting, and multi-state back-office accounting.',
    servicesHighlight: ['Remote Accounting', 'Virtual CFO Support', 'Financial Reporting'],
  },
];

export const industriesData = [
  {
    name: 'Corporate Enterprises',
    focus: 'Consolidated IFRS financial reporting, Virtual CFO oversight, and regulatory compliance consulting.',
    icon: 'Building2' as const,
    image: '/images/sections/company-registration.jpg',
    imageAlt: 'Corporate headquarters glass architecture',
  },
  {
    name: 'IT Exporters & SaaS',
    focus: 'Cross-border revenue accounting, export compliance, and multi-currency ledger reconciliation.',
    icon: 'Globe' as const,
    image: '/images/sections/it-exporters.jpg',
    imageAlt: 'Technology and software export engineering',
  },
  {
    name: 'E-Commerce & Retail',
    focus: 'Payment gateway settlement tracking, inventory accounting, and indirect tax reconciliation.',
    icon: 'ShoppingCart' as const,
    image: '/images/sections/retail-ecommerce.jpg',
    imageAlt: 'Modern retail and commerce operations',
  },
  {
    name: 'SMEs & Agencies',
    focus: 'Dedicated remote bookkeeping, monthly financial close, payroll processing, and cash-flow planning.',
    icon: 'Store' as const,
    image: '/images/sections/digital-accounting.jpg',
    imageAlt: 'Digital accounting and SME analytics workspace',
  },
  {
    name: 'Manufacturing',
    focus: 'Cost accounting, inventory valuation, and federal/regional sales tax input reconciliation.',
    icon: 'Factory' as const,
    image: '/images/sections/manufacturing.jpg',
    imageAlt: 'Modern automated industrial manufacturing facility',
  },
  {
    name: 'Real Estate & Construction',
    focus: 'Project-wise cost tracking, capital gains structuring, and developer financial governance.',
    icon: 'Landmark' as const,
    image: '/images/sections/real-estate.jpg',
    imageAlt: 'Commercial real estate towers at sunset',
  },
  {
    name: 'Healthcare & Clinics',
    focus: 'Institutional budgeting, payroll compliance, and structured management reporting.',
    icon: 'HeartPulse' as const,
    image: '/images/sections/healthcare.jpg',
    imageAlt: 'Modern healthcare practice management',
  },
  {
    name: 'Education & Institutions',
    focus: 'Institutional accounting, grant & fee ledger governance, and regulatory compliance.',
    icon: 'GraduationCap' as const,
    image: '/images/sections/education-campus.jpg',
    imageAlt: 'Modern university and educational institution architecture',
  },
  {
    name: 'Import & Export',
    focus: 'Trade documentation alignment, customs withholding credits, and multi-currency payables.',
    icon: 'Ship' as const,
    image: '/images/sections/shipping-trade.jpg',
    imageAlt: 'International maritime cargo and trade',
  },
  {
    name: 'Overseas Residents & Expats',
    focus: 'Cross-border asset reporting, non-resident compliance, and remote business registration support.',
    icon: 'Plane' as const,
    image: '/images/sections/international-business.jpg',
    imageAlt: 'International financial district skyline',
  },
  {
    name: 'Independent Consultants',
    focus: 'Streamlined income tax compliance, bank remittance documentation, and wealth reconciliation.',
    icon: 'Laptop' as const,
    image: '/images/sections/corporate-workspace.jpg',
    imageAlt: 'Modern executive consultant workstation',
  },
  {
    name: 'Property & Landlords',
    focus: 'Rental income tax computation, property wealth statements, and compliance filings.',
    icon: 'KeyRound' as const,
    image: '/images/sections/office-reception.jpg',
    imageAlt: 'Architectural property and commercial interior',
  },
  {
    name: 'Professional Services',
    focus: 'Partner distribution accounting, time-to-bill analytics, and statutory compliance.',
    icon: 'Briefcase' as const,
    image: '/images/sections/business-press.jpg',
    imageAlt: 'Executive financial advisory workspace',
  },
  {
    name: 'Logistics & Supply Chain',
    focus: 'Fleet cost reporting, vendor withholding tax governance, and working capital advisory.',
    icon: 'HardHat' as const,
    image: '/images/sections/accounting-desk.jpg',
    imageAlt: 'Financial reporting and cost control desk',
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
      'Clarivo Consulting brought institutional structure to our financial reporting and cross-border tax compliance. Their responsiveness and accuracy are exceptional.',
    author: 'Tariq Mahmood',
    role: 'Managing Director',
    sector: 'Trading & Distribution Group (Pakistan & UAE)',
    rating: 5,
  },
  {
    id: 't2',
    quote:
      'Their remote accounting and Virtual CFO support gave our leadership team complete visibility over cash flow and monthly margins without local overhead.',
    author: 'Ayesha Siddiqui',
    role: 'Chief Operating Officer',
    sector: 'Technology & Digital Exports (UK & Pakistan)',
    rating: 5,
  },
  {
    id: 't3',
    quote:
      'Reliable financial consultants with disciplined compliance calendars, confidential handling of payroll, and clear executive reporting.',
    author: 'Kamran Qureshi',
    role: 'Operations Director',
    sector: 'Manufacturing & Industrial Services',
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
    id: 'international-remote',
    question: 'How does Clarivo Consulting deliver remote accounting & tax support internationally?',
    answer:
      'We operate securely via cloud accounting platforms (QuickBooks Online, Xero, Zoho Books) and encrypted document portals, assigning a dedicated accounting and compliance team aligned with your local time zone across the UAE, Saudi Arabia, Qatar, Oman, Bahrain, the UK, the USA, and Pakistan.',
  },
  {
    id: 'ntn-docs',
    question: 'What documents are required for NTN & Business Registration?',
    answer:
      'For individual or sole-proprietor NTN registration in Pakistan, you generally need a valid CNIC, registered mobile number, active email address, and utility bill/tenancy agreement for business premises. For corporate entity incorporation (Pvt. Ltd., SMC, LLP), director identification, proposed business objects, and shareholding details are required.',
  },
  {
    id: 'company-reg-time',
    question: 'How long does corporate registration take?',
    answer:
      'Under normal regulatory processing with SECP, Private Limited or Single Member Company incorporation typically completes within 5 to 10 business days following name reservation approval, provided all shareholder verifications and constitutional documents are complete.',
  },
  {
    id: 'virtual-cfo-outsourcing',
    question: 'Who should consider Virtual CFO Support or Accounting Outsourcing?',
    answer:
      'Growing SMEs, multi-region e-commerce brands, IT exporters, and international subsidiaries that require senior financial forecasting, IFRS reporting, and disciplined month-end closes—without the cost of a full-time in-house CFO or finance department—benefit significantly from our remote advisory retainers.',
  },
  {
    id: 'overseas-pakistanis',
    question: 'Can Overseas Pakistanis and foreign-owned businesses use your services?',
    answer:
      'Yes. We regularly support Overseas Pakistanis and international founders with non-resident tax compliance, property & remittance documentation, remote company formation, and ongoing cross-border bookkeeping.',
  },
  {
    id: 'contact-team',
    question: 'How can I schedule a consultation with Clarivo Consulting?',
    answer:
      'You can schedule a confidential consultation directly via our Book Consultation page, reach our advisory desk on WhatsApp or phone at 0339-4900149 or 0329-8898834, or submit an inquiry through our Contact page.',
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
  coverImage: string;
  coverAlt: string;
  excerpt: string;
  content: string[];
  author: string;
}

export const blogArticles: BlogArticle[] = [
  {
    id: 'cross-border-bookkeeping-standards',
    title: 'Building Audit-Ready IFRS & Multi-Currency Books for GCC & UK Businesses',
    category: 'Accounting Tips',
    readTime: '5 min read',
    date: 'November 2026',
    coverImage: '/images/sections/digital-accounting.jpg',
    coverAlt: 'Digital accounting laptop displaying financial metrics',
    excerpt:
      'How standardized monthly closes, multi-currency reconciliations, and structured ledgers keep growing international firms audit-ready.',
    content: [
      'Operating across multiple currencies and jurisdictions introduces FX translation nuances, payment gateway timing differences, and cross-border tax documentation requirements.',
      'By establishing a disciplined month-end close checklist—covering bank & gateway reconciliations, accruals, intercompany balances, and supporting schedules—leadership teams maintain accurate IFRS-aligned reporting year-round.',
      'Clarivo Consulting supports remote finance operations across the UAE, Saudi Arabia, Qatar, Oman, Bahrain, the UK, the US, and Pakistan.',
    ],
    author: 'Clarivo Accounting Practice',
  },
  {
    id: 'atl-compliance-guide',
    title: 'Active Taxpayer List (ATL) & Statutory Compliance: Protecting Working Capital',
    category: 'Tax Updates',
    readTime: '4 min read',
    date: 'November 2026',
    coverImage: '/images/sections/accounting-desk.jpg',
    coverAlt: 'Tax compliance calculation workspace with charts and laptop',
    excerpt:
      'Understanding how timely income tax filing protects enterprises and individuals from elevated withholding tax deductions.',
    content: [
      'Maintaining Active Taxpayer status is one of the highest-return compliance controls for individuals, consultants, and corporate entities operating in Pakistan.',
      'Non-compliant profiles incur substantially higher withholding deductions across banking transactions, property transfers, dividend distributions, and commercial vendor settlements.',
      'Reconciling bank statements, withholding certificates, and wealth schedules well ahead of statutory deadlines ensures accurate and penalty-free filing.',
    ],
    author: 'Clarivo Tax & Compliance Practice',
  },
  {
    id: 'fbr-iris-it-exports',
    title: 'Compliance Documentation for Cross-Border IT & Service Exporters',
    category: 'FBR News',
    readTime: '5 min read',
    date: 'November 2026',
    coverImage: '/images/sections/it-exporters.jpg',
    coverAlt: 'International software and IT export operations',
    excerpt:
      'Essential Proceeds Realization Certificates (PRCs), export agreements, and statutory reporting controls for international service providers.',
    content: [
      'Technology and professional service exporters operating internationally must maintain structured documentation linking foreign remittance inflows to verified export contracts and invoices.',
      'Key compliance artifacts include bank-issued Proceeds Realization Certificates (PRCs), client service agreements, and valid export board registrations where preferential tax regimes apply.',
    ],
    author: 'Clarivo Tax & Compliance Practice',
  },
  {
    id: 'virtual-cfo-cashflow',
    title: 'When Scaling Businesses Need Virtual CFO & Executive Financial Reporting',
    category: 'Business Growth',
    readTime: '5 min read',
    date: 'October 2026',
    coverImage: '/images/sections/business-growth.jpg',
    coverAlt: 'Financial growth analytics and forecasting dashboard',
    excerpt:
      'Moving beyond historical bookkeeping to 13-week cash-flow forecasting, unit margin intelligence, and board-ready financial governance.',
    content: [
      'Revenue expansion without working-capital visibility frequently creates liquidity pressure even for profitable firms.',
      'Virtual CFO oversight bridges the gap between day-to-day bookkeeping and executive strategy—delivering rolling cash-flow projections, budget variance reviews, and KPI dashboards that guide capital allocation.',
    ],
    author: 'Clarivo Advisory & Analytics Practice',
  },
  {
    id: 'secp-smc-vs-pvt',
    title: 'Selecting the Right Corporate Entity Structure Before Registration',
    category: 'Company Registration',
    readTime: '6 min read',
    date: 'October 2026',
    coverImage: '/images/sections/company-registration.jpg',
    coverAlt: 'Modern corporate architecture representing company incorporation',
    excerpt:
      'Evaluating liability protection, shareholder governance, banking readiness, and ongoing statutory compliance before incorporating.',
    content: [
      'Choosing between a Single Member Company, Private Limited Company, or cross-border subsidiary shapes your future equity flexibility, tax posture, and banking onboarding.',
      'Evaluating governance requirements, director mandates, and annual statutory obligations early prevents costly restructuring after launch.',
    ],
    author: 'Clarivo Corporate Advisory',
  },
  {
    id: 'corporate-compliance-calendar',
    title: 'Annual Statutory Governance: Maintaining Penalty-Free Corporate Standing',
    category: 'Compliance',
    readTime: '4 min read',
    date: 'September 2026',
    coverImage: '/images/sections/audit-governance.jpg',
    coverAlt: 'Corporate governance and audit signing pen',
    excerpt:
      'A practical framework for tracking annual corporate returns, statutory registers, and external audit timelines.',
    content: [
      'Corporate registration is only the first step of institutional governance. Companies must maintain statutory registers, board minutes, annual returns, and audited financial statements within regulatory windows.',
      'A centralized compliance calendar safeguards directors against administrative penalties and preserves strong standing with banks and international counterparties.',
    ],
    author: 'Clarivo Compliance Consulting',
  },
];
