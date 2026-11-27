import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Compass,
  MessageCircle,
  Phone,
  Shield,
  Target,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { HeroIllustration } from '../components/HeroIllustration';
import { GlobalClientsSection } from '../components/GlobalClientsSection';
import { DynamicIcon } from '../components/ServiceIcon';
import { StatsCounter } from '../components/StatsCounter';
import { ExpertsSection } from '../components/ExpertsSection';
import { TestimonialSlider } from '../components/TestimonialSlider';
import { FaqAccordion } from '../components/FaqAccordion';
import { PreFooterCTA } from '../components/PreFooterCTA';
import { Reveal } from '../components/Reveal';
import { siteConfig } from '../data/siteConfig';
import { internationalServices, statutoryServices } from '../data/services';
import {
  aboutContent,
  blogArticles,
  faqsData,
  industriesData,
  whyChooseUsData,
} from '../data/content';

const trustIndicators = [
  'Qualified Accounting Professionals',
  'International & Local Advisory',
  'Confidential Client Governance',
  'Technology-Driven Reporting',
];

export function HomePage() {
  const [serviceTab, setServiceTab] = useState<'international' | 'statutory'>('international');
  const activeServices =
    serviceTab === 'international' ? internationalServices : statutoryServices;

  return (
    <>
      <SEOHead
        title="Clarivo Consulting | Trusted Tax & Accounting Partner"
        description="Clarivo Consulting — Serving Businesses Locally & Internationally with remote tax compliance, international bookkeeping, Virtual CFO support, IFRS financial reporting, and business advisory."
        canonicalPath="/"
      />

      {/* 1. HERO SECTION */}
      <section className="relative flex min-h-[calc(100vh-5rem)] items-center overflow-hidden border-b border-slate-200 bg-[#F8FAFC]">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero-office.jpg"
            alt="Clarivo Consulting international corporate advisory workspace"
            className="h-full w-full object-cover object-center opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#F8FAFC]/96 via-[#F8FAFC]/90 to-[#F8FAFC]/78" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
            {/* Left Column */}
            <div className="lg:col-span-7 animate-fade-up">
              <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-white px-4 py-1.5 shadow-xs">
                <span className="h-2 w-2 rounded-full bg-[#14B8A6]" />
                <span className="text-[12.5px] font-semibold tracking-wide text-[#0F172A]">
                  International Tax, Audit &amp; Business Consulting
                </span>
              </div>

              <h1 className="text-4xl font-bold tracking-tight text-[#111827] sm:text-5xl lg:text-[54px] lg:leading-[1.1]">
                Trusted Tax &amp; Accounting Partner
              </h1>

              <p className="mt-4 font-['Manrope'] text-xl font-semibold text-[#0F766E] sm:text-2xl">
                Serving Businesses Locally &amp; Internationally
              </p>

              <p className="mt-5 max-w-2xl text-[16.5px] leading-relaxed text-[#475569] sm:text-[17.5px]">
                Delivering institutional-grade tax compliance, international bookkeeping, IFRS financial reporting, Virtual CFO support, and strategic business advisory across Pakistan, the GCC, the United Kingdom, and the United States.
              </p>

              {/* 3 Professional CTA Buttons */}
              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/consultation"
                  className="btn-corporate-primary inline-flex items-center gap-2 rounded-lg px-7 py-3.5 text-[15px] font-semibold"
                >
                  <span>Book Consultation</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={siteConfig.phones[0].whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-corporate-secondary inline-flex items-center gap-2 rounded-lg px-6 py-3.5 text-[15px] font-semibold"
                >
                  <MessageCircle className="h-4.5 w-4.5 text-[#059669]" />
                  <span>WhatsApp Us</span>
                </a>
                <a
                  href={siteConfig.phones[0].href}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white/80 px-5 py-3.5 text-[15px] font-semibold text-[#0F172A] transition-all duration-300 hover:border-[#0F172A] hover:bg-[#0F172A] hover:text-white"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call Now</span>
                </a>
              </div>

              {/* Clean Trust Indicators */}
              <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-3 border-t border-slate-200/80 pt-7 sm:grid-cols-2 max-w-xl">
                {trustIndicators.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 text-[14px] font-medium text-[#0F172A]"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-[#059669]">
                      <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-5">
              <HeroIllustration />
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERNATIONAL & STATUTORY SERVICES */}
      <section className="bg-white py-24 lg:py-32 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end mb-12">
              <div className="max-w-2xl">
                <div className="mb-3 inline-flex items-center gap-2">
                  <span className="h-[2px] w-6 bg-[#14B8A6]" />
                  <span className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#0F172A]">
                    Global &amp; Domestic Practice Areas
                  </span>
                </div>
                <h2 className="text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
                  Comprehensive Accounting, Tax &amp; Advisory Services
                </h2>
                <p className="mt-4 text-[16px] leading-relaxed text-[#475569]">
                  Structured financial reporting, remote bookkeeping, Virtual CFO leadership, and regulatory compliance for growing domestic and cross-border organizations.
                </p>
              </div>

              {/* Practice Toggle */}
              <div className="inline-flex rounded-xl border border-slate-200 bg-[#F8FAFC] p-1 shrink-0">
                <button
                  type="button"
                  onClick={() => setServiceTab('international')}
                  className={`rounded-lg px-4 py-2.5 text-[13.5px] font-semibold transition-all duration-300 ${
                    serviceTab === 'international'
                      ? 'bg-[#0F172A] text-white shadow-xs'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  International Services (10)
                </button>
                <button
                  type="button"
                  onClick={() => setServiceTab('statutory')}
                  className={`rounded-lg px-4 py-2.5 text-[13.5px] font-semibold transition-all duration-300 ${
                    serviceTab === 'statutory'
                      ? 'bg-[#0F172A] text-white shadow-xs'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  Local Statutory Desk
                </button>
              </div>
            </div>
          </Reveal>

          <div
            className={`grid grid-cols-1 gap-6 sm:grid-cols-2 ${
              serviceTab === 'international'
                ? 'lg:grid-cols-3 xl:grid-cols-5'
                : 'lg:grid-cols-4'
            }`}
          >
            {activeServices.map((service, idx) => (
              <Reveal key={service.id} delayMs={(idx % 5) * 50}>
                <article className="corporate-card flex h-full flex-col p-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-[#F8FAFC] text-[#0F172A]">
                    <DynamicIcon name={service.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-[17px] font-bold text-[#111827] leading-snug">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-[13.5px] leading-relaxed text-[#475569]">
                    {service.shortDescription}
                  </p>
                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <Link
                      to={`/services#${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#059669] transition-colors hover:text-[#0F172A]"
                    >
                      <span>Explore Scope</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-[#0F172A] hover:text-[#059669] transition-colors"
            >
              <span>View All Practice Deliverables</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. GLOBAL CLIENTS SECTION */}
      <GlobalClientsSection />

      {/* 4. TRUST SECTION: WHY BUSINESSES CHOOSE CLARIVO CONSULTING */}
      <section className="bg-white py-24 lg:py-32 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center mb-16">
              <div className="mb-3 inline-flex items-center gap-2">
                <span className="h-[2px] w-6 bg-[#14B8A6]" />
                <span className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#0F172A]">
                  Institutional Trust
                </span>
                <span className="h-[2px] w-6 bg-[#14B8A6]" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
                Why Businesses Choose Clarivo Consulting
              </h2>
              <p className="mt-4 text-[16px] leading-relaxed text-[#475569]">
                Built for corporations, growth-stage firms, and international founders who demand accuracy, discretion, and dependable cross-border execution.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {whyChooseUsData.map((item, idx) => (
              <Reveal key={item.title} delayMs={(idx % 3) * 70}>
                <div className="corporate-card h-full p-8">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#0F172A] text-[#14B8A6]">
                    <DynamicIcon name={item.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-[18.5px] font-bold text-[#111827]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-[#475569]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. ABOUT US */}
      <section className="bg-[#F8FAFC] py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <Reveal className="lg:col-span-6">
              <div className="mb-3 inline-flex items-center gap-2">
                <span className="h-[2px] w-6 bg-[#14B8A6]" />
                <span className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#0F172A]">
                  About The Firm
                </span>
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
                {aboutContent.heading}
              </h2>
              <div className="mt-6 space-y-4 text-[16px] leading-relaxed text-[#475569]">
                {aboutContent.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <div className="mt-8">
                <Link
                  to="/about"
                  className="btn-corporate-secondary inline-flex items-center gap-2 rounded-lg px-5 py-3 text-[14px] font-semibold"
                >
                  <span>Read Firm Profile</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-6" delayMs={100}>
              <div className="space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-slate-200 bg-white p-6">
                    <div className="flex items-center gap-2.5 text-[#0F172A]">
                      <Target className="h-5 w-5 text-[#059669]" />
                      <h3 className="text-[14px] font-bold uppercase tracking-wider">
                        Our Mission
                      </h3>
                    </div>
                    <p className="mt-3 text-[14.5px] leading-relaxed text-[#475569]">
                      {aboutContent.mission}
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-white p-6">
                    <div className="flex items-center gap-2.5 text-[#0F172A]">
                      <Compass className="h-5 w-5 text-[#14B8A6]" />
                      <h3 className="text-[14px] font-bold uppercase tracking-wider">
                        Our Vision
                      </h3>
                    </div>
                    <p className="mt-3 text-[14.5px] leading-relaxed text-[#475569]">
                      {aboutContent.vision}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7 shadow-[0_4px_20px_-6px_rgba(15,23,42,0.04)]">
                  <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
                    <Shield className="h-5 w-5 text-[#0F172A]" />
                    <h3 className="text-[15px] font-bold uppercase tracking-wider text-[#111827]">
                      Institutional Values
                    </h3>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {aboutContent.values.map((val) => (
                      <span
                        key={val.name}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F8FAFC] px-3.5 py-2 text-[13.5px] font-semibold text-[#0F172A]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#14B8A6]" />
                        {val.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. STATISTICS SECTION */}
      <StatsCounter />

      {/* 7. INDUSTRIES WE SERVE */}
      <section className="bg-[#F8FAFC] py-24 lg:py-28 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end mb-14">
              <div className="max-w-2xl">
                <div className="mb-3 inline-flex items-center gap-2">
                  <span className="h-[2px] w-6 bg-[#14B8A6]" />
                  <span className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#0F172A]">
                    Sector Coverage
                  </span>
                </div>
                <h2 className="text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
                  Industries We Serve
                </h2>
                <p className="mt-4 text-[16px] leading-relaxed text-[#475569]">
                  Specialized accounting, tax compliance, and financial advisory across 14 core domestic and international industries.
                </p>
              </div>
              <Link
                to="/industries"
                className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-[#0F172A] hover:text-[#059669] transition-colors shrink-0"
              >
                <span>Explore Sector Coverage</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
            {industriesData.map((industry, idx) => (
              <Reveal key={industry.name} delayMs={(idx % 7) * 35}>
                <Link
                  to="/industries"
                  className="corporate-card flex h-full flex-col items-center justify-center p-5 text-center"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-[#F8FAFC] text-[#0F172A]">
                    <DynamicIcon name={industry.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-3.5 text-[13.5px] font-semibold text-[#111827] leading-snug">
                    {industry.name}
                  </h3>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. MID-PAGE CTA */}
      <PreFooterCTA variant="mid" />

      {/* 9. QUALIFIED ACCOUNTANTS & CONSULTANTS */}
      <ExpertsSection />

      {/* 10. CLIENT TESTIMONIALS */}
      <section className="bg-white py-24 lg:py-28 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center mb-12">
              <div className="mb-3 inline-flex items-center gap-2">
                <span className="h-[2px] w-6 bg-[#14B8A6]" />
                <span className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#0F172A]">
                  Client Perspectives
                </span>
                <span className="h-[2px] w-6 bg-[#14B8A6]" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
                Client Testimonials
              </h2>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <TestimonialSlider />
          </Reveal>
        </div>
      </section>

      {/* 11. FAQ */}
      <section className="bg-[#F8FAFC] py-24 lg:py-28 border-b border-slate-200">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-12">
              <div className="mb-3 inline-flex items-center gap-2">
                <span className="h-[2px] w-6 bg-[#14B8A6]" />
                <span className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#0F172A]">
                  Advisory Clarity
                </span>
                <span className="h-[2px] w-6 bg-[#14B8A6]" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
                Frequently Asked Questions
              </h2>
              <p className="mt-4 text-[16px] text-[#475569]">
                Key answers on international remote accounting, Virtual CFO engagements, entity registration, and tax compliance.
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <FaqAccordion items={faqsData} />
          </Reveal>
        </div>
      </section>

      {/* 12. INSIGHTS & PUBLICATIONS */}
      <section className="bg-white py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end mb-14">
              <div className="max-w-2xl">
                <div className="mb-3 inline-flex items-center gap-2">
                  <span className="h-[2px] w-6 bg-[#14B8A6]" />
                  <span className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#0F172A]">
                    Briefings &amp; Insights
                  </span>
                </div>
                <h2 className="text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
                  Global Tax, Accounting &amp; Compliance Insights
                </h2>
              </div>
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-[#0F172A] hover:text-[#059669] transition-colors shrink-0"
              >
                <span>View All Briefings</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {blogArticles.slice(0, 3).map((article, idx) => (
              <Reveal key={article.id} delayMs={idx * 80}>
                <article className="corporate-card flex h-full flex-col p-7">
                  <div className="flex items-center justify-between gap-3 text-[12.5px]">
                    <span className="rounded-md bg-[#F8FAFC] border border-slate-200 px-2.5 py-1 font-semibold text-[#0F766E]">
                      {article.category}
                    </span>
                    <span className="text-[#64748B]">{article.readTime}</span>
                  </div>
                  <h3 className="mt-4 text-[18px] font-bold leading-snug text-[#111827]">
                    {article.title}
                  </h3>
                  <p className="mt-3 flex-1 text-[14.5px] leading-relaxed text-[#475569]">
                    {article.excerpt}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-[13px]">
                    <span className="text-[#64748B]">{article.date}</span>
                    <Link
                      to={`/blog?article=${article.id}`}
                      className="inline-flex items-center gap-1 font-semibold text-[#0F172A] hover:text-[#059669] transition-colors"
                    >
                      <span>Read Brief</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 13. STRONG PRE-FOOTER CTA */}
      <PreFooterCTA variant="final" />
    </>
  );
}
