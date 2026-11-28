import { Compass, Shield, Target } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { PageBanner } from '../components/PageBanner';
import { StatsCounter } from '../components/StatsCounter';
import { PreFooterCTA } from '../components/PreFooterCTA';
import { Reveal } from '../components/Reveal';
import { aboutContent } from '../data/content';

export function AboutPage() {
  return (
    <>
      <SEOHead
        title="About Us"
        description="Learn about Clarivo Consulting — our mission, vision, core values, and commitment to simplifying taxation, accounting, and SECP compliance across Pakistan."
        canonicalPath="/about"
      />

      <PageBanner
        eyebrow="Firm Profile"
        title="Who We Are"
        subtitle="A modern tax, accounting, and business advisory practice dedicated to clarity, regulatory accuracy, and enduring client trust."
        breadcrumbLabel="About Us"
      />

      <section className="bg-[#F8FAFC] py-20 lg:py-24 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-6">
              <div className="space-y-5 text-[16.5px] leading-relaxed text-[#475569]">
                {aboutContent.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </Reveal>

            <Reveal className="lg:col-span-6" delayMs={80}>
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_12px_36px_-14px_rgba(15,23,42,0.1)]">
                <img
                  src="/images/sections/tax-consultation.jpg"
                  alt="Clarivo Consulting corporate tax and financial advisory meeting"
                  loading="lazy"
                  className="h-72 w-full object-cover sm:h-80"
                />
                <div className="p-6 border-t border-slate-100">
                  <p className="text-[13px] font-semibold uppercase tracking-wider text-[#0F766E]">
                    Institutional Discipline
                  </p>
                  <p className="mt-1.5 text-[15px] text-[#475569]">
                    Serving individuals, freelancers, startups, SMEs, private companies, and overseas Pakistanis with reliable financial governance.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-white py-20 lg:py-24 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <Reveal>
              <div className="corporate-card h-full p-8 sm:p-10">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0F172A] text-[#14B8A6]">
                  <Target className="h-6 w-6" />
                </div>
                <h2 className="mt-6 text-2xl font-bold text-[#111827]">Our Mission</h2>
                <p className="mt-4 text-[16px] leading-relaxed text-[#475569]">
                  {aboutContent.mission}
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={80}>
              <div className="corporate-card h-full p-8 sm:p-10">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0F172A] text-[#14B8A6]">
                  <Compass className="h-6 w-6" />
                </div>
                <h2 className="mt-6 text-2xl font-bold text-[#111827]">Our Vision</h2>
                <p className="mt-4 text-[16px] leading-relaxed text-[#475569]">
                  {aboutContent.vision}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Company Values */}
      <section className="bg-[#F8FAFC] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center mb-14">
              <div className="mb-3 inline-flex items-center gap-2">
                <span className="h-[2px] w-6 bg-[#14B8A6]" />
                <span className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#0F172A]">
                  Core Principles
                </span>
                <span className="h-[2px] w-6 bg-[#14B8A6]" />
              </div>
              <h2 className="text-3xl font-bold text-[#111827] sm:text-4xl">
                Company Values
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {aboutContent.values.map((val, idx) => (
              <Reveal key={val.name} delayMs={(idx % 4) * 60}>
                <div className="corporate-card h-full p-6">
                  <div className="flex items-center gap-2.5">
                    <Shield className="h-4.5 w-4.5 text-[#059669]" />
                    <h3 className="text-[17px] font-bold text-[#111827]">{val.name}</h3>
                  </div>
                  <p className="mt-3 text-[14px] leading-relaxed text-[#475569]">
                    {val.description}
                  </p>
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
