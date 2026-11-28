import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { PageBanner } from '../components/PageBanner';
import { FaqAccordion } from '../components/FaqAccordion';
import { PreFooterCTA } from '../components/PreFooterCTA';
import { Reveal } from '../components/Reveal';
import { faqsData } from '../data/content';

export function FaqPage() {
  return (
    <>
      <SEOHead
        title="Frequently Asked Questions"
        description="Answers to common questions about NTN registration documents, SECP company registration timelines, freelancer tax returns, online consultations, and services for overseas Pakistanis."
        canonicalPath="/faq"
      />

      <PageBanner
        eyebrow="Frequently Asked Questions"
        title="Tax, Registration & Compliance FAQ"
        subtitle="Clear, practical guidance on FBR tax filing, SECP company incorporation, freelancer returns, and how to engage our advisory team."
        breadcrumbLabel="FAQ"
      />

      <section className="bg-[#F8FAFC] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_12px_36px_-14px_rgba(15,23,42,0.1)]">
                <img
                  src="/images/sections/financial-planning.jpg"
                  alt="Financial planning and tax documentation consultation"
                  loading="lazy"
                  className="h-64 w-full object-cover"
                />
                <div className="border-t border-slate-100 p-6">
                  <h2 className="text-[18px] font-bold text-[#111827]">
                    Have a specific regulatory or tax question?
                  </h2>
                  <p className="mt-1.5 text-[14px] text-[#475569]">
                    Speak directly with our advisory desk for case-specific guidance.
                  </p>
                  <Link
                    to="/contact"
                    className="btn-corporate-primary mt-5 inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-[14px] font-semibold"
                  >
                    <span>Ask Our Team</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-7" delayMs={80}>
              <FaqAccordion items={faqsData} />
            </Reveal>
          </div>
        </div>
      </section>

      <PreFooterCTA variant="final" />
    </>
  );
}
