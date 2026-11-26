import { SEOHead } from '../components/SEOHead';
import { PageBanner } from '../components/PageBanner';

export function PrivacyPolicyPage() {
  return (
    <>
      <SEOHead
        title="Privacy Policy"
        description="Read Clarivo Consulting's Privacy Policy detailing confidentiality, financial document handling, data security, and regulatory compliance."
        canonicalPath="/privacy-policy"
      />

      <PageBanner
        eyebrow="Legal & Governance"
        title="Privacy Policy"
        subtitle="Effective Date: November 2026 — How Clarivo Consulting collects, safeguards, and processes client information."
        breadcrumbLabel="Privacy Policy"
      />

      <section className="bg-[#F8FAFC] py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-8 rounded-2xl border border-slate-200 bg-white p-8 sm:p-12 text-[15.5px] leading-relaxed text-[#475569]">
            <div>
              <h2 className="text-xl font-bold text-[#111827]">1. Commitment to Confidentiality</h2>
              <p className="mt-3">
                Clarivo Consulting recognizes the sensitive nature of personal identification, tax records, banking statements, payroll registers, and corporate filings. We maintain strict professional confidentiality across all client engagements in accordance with applicable laws and professional standards in Pakistan.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#111827]">2. Information We Collect</h2>
              <p className="mt-3">
                When you contact us, book a consultation, or engage our services, we may collect your name, phone number, email address, business name, CNIC/NTN details, FBR IRIS or SECP portal documentation, and accounting records strictly necessary to deliver the requested advisory or compliance service.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#111827]">3. Purpose of Processing</h2>
              <p className="mt-3">
                Your information is used solely to: (a) respond to inquiries and schedule consultations; (b) prepare and submit statutory tax returns, registrations, and SECP filings with your authorization; (c) maintain accounting, bookkeeping, and audit working papers; and (d) fulfill legal or regulatory obligations.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#111827]">4. Non-Disclosure &amp; Third Parties</h2>
              <p className="mt-3">
                Clarivo Consulting never sells, rents, or trades client information. Disclosures are made only to statutory authorities (such as FBR, SECP, PRA, SRB, KPRA, BRA, or PSEB) with your explicit consent as part of executing your engagement, or where required by law.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#111827]">5. Data Security &amp; Retention</h2>
              <p className="mt-3">
                We employ access controls, encrypted communication channels, and organized document archiving to protect client files against unauthorized access or loss. Records are retained only for as long as necessary to provide services and satisfy statutory retention requirements.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#111827]">6. Contact Regarding Privacy</h2>
              <p className="mt-3">
                For questions or requests regarding your data, please contact us at{' '}
                <a href="tel:+923394900149" className="font-semibold text-[#0F172A] underline">
                  0339-4900149
                </a>{' '}
                or through our Contact page.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
