export interface ServiceItem {
  id: string;
  slug: string;
  category: 'international' | 'statutory';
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
    | 'Briefcase'
    | 'Globe'
    | 'TrendingUp'
    | 'Layers';
  deliverables: string[];
  idealFor: string;
  turnaround: string;
}

export const servicesData: ServiceItem[] = [
  // INTERNATIONAL & CROSS-BORDER SERVICES
  {
    id: 'international-bookkeeping',
    slug: 'international-bookkeeping',
    category: 'international',
    title: 'International Bookkeeping',
    shortDescription:
      'Multi-currency cloud ledger maintenance, bank & gateway reconciliations, and IFRS/GAAP-ready transaction records across borders.',
    fullDescription:
      'Structured remote bookkeeping tailored for international businesses operating across the UAE, Saudi Arabia, Qatar, Oman, Bahrain, the UK, and the US. We manage QuickBooks Online, Xero, and Zoho Books ledgers with multi-currency accuracy and clean audit trails.',
    icon: 'BookOpen',
    deliverables: [
      'Multi-Currency Ledger & Bank Feed Reconciliation',
      'Accounts Payable, Receivable & Aging Governance',
      'Payment Gateway & E-Commerce Settlement Tracking',
      'Clean Month-End Trial Balance & Supporting Schedules',
    ],
    idealFor: 'SMEs, E-Commerce Brands & Multi-Region Agencies (GCC, UK, USA)',
    turnaround: 'Ongoing Weekly / Monthly Close',
  },
  {
    id: 'remote-accounting',
    slug: 'remote-accounting',
    category: 'international',
    title: 'Remote Accounting',
    shortDescription:
      'Dedicated offshore accounting desk delivering general ledger governance, month-end close, and cross-border financial control.',
    fullDescription:
      'Full-function remote accounting teams integrating seamlessly into your organization across time zones. We establish disciplined month-end close calendars, intercompany reconciliations, and accrual-based reporting without local overhead.',
    icon: 'Globe',
    deliverables: [
      'Structured Month-End & Year-End Financial Close',
      'Accruals, Prepayments & Fixed Asset Schedules',
      'Intercompany & Multi-Entity Reconciliations',
      'Cloud ERP Setup & Process Standardization',
    ],
    idealFor: 'Growing Corporations, Startups & Cross-Border Subsidiaries',
    turnaround: 'Monthly / Quarterly Reporting Cycle',
  },
  {
    id: 'virtual-cfo-support',
    slug: 'virtual-cfo-support',
    category: 'international',
    title: 'Virtual CFO Support',
    shortDescription:
      'Executive financial strategy, cash-flow forecasting, budgeting, margin analytics, and board-level decision support.',
    fullDescription:
      'Senior financial leadership on demand for businesses scaling locally or internationally. Our Virtual CFO advisory covers 13-week cash flow models, annual operating budgets, capital allocation guidance, and investor-ready financial decks.',
    icon: 'TrendingUp',
    deliverables: [
      'Rolling Cash Flow Forecasts & Working Capital Optimization',
      'Annual Budgeting, Variance & Profitability Analysis',
      'Executive KPI Dashboards & Unit Economics Reviews',
      'Board Reporting Packs & Investor Due Diligence Prep',
    ],
    idealFor: 'Funded Startups, Scaling SMEs & Regional Holding Entities',
    turnaround: 'Monthly / Quarterly Executive Retainer',
  },
  {
    id: 'financial-reporting',
    slug: 'financial-reporting',
    category: 'international',
    title: 'Financial Reporting',
    shortDescription:
      'IFRS and management financial statements prepared for boards, external auditors, banking partners, and regulatory filings.',
    fullDescription:
      'Institutional-grade financial statement compilation and reporting aligned with International Financial Reporting Standards (IFRS). We prepare Balance Sheets, Income Statements, Cash Flows, and comprehensive disclosure notes ready for external audit.',
    icon: 'Calculator',
    deliverables: [
      'IFRS-Compliant Annual & Interim Financial Statements',
      'Consolidated Group & Multi-Branch Reporting',
      'Management Reporting Packs for Stakeholders & Lenders',
      'Audit Readiness Working Paper Compilation',
    ],
    idealFor: 'Private Companies, Regulated Entities & Corporate Groups',
    turnaround: 'Monthly / Quarterly / Annual Cycle',
  },
  {
    id: 'business-registration-support',
    slug: 'business-registration-support',
    category: 'international',
    title: 'Business Registration Support',
    shortDescription:
      'End-to-end entity formation guidance, incorporation documentation, statutory onboarding, and cross-border structuring.',
    fullDescription:
      'Comprehensive corporate formation and expansion support for founders establishing entities in Pakistan or structuring cross-border operations across the UAE, UK, and US. From constitutional documents to tax and banking onboarding, every step is documented cleanly.',
    icon: 'Building2',
    deliverables: [
      'Entity Structure Selection & Incorporation Documentation',
      'SECP Registration (Pvt. Ltd., SMC, LLP) & Statutory Setup',
      'Cross-Border Formation Coordination & Tax ID Onboarding',
      'Post-Incorporation Compliance Calendar & Registers',
    ],
    idealFor: 'Founders, International Entrepreneurs & Expanding Enterprises',
    turnaround: '5–10 Business Days (Jurisdiction Dependent)',
  },
  {
    id: 'tax-compliance',
    slug: 'tax-compliance',
    category: 'international',
    title: 'Tax Compliance',
    shortDescription:
      'Structured corporate & individual tax filings, VAT/sales tax reconciliation, withholding governance, and cross-border tax alignment.',
    fullDescription:
      'Proactive direct and indirect tax compliance across domestic and regional frameworks—covering FBR income & sales tax filings, GCC VAT/corporate tax documentation support, withholding tax schedules, and cross-border remittance compliance.',
    icon: 'Scale',
    deliverables: [
      'Corporate & Personal Income Tax Return Preparation',
      'VAT / Sales Tax Filing Support & Input Reconciliation',
      'Withholding Tax Compliance & Statutory Challans',
      'Cross-Border Tax Documentation & Regulatory Responses',
    ],
    idealFor: 'International Service Exporters, Corporates & Non-Residents',
    turnaround: 'Scheduled Monthly / Annual Cycles',
  },
  {
    id: 'payroll-processing',
    slug: 'payroll-processing',
    category: 'international',
    title: 'Payroll Processing',
    shortDescription:
      'Confidential global & local payroll computation, statutory deductions, digital payslips, and employer compliance schedules.',
    fullDescription:
      'Accurate, confidential payroll administration for domestic teams and distributed international workforces. We handle gross-to-net computations, statutory tax withholdings, EOBI/social contributions, contractor payout schedules, and annual employer statements.',
    icon: 'Users',
    deliverables: [
      'Monthly Payroll Registers & Automated Digital Payslips',
      'Statutory Salary Tax & Deduction Computations',
      'Remote Contractor & Multi-Currency Payout Reconciliation',
      'Annual Employer Tax & Contribution Filings',
    ],
    idealFor: 'Distributed Teams, Corporate Offices & Scaling SMEs',
    turnaround: 'Monthly / Bi-Weekly Payroll Cycle',
  },
  {
    id: 'accounting-outsourcing',
    slug: 'accounting-outsourcing',
    category: 'international',
    title: 'Accounting Outsourcing',
    shortDescription:
      'Scalable back-office finance department outsourcing for CPA/accounting practices and international enterprises.',
    fullDescription:
      'Dedicated, white-glove accounting outsourcing designed to reduce operational cost while elevating reporting discipline. Ideal for international businesses and partner firms seeking reliable day-to-day ledger processing, reconciliations, and year-end file preparation.',
    icon: 'Layers',
    deliverables: [
      'Dedicated Offshore Accounting & Bookkeeping Capacity',
      'Standardized SOPs, Review Checklists & SLA Timelines',
      'Year-End Working Papers & Tax-Ready Trial Balances',
      'Confidential Cloud Access & Data Governance Controls',
    ],
    idealFor: 'International SMEs, Multi-Location Groups & Partner Firms',
    turnaround: 'Dedicated Monthly Engagement',
  },
  {
    id: 'business-advisory',
    slug: 'business-advisory',
    category: 'international',
    title: 'Business Advisory',
    shortDescription:
      'Financial feasibility modeling, pricing architecture, operational analytics, and strategic growth consulting.',
    fullDescription:
      'Integrated financial and analytical consulting helping leadership teams evaluate new market entry, optimize cost structures, strengthen internal controls, and build bankable business plans backed by reliable data.',
    icon: 'Briefcase',
    deliverables: [
      'Financial Feasibility Studies & Expansion Modeling',
      'Cost Optimization & Margin Improvement Reviews',
      'Business Process & Workflow Automation Advisory',
      'Executive Decision-Support Analytics & Dashboards',
    ],
    idealFor: 'Founders, Executive Teams & Cross-Border Investors',
    turnaround: 'Custom Project / Advisory Retainer',
  },
  {
    id: 'compliance-consulting',
    slug: 'compliance-consulting',
    category: 'international',
    title: 'Compliance Consulting',
    shortDescription:
      'Corporate secretarial governance, internal control assessments, audit readiness, and multi-jurisdiction regulatory oversight.',
    fullDescription:
      'End-to-end regulatory risk management keeping your organization aligned with corporate registries, tax authorities, and audit standards. We establish compliance calendars, review internal financial controls, and support external audit coordination.',
    icon: 'ShieldCheck',
    deliverables: [
      'Corporate Secretarial Filings & Statutory Register Maintenance',
      'Internal Financial Controls & Risk Assessment Reviews',
      'External Audit Coordination & Schedule Preparation',
      'Regulatory Notice Analysis & Compliance Remediation',
    ],
    idealFor: 'Private Limited Companies, Subsidiaries & Regulated Entities',
    turnaround: 'Ongoing Governance / Project Basis',
  },

  // DOMESTIC & STATUTORY PRACTICE (PAKISTAN)
  {
    id: 'income-tax',
    slug: 'income-tax',
    category: 'statutory',
    title: 'Income Tax',
    shortDescription:
      'Accurate FBR NTN registration, annual income tax return filing, wealth statements, and Active Taxpayer List (ATL) compliance.',
    fullDescription:
      'Comprehensive personal and corporate income tax preparation, IRIS portal management, wealth reconciliation, and withholding tax compliance structured to keep individuals, professionals, and enterprises fully compliant with Federal Board of Revenue (FBR) regulations.',
    icon: 'FileText',
    deliverables: [
      'NTN & FBR IRIS Profile Registration',
      'Annual Income Tax Return & Wealth Statement',
      'Active Taxpayer List (ATL) Status Management',
      'FBR Notices & Audit Response Representation',
    ],
    idealFor: 'Salaried Individuals, Consultants, AOPs & Private Limited Companies',
    turnaround: '2–5 Business Days',
  },
  {
    id: 'sales-tax',
    slug: 'sales-tax',
    category: 'statutory',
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
    id: 'secp-compliance',
    slug: 'secp-compliance',
    category: 'statutory',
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
    category: 'statutory',
    title: 'Audit Support',
    shortDescription:
      'Internal control reviews, audit readiness schedules, external auditor coordination, and regulatory tax audit preparation.',
    fullDescription:
      'Dedicated audit preparation and assurance support grounded in institutional audit discipline—organizing working papers, resolving reconciliation discrepancies, strengthening internal controls, and coordinating smoothly with external or statutory auditors.',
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
];

export const internationalServices = servicesData.filter(
  (service) => service.category === 'international'
);

export const statutoryServices = servicesData.filter(
  (service) => service.category === 'statutory'
);
