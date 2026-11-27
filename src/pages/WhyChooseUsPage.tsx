import { CheckCircle2 } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { PageBanner } from '../components/PageBanner';
import { DynamicIcon } from '../components/ServiceIcon';
import { StatsCounter } from '../components/StatsCounter';
import { PreFooterCTA } from '../components/PreFooterCTA';
import { Reveal } from '../components/Reveal';
import { trustReasonsData, whyChooseUsData } from '../data/content';

export function WhyChooseUsPage() {
  return (
    <>
      <SEOHead
        title="Why Businesses Choose Clarivo Consulting"
        description="Discover why organizations locally and internationally choose Clarivo Consulting for our professional team, reliable services, confidential client information, technology-driven solutions, timely compliance, and international support."
        canonicalPath="/why-choose-us"
      />

      <PageBanner
        eyebrow="The Clarivo Standard"
        title="Why Businesses Choose Clarivo Consulting"
        subtitle="Institutional financial standards, qualified accounting oversight, and technology-driven delivery supporting clients locally and internationally."
        breadcrumbLabel="Why Choose Us"
      />

      <section className="bg-[#F8FAFC] py-16 lg:py-24 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {whyChooseUsData.map((item, idx) => (
              <Reveal key={item.title} delayMs={(idx % 3) * 70}>
                <div className="corporate-card h-full p-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0F172A] text-[#14B8A6]">
                    <DynamicIcon name={item.icon} className="h-6 w-6" />
                  </div>
                  <h2 className="mt-6 text-xl font-bold text-[#111827]">{item.title}</h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#475569]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="text-3xl font-bold text-[#111827]">
                Client Governance &amp; Assurance
              </h2>
              <p className="mt-3 text-[16px] text-[#475569]">
                Six core commitments anchoring every domestic and international engagement.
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
