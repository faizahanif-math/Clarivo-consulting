import { SEOHead } from '../components/SEOHead';
import { PageBanner } from '../components/PageBanner';

export function TermsPage() {
  return (
    <>
      <SEOHead
        title="Terms & Conditions"
        description="Terms & Conditions governing website usage, advisory consultations, engagement scope, and statutory filing responsibilities at Clarivo Consulting."
        canonicalPath="/terms-and-conditions"
      />

      <PageBanner
        eyebrow="Legal & Governance"
        title="Terms & Conditions"
        subtitle="Effective Date: November 2026 — Terms governing the use of Clarivo Consulting's website and professional advisory services."
        breadcrumbLabel="Terms & Conditions"
      />

      <section className="bg-[#F8FAFC] py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-8 rounded-2xl border border-slate-200 bg-white p-8 sm:p-12 text-[15.5px] leading-relaxed text-[#475569]">
            <div>
              <h2 className="text-xl font-bold text-[#111827]">1. Scope of Website Information</h2>
              <p className="mt-3">
                Content published on the Clarivo Consulting website—including service summaries, FAQs, and tax or regulatory blog articles—is provided for general informational purposes only and does not constitute formal legal or tax advice without a confirmed engagement.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#111827]">2. Client Engagement &amp; Authorization</h2>
              <p className="mt-3">
                Formal tax filing, SECP incorporation, accounting, audit support, or advisory services commence only upon mutual agreement on scope, fee schedule, and submission of required client authorization and source documentation.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#111827]">3. Accuracy of Client Records</h2>
              <p className="mt-3">
                Clients are responsible for providing complete, accurate, and authentic financial records, bank statements, invoices, and identification documents in a timely manner. Clarivo Consulting prepares filings and reports based on verified client-supplied information.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#111827]">4. Statutory Timelines &amp; Government Fees</h2>
              <p className="mt-3">
                Processing times with FBR, SECP, provincial revenue authorities, or PSEB are subject to portal availability and official regulatory review. Government challans, registration fees, and statutory levies are separate from professional consultancy fees unless explicitly stated otherwise in writing.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#111827]">5. Intellectual Property</h2>
              <p className="mt-3">
                All branding, text, architectural layouts, and publications on this website are the intellectual property of Clarivo Consulting and may not be reproduced or redistributed without prior written permission.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#111827]">6. Governing Law</h2>
              <p className="mt-3">
                These Terms &amp; Conditions are governed by the laws of the Islamic Republic of Pakistan.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
