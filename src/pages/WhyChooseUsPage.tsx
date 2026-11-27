import { CheckCircle2 } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { PageBanner } from '../components/PageBanner';
import { WhyChooseClarivoSection } from '../components/WhyChooseClarivoSection';
import { StatsCounter } from '../components/StatsCounter';
import { PreFooterCTA } from '../components/PreFooterCTA';
import { Reveal } from '../components/Reveal';
import { trustReasonsData } from '../data/content';

export function WhyChooseUsPage() {
  return (
    <>
      <SEOHead
        title="Why Choose Clarivo Consulting"
        description="Clarivo Consulting is backed by a team of experienced accounting, taxation, compliance, and technology professionals dedicated to delivering accurate, reliable, and confidential financial solutions."
        canonicalPath="/why-choose-us"
      />

      <PageBanner
        eyebrow="The Clarivo Standard"
        title="Why Choose Clarivo Consulting"
        subtitle="Experienced accounting, taxation, compliance, and technology professionals delivering accurate, reliable, and confidential financial solutions locally and internationally."
        breadcrumbLabel="Why Choose Us"
      />

      <WhyChooseClarivoSection showHeading={false} background="slate" />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="text-3xl font-bold text-[#111827]">
                Client Governance &amp; Assurance
              </h2>
              <p className="mt-3 text-[16px] text-[#475569]">
                Core institutional commitments anchoring every domestic and international engagement.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {trustReasonsData.map((reason, idx) => (
              <Reveal key={reason.title} delayMs={(idx % 3) * 60}>
                <div className="flex h-full items-start gap-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-6">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#059669]" />
                  <div>
                    <h3 className="text-[16.5px] font-bold text-[#111827]">{reason.title}</h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-[#475569]">
                      {reason.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <StatsCounter />
      <PreFooterCTA variant="final" />
    </>
  );
}
