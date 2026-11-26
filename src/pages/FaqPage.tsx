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
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <FaqAccordion items={faqsData} />
          </Reveal>

          <Reveal delayMs={80}>
            <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-7 sm:flex-row">
              <div>
                <h2 className="text-[18px] font-bold text-[#111827]">
                  Have a specific regulatory or tax question?
                </h2>
                <p className="mt-1 text-[14.5px] text-[#475569]">
                  Speak directly with our advisory desk for case-specific guidance.
                </p>
              </div>
              <Link
                to="/contact"
                className="btn-corporate-primary inline-flex shrink-0 items-center gap-2 rounded-lg px-5 py-3 text-[14px] font-semibold"
              >
                <span>Ask Our Team</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <PreFooterCTA variant="final" />
    </>
  );
}
