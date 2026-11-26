import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { PageBanner } from '../components/PageBanner';
import { DynamicIcon } from '../components/ServiceIcon';
import { PreFooterCTA } from '../components/PreFooterCTA';
import { Reveal } from '../components/Reveal';
import { industriesData } from '../data/content';

export function IndustriesPage() {
  return (
    <>
      <SEOHead
        title="Industries We Serve"
        description="Clarivo Consulting serves Freelancers, IT Exporters, SMEs, Private Companies, Manufacturing, Retail, Healthcare, Education, Construction, Real Estate, Landlords, Overseas Pakistanis, Import Export, and E-commerce Businesses."
        canonicalPath="/industries"
      />

      <PageBanner
        eyebrow="Sector Expertise"
        title="Industries We Serve"
        subtitle="Tailored taxation, accounting, and compliance frameworks built around the statutory realities of each sector."
        breadcrumbLabel="Industries"
      />

      <section className="bg-[#F8FAFC] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industriesData.map((industry, idx) => (
              <Reveal key={industry.name} delayMs={(idx % 3) * 70}>
                <article className="corporate-card flex h-full flex-col p-7">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-[#F8FAFC] text-[#0F172A]">
                      <DynamicIcon name={industry.icon} className="h-5 w-5" />
                    </div>
                    <h2 className="text-[19px] font-bold text-[#111827]">{industry.name}</h2>
                  </div>

                  <p className="mt-4 flex-1 text-[14.5px] leading-relaxed text-[#475569]">
                    {industry.focus}
                  </p>

                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <Link
                      to="/consultation"
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#059669] hover:text-[#0F172A] transition-colors"
                    >
                      <span>Discuss Sector Advisory</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <PreFooterCTA variant="final" />
    </>
  );
}
