export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  icon:
    | 'FileText'
    | 'Receipt'
    | 'Building2'
    | 'Calculator'
    | 'BookOpen'
    | 'Users'
    | 'Scale'
    | 'ShieldCheck'
    | 'ClipboardCheck'
    | 'Briefcase';
  deliverables: string[];
  idealFor: string;
  turnaround: string;
}

export const servicesData: ServiceItem[] = [
  {
    id: 'income-tax',
    slug: 'income-tax',
    title: 'Income Tax',
    shortDescription:
      'Accurate FBR NTN registration, annual income tax return filing, wealth statements, and Active Taxpayer List (ATL) compliance.',
    fullDescription:
      'Comprehensive personal and corporate income tax preparation, IRIS portal management, wealth reconciliation, and withholding tax compliance structured to keep individuals, salaried professionals, freelancers, and enterprises fully compliant with Federal Board of Revenue (FBR) regulations.',
    icon: 'FileText',
    deliverables: [
      'NTN & FBR IRIS Profile Registration',
      'Annual Income Tax Return & Wealth Statement',
      'Active Taxpayer List (ATL) Status Management',
      'FBR Notices & Audit Response Representation',
    ],
    idealFor: 'Salaried Individuals, Freelancers, AOPs & Private Limited Companies',
    turnaround: '2–5 Business Days',
  },
  {
    id: 'sales-tax',
    slug: 'sales-tax',
    title: 'Sales Tax',
    shortDescription:
      'End-to-end STRN registration, monthly sales tax return filing across FBR, PRA, SRB, KPRA, and BRA, and input tax adjustments.',
    fullDescription:
      'Structured indirect tax compliance covering federal goods and provincial services sales tax registrations, monthly Annexure-C reconciliation, input-output adjustments, and tax credit optimization with zero missed statutory deadlines.',
    icon: 'Receipt',
    deliverables: [
      'STRN & Provincial Sales Tax Registration (PRA / SRB / KPRA / BRA)',
      'Monthly Sales Tax Return Filing & Challan Preparation',
      'Input Tax Claim Verification & Invoice Reconciliation',
      'POS Integration & Withholding Sales Tax Compliance',
    ],
    idealFor: 'Manufacturers, Importers, Exporters, Retailers & Service Providers',
    turnaround: 'Monthly Retainer / 3–5 Days Registration',
  },
  {
    id: 'company-registration',
    slug: 'company-registration',
    title: 'Company Registration',
    shortDescription:
      'Seamless SECP incorporation for Private Limited (Pvt. Ltd.), Single Member Companies (SMC), LLPs, and Partnership Firms.',
    fullDescription:
      'Complete corporate structuring and incorporation services from name reservation and Memorandum & Articles of Association drafting to Certificate of Incorporation issuance, post-incorporation bank account documentation, and statutory tax onboarding.',
    icon: 'Building2',
    deliverables: [
      'SECP Name Availability & e-Services Portal Setup',
      'Custom Memorandum (MoA) & Articles of Association (AoA)',
      'Pvt. Ltd., SMC, LLP & Partnership Deed Registration',
      'PSEB, Chamber of Commerce & Trademark Coordination',
    ],
    idealFor: 'Startups, IT Exporters, Joint Ventures & Expanding Businesses',
    turnaround: '5–10 Business Days',
  },
  {
    id: 'accounting',
    slug: 'accounting',
    title: 'Accounting',
    shortDescription:
      'IFRS-aligned financial statements, general ledger governance, management reporting, and corporate financial close processes.',
    fullDescription:
      'Institutional-grade accounting oversight delivering accurate Balance Sheets, Profit & Loss Statements, Cash Flow Statements, and variance analyses that satisfy boards, banks, auditors, and regulatory authorities.',
    icon: 'Calculator',
    deliverables: [
      'Monthly & Annual Financial Statements (IFRS / IAS Aligned)',
      'Chart of Accounts Design & Cloud ERP Implementation',
      'Management Reporting Packs & Cash Flow Forecasting',
      'Receivables, Payables & Fixed Asset Register Management',
    ],
    idealFor: 'SMEs, Private Companies, Healthcare & Construction Firms',
    turnaround: 'Monthly / Quarterly Reporting Cycle',
  },
  {
    id: 'bookkeeping',
    slug: 'bookkeeping',
    title: 'Bookkeeping',
    shortDescription:
      'Systematic daily transaction recording, bank reconciliations, expense categorization, and audit-ready cloud ledger maintenance.',
    fullDescription:
      'Disciplined, technology-driven bookkeeping using QuickBooks, Xero, Zoho Books, or custom structured ledgers so your financial records remain clean, reconciled, and ready for tax filing or audit at any moment.',
    icon: 'BookOpen',
    deliverables: [
      'Weekly / Monthly Transaction Recording & Classification',
      'Multi-Bank & Payment Gateway Reconciliations',
      'Expense Audit Trail & Digital Voucher Archiving',
      'Clean Trial Balance Preparation for Statutory Filing',
    ],
    idealFor: 'E-commerce Stores, SMEs, Clinics & Freelance Agencies',
    turnaround: 'Ongoing Weekly / Monthly',
  },
  {
    id: 'payroll',
    slug: 'payroll',
    title: 'Payroll',
    shortDescription:
      'Accurate salary computation, monthly income tax deduction under Section 149, EOBI/PESSI filings, and digital payslips.',
    fullDescription:
      'Confidential, compliant payroll administration covering gross-to-net salary schedules, statutory withholding tax calculations, annual employer statements, provident fund tracking, and timely payslip distribution.',
    icon: 'Users',
    deliverables: [
      'Monthly Payroll Register & Automated Payslip Generation',
      'Employee Salary Withholding Tax (Sec. 149) Calculations',
      'EOBI, Social Security & Provident Fund Compliance',
      'Annual Employer Withholding Statements (FBR IRIS)',
    ],
    idealFor: 'Growing Startups, Corporate Offices & Multi-Branch SMEs',
    turnaround: 'Monthly Payroll Cycle',
  },
  {
    id: 'tax-advisory',
    slug: 'tax-advisory',
    title: 'Tax Advisory',
    shortDescription:
      'Proactive tax planning, IT export exemption structuring, cross-border remittance guidance, and legal tax optimization.',
    fullDescription:
      'Strategic tax advisory led by CA Finalist expertise to help businesses and high-earning professionals structure transactions efficiently, leverage lawful exemptions, minimize tax exposure, and prevent regulatory disputes.',
    icon: 'Scale',
    deliverables: [
      'Corporate & Personal Tax Structuring Review',
      'IT & IT-Enabled Services Export Tax Exemption Advisory',
      'Withholding Tax Compliance Diagnostics',
      'Overseas Pakistani Remittance & Property Tax Guidance',
    ],
    idealFor: 'IT Exporters, Overseas Pakistanis, Investors & Corporate Boards',
    turnaround: 'Scheduled Advisory Engagements',
  },
  {
    id: 'secp-compliance',
    slug: 'secp-compliance',
    title: 'SECP Compliance',
    shortDescription:
      'Annual Form A / Form 29 filings, director & shareholding changes, statutory registers, and corporate secretarial maintenance.',
    fullDescription:
      'Reliable corporate secretarial and SECP statutory compliance ensuring your company avoids late-filing penalties, maintains valid statutory registers, and executes structural changes accurately on the SECP eZfile / e-Services portal.',
    icon: 'ShieldCheck',
    deliverables: [
      'Annual Statutory Returns (Form A, Form 29, Form 9)',
      'Change of Directors, Registered Office & Share Transfers',
      'Paid-Up Capital Enhancement & Board Resolutions',
      'Statutory Registers & Minute Book Maintenance',
    ],
    idealFor: 'SECP-Registered Private Limited, SMC & Non-Profit Entities',
    turnaround: '2–7 Business Days per Filing',
  },
  {
    id: 'audit-support',
    slug: 'audit-support',
    title: 'Audit Support',
    shortDescription:
      'Internal control reviews, audit readiness schedules, external auditor coordination, and FBR tax audit representation.',
    fullDescription:
      'Dedicated audit preparation and support grounded in CA articleship audit discipline—organizing working papers, resolving reconciliation discrepancies, strengthening internal controls, and coordinating smoothly with external or statutory auditors.',
    icon: 'ClipboardCheck',
    deliverables: [
      'Pre-Audit Financial Clean-Up & Working Paper Files',
      'Internal Control Assessment & Risk Mitigation',
      'External Auditor Liaison & Schedule Preparation',
      'FBR Section 177 / 122 Audit Documentation Support',
    ],
    idealFor: 'Private Companies, NGOs, Manufacturing & Regulated Entities',
    turnaround: 'Project-Based (1–4 Weeks)',
  },
  {
    id: 'business-consultancy',
    slug: 'business-consultancy',
    title: 'Business Consultancy',
    shortDescription:
      'Financial feasibility modeling, pricing strategy, workflow automation, and executive decision-support analytics.',
    fullDescription:
      'Integrated financial and technology consulting combining accounting rigor with modern business analytics and process automation—helping founders make confident investment, expansion, and operational decisions.',
    icon: 'Briefcase',
    deliverables: [
      'Financial Projections, Budgeting & Break-Even Analysis',
      'Business Process & Workflow Automation Advisory',
      'Executive KPI Dashboards & Profitability Analytics',
      'Startup Readiness & Investor Documentation Support',
    ],
    idealFor: 'Founders, Family Businesses, SMEs & Scaling Enterprises',
    turnaround: 'Custom Engagement Scope',
  },
];
