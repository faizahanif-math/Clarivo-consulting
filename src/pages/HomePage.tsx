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
import { WhyChooseClarivoSection } from '../components/WhyChooseClarivoSection';
import { DynamicIcon } from '../components/ServiceIcon';
import { StatsCounter } from '../components/StatsCounter';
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

      {/* 1. HERO SECTION — Full-width corporate photography with subtle dark overlay */}
      <section className="relative flex min-h-[calc(100vh-5rem)] items-center overflow-hidden bg-[#0F172A]">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero-office.jpg"
            alt="Clarivo Consulting modern corporate glass office"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/92 via-[#0F172A]/82 to-[#0F172A]/68" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
            {/* Left Column */}
            <div className="lg:col-span-7 animate-fade-up">
              <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 backdrop-blur-xs">
                <span className="h-2 w-2 rounded-full bg-[#14B8A6]" />
                <span className="text-[12.5px] font-semibold tracking-wide text-white">
                  International Tax, Audit &amp; Business Consulting
                </span>
              </div>

              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[54px] lg:leading-[1.1]">
                Trusted Tax &amp; Accounting Partner
              </h1>

              <p className="mt-4 font-['Manrope'] text-xl font-semibold text-[#5EEAD4] sm:text-2xl">
                Serving Businesses Locally &amp; Internationally
              </p>

              <p className="mt-5 max-w-2xl text-[16.5px] leading-relaxed text-slate-200 sm:text-[17.5px]">
                Delivering institutional-grade tax compliance, international bookkeeping, IFRS financial reporting, Virtual CFO support, and strategic business advisory across Pakistan, the GCC, the UK, and the USA.
              </p>

              {/* 3 Professional CTA Buttons */}
              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/consultation"
                  className="btn-corporate-primary inline-flex items-center gap-2 rounded-lg px-7 py-3.5 text-[15px] font-semibold shadow-lg"
                >
                  <span>Book Consultation</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={siteConfig.phones[0].whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-6 py-3.5 text-[15px] font-semibold text-white backdrop-blur-xs transition-all duration-300 hover:bg-white hover:text-[#0F172A]"
                >
                  <MessageCircle className="h-4.5 w-4.5 text-[#5EEAD4]" />
                  <span>WhatsApp Us</span>
                </a>
                <a
                  href={siteConfig.phones[0].href}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-transparent px-5 py-3.5 text-[15px] font-semibold text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-[#0F172A]"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call Now</span>
                </a>
              </div>

              {/* Clean Trust Indicators */}
              <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-3 border-t border-white/15 pt-7 sm:grid-cols-2 max-w-xl">
                {trustIndicators.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 text-[14px] font-medium text-slate-100"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#14B8A6]/20 text-[#5EEAD4]">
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
                  Structured financial reporting, remote bookkeeping, Virtual CFO leadership, and regulatory compliance for growing organizations.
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

      {/* 4. WHY CHOOSE CLARIVO CONSULTING (with large visual beside content) */}
      <WhyChooseClarivoSection background="white" />

      {/* 5. ABOUT US (with consulting meeting image) */}
      <section className="bg-[#F8FAFC] py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left: Visual Consulting Meeting Photo + Who We Are */}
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
              <div className="mt-5 space-y-3.5 text-[15.5px] leading-relaxed text-[#475569]">
                {aboutContent.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-white p-5">
                  <div className="flex items-center gap-2 text-[#0F172A]">
                    <Target className="h-4.5 w-4.5 text-[#059669]" />
                    <h3 className="text-[13px] font-bold uppercase tracking-wider">
                      Our Mission
                    </h3>
                  </div>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#475569]">
                    {aboutContent.mission}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5">
                  <div className="flex items-center gap-2 text-[#0F172A]">
                    <Compass className="h-4.5 w-4.5 text-[#14B8A6]" />
                    <h3 className="text-[13px] font-bold uppercase tracking-wider">
                      Our Vision
                    </h3>
                  </div>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#475569]">
                    {aboutContent.vision}
                  </p>
                </div>
              </div>

              <div className="mt-7">
                <Link
                  to="/about"
                  className="btn-corporate-secondary inline-flex items-center gap-2 rounded-lg px-5 py-3 text-[14px] font-semibold"
                >
                  <span>Read Firm Profile</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>

            {/* Right: Modern Consulting Meeting Image + Values Card */}
            <Reveal className="lg:col-span-6" delayMs={100}>
              <div className="space-y-6">
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_14px_40px_-14px_rgba(15,23,42,0.12)]">
                  <img
                    src="/images/sections/tax-consultation.jpg"
                    alt="Modern executive tax and financial consulting meeting"
                    loading="lazy"
                    className="h-72 w-full object-cover sm:h-80"
                  />
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-[0_4px_20px_-6px_rgba(15,23,42,0.04)]">
                  <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3.5">
                    <Shield className="h-4.5 w-4.5 text-[#0F172A]" />
                    <h3 className="text-[14px] font-bold uppercase tracking-wider text-[#111827]">
                      Institutional Values
                    </h3>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {aboutContent.values.map((val) => (
                      <span
                        key={val.name}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 text-[13px] font-semibold text-[#0F172A]"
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

      {/* 7. INDUSTRIES WE SERVE — Image Cards */}
      <section className="bg-[#F8FAFC] py-24 lg:py-32 border-b border-slate-200">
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
                  Specialized accounting, tax compliance, and financial advisory across 14 core domestic and international sectors.
                </p>
              </div>
              <Link
                to="/industries"
                className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-[#0F172A] hover:text-[#059669] transition-colors shrink-0"
              >
                <span>Explore All Sectors</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
            {industriesData.map((industry, idx) => (
              <Reveal key={industry.name} delayMs={(idx % 7) * 35}>
                <Link
                  to="/industries"
                  className="corporate-card group flex h-full flex-col overflow-hidden bg-white"
                >
                  <div className="relative h-28 w-full overflow-hidden bg-slate-100">
                    <img
                      src={industry.image}
                      alt={industry.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/60 via-transparent to-transparent" />
                    <div className="absolute bottom-2 left-2.5 flex h-7 w-7 items-center justify-center rounded-md bg-white/95 text-[#0F172A] shadow-xs">
                      <DynamicIcon name={industry.icon} className="h-3.5 w-3.5" />
                    </div>
                  </div>
                  <div className="flex flex-1 items-center p-3.5">
                    <h3 className="text-[13px] font-bold text-[#111827] leading-snug">
                      {industry.name}
                    </h3>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. MID-PAGE CTA */}
      <PreFooterCTA variant="mid" />

      {/* 9. CLIENT TESTIMONIALS — Paired with Executive Partnership Image */}
      <section className="bg-white py-24 lg:py-32 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center mb-14">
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

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_12px_36px_-14px_rgba(15,23,42,0.1)]">
                <img
                  src="/images/sections/business-handshake.jpg"
                  alt="Long-term corporate advisory partnership at Clarivo Consulting"
                  loading="lazy"
                  className="h-72 w-full object-cover sm:h-80"
                />
                <div className="border-t border-slate-100 p-5">
                  <p className="text-[12px] font-semibold uppercase tracking-wider text-[#0F766E]">
                    Long-Term Advisory
                  </p>
                  <p className="mt-1 text-[14.5px] text-[#475569]">
                    Trusted by executives and founders across 8 countries for reliable compliance and reporting.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-7" delayMs={80}>
              <TestimonialSlider />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 10. FAQ — Paired with Financial Planning Workspace Visual */}
      <section className="bg-[#F8FAFC] py-24 lg:py-32 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
              <div className="mb-3 inline-flex items-center gap-2">
                <span className="h-[2px] w-6 bg-[#14B8A6]" />
                <span className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#0F172A]">
                  Advisory Clarity
                </span>
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
                Frequently Asked Questions
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-[#475569]">
                Clear answers on international remote accounting, Virtual CFO engagements, company registration, and compliance.
              </p>

              <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_12px_36px_-14px_rgba(15,23,42,0.1)]">
                <img
                  src="/images/sections/financial-planning.jpg"
                  alt="Financial planning and tax documentation review"
                  loading="lazy"
                  className="h-64 w-full object-cover"
                />
              </div>
            </Reveal>

            <Reveal className="lg:col-span-7" delayMs={80}>
              <FaqAccordion items={faqsData} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 11. INSIGHTS & PUBLICATIONS — Featured Cover Image on Every Article */}
      <section className="bg-white py-24 lg:py-32">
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
                <article className="corporate-card flex h-full flex-col overflow-hidden bg-white">
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-slate-100 bg-slate-100">
                    <img
                      src={article.coverImage}
                      alt={article.coverAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <div className="flex items-center justify-between gap-3 text-[12.5px]">
                      <span className="rounded-md bg-[#F8FAFC] border border-slate-200 px-2.5 py-1 font-semibold text-[#0F766E]">
                        {article.category}
                      </span>
                      <span className="text-[#64748B]">{article.readTime}</span>
                    </div>
                    <h3 className="mt-4 text-[18px] font-bold leading-snug text-[#111827]">
                      {article.title}
                    </h3>
                    <p className="mt-3 flex-1 text-[14px] leading-relaxed text-[#475569]">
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
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 12. STRONG PRE-FOOTER CTA */}
      <PreFooterCTA variant="final" />
    </>
  );
}
