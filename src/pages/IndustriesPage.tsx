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
        description="Clarivo Consulting serves Corporate Enterprises, IT Exporters, E-Commerce, SMEs, Manufacturing, Real Estate, Healthcare, Education, Import & Export, and Overseas Residents across multiple jurisdictions."
        canonicalPath="/industries"
      />

      <PageBanner
        eyebrow="Sector Expertise"
        title="Industries We Serve"
        subtitle="Tailored taxation, accounting, and compliance frameworks built around the financial and regulatory realities of each sector."
        breadcrumbLabel="Industries"
      />

      <section className="bg-[#F8FAFC] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {industriesData.map((industry, idx) => (
              <Reveal key={industry.name} delayMs={(idx % 3) * 60}>
                <article className="corporate-card group flex h-full flex-col overflow-hidden bg-white">
                  <div className="relative h-48 w-full overflow-hidden border-b border-slate-100 bg-slate-100">
                    <img
                      src={industry.image}
                      alt={industry.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/65 via-transparent to-transparent" />
                    <div className="absolute bottom-3.5 left-4 flex h-10 w-10 items-center justify-center rounded-lg bg-white/95 text-[#0F172A] shadow-sm">
                      <DynamicIcon name={industry.icon} className="h-5 w-5" />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-7">
                    <h2 className="text-[19px] font-bold text-[#111827]">{industry.name}</h2>
                    <p className="mt-3 flex-1 text-[14.5px] leading-relaxed text-[#475569]">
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
