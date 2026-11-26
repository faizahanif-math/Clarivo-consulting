export interface ExpertProfile {
  id: string;
  name: string;
  designation: string;
  roleBadge?: string;
  /**
   * Image path inside /public. To replace a placeholder with a real photo later,
   * simply update this path (e.g., '/images/team/faiza-hanif.jpg') without changing any layout code.
   */
  photo: string;
  photoAlt: string;
  isPlaceholderPhoto?: boolean;
  bio: string;
  expertiseTags: string[];
  linkedinUrl?: string;
  email?: string;
}

export const expertsData: ExpertProfile[] = [
  {
    id: 'shamas-choudhary',
    name: 'Shamas Choudhary',
    designation: 'CA Finalist | Audit & Tax Consultant',
    photo: '/images/team/shamas-choudhary.jpg',
    photoAlt: 'Shamas Choudhary — CA Finalist, Audit and Tax Consultant at Clarivo Consulting',
    isPlaceholderPhoto: false,
    bio: 'Shamas Choudhary is a CA Finalist with completed articleship and professional experience in audit, taxation, financial reporting, and regulatory compliance. He helps businesses maintain compliance with FBR and SECP requirements while providing practical financial guidance and business advisory services.',
    expertiseTags: [
      'Tax Advisory',
      'Income Tax',
      'Sales Tax',
      'Audit',
      'Financial Reporting',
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
    designation: 'Team Leader | Technology & Digital Solutions Specialist',
    roleBadge: 'Team Leader',
    // Easily replace with Faiza Hanif's real photo later: e.g., '/images/team/faiza-hanif.jpg'
    photo: '/images/team/female-placeholder.jpg',
    photoAlt: 'Faiza Hanif — Team Leader and Technology & Digital Solutions Specialist at Clarivo Consulting',
    isPlaceholderPhoto: true,
    bio: 'Faiza Hanif manages the technology and digital operations of Clarivo Consulting. She focuses on website management, client communication, digital solutions, workflow improvement, and technology-driven support that enhances the overall client experience.',
    expertiseTags: [
      'Website Management',
      'Business Technology',
      'Digital Solutions',
      'Client Support',
      'Automation',
      'Process Improvement',
      'Technology Consulting',
    ],
    linkedinUrl: 'https://www.linkedin.com/in/faiza-hanif-b84561352',
    email: 'faizahanif192@gmail.com',
  },
  {
    id: 'laiba-hanif',
    name: 'Laiba Hanif',
    designation: 'Data Science & Business Analytics Specialist',
    // Easily replace with Laiba Hanif's real photo later: e.g., '/images/team/laiba-hanif.jpg'
    photo: '/images/team/female-placeholder.jpg',
    photoAlt: 'Laiba Hanif — Data Science and Business Analytics Specialist at Clarivo Consulting',
    isPlaceholderPhoto: true,
    bio: 'Laiba Hanif specializes in business analytics, financial data management, reporting, and operational support. She transforms business data into meaningful insights that help improve decision-making and organizational performance.',
    expertiseTags: [
      'Data Analytics',
      'Business Intelligence',
      'Financial Reporting',
      'Documentation',
      'Data Management',
      'Business Insights',
    ],
    // LinkedIn intentionally omitted until available
  },
];
