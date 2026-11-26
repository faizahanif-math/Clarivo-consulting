import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  MessageCircle,
  Shield,
  Target,
  Compass,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { HeroIllustration } from '../components/HeroIllustration';
import { DynamicIcon } from '../components/ServiceIcon';
import { StatsCounter } from '../components/StatsCounter';
import { ExpertsSection } from '../components/ExpertsSection';
import { TestimonialSlider } from '../components/TestimonialSlider';
import { FaqAccordion } from '../components/FaqAccordion';
import { PreFooterCTA } from '../components/PreFooterCTA';
import { Reveal } from '../components/Reveal';
import { siteConfig } from '../data/siteConfig';
import { servicesData } from '../data/services';
import {
  aboutContent,
  blogArticles,
  faqsData,
  industriesData,
  trustReasonsData,
  whyChooseUsData,
} from '../data/content';

const trustBadges = [
  'Trusted Professionals',
  'Transparent Fees',
  'Confidential Service',
  'Online & Physical Consultation',
];

export function HomePage() {
  return (
    <>
      <SEOHead
        title="Clarivo Consulting | Your Trusted Tax & Accounting Experts"
        description="Helping individuals, freelancers, startups, SMEs and companies stay compliant with FBR, SECP and financial regulations through professional tax, accounting and business advisory services."
        canonicalPath="/"
      />

      {/* 1. HERO SECTION */}
      <section className="relative flex min-h-[calc(100vh-5rem)] items-center overflow-hidden border-b border-slate-200 bg-[#F8FAFC]">
        {/* Background Office Image + Very Soft Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero-office.jpg"
            alt="Clarivo Consulting modern corporate office"
            className="h-full w-full object-cover object-center opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#F8FAFC]/95 via-[#F8FAFC]/88 to-[#F8FAFC]/75" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Headline, Subheading, Buttons, Trust Badges */}
            <div className="lg:col-span-7 animate-fade-up">
              <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 shadow-sm">
                <span className="h-2 w-2 rounded-full bg-[#14B8A6]" />
                <span className="text-[12.5px] font-semibold tracking-wide text-[#0F172A]">
                  FBR, SECP &amp; Corporate Financial Advisory
                </span>
              </div>

              <h1 className="text-4xl font-bold tracking-tight text-[#111827] sm:text-5xl lg:text-[52px] lg:leading-[1.12]">
                Your Trusted Tax &amp; Accounting Experts
              </h1>

              <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-[#475569] sm:text-[18px]">
                Helping individuals, freelancers, startups, SMEs and companies stay compliant with FBR, SECP and financial regulations through professional tax, accounting and business advisory services.
              </p>

              {/* CTA Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/consultation"
                  className="btn-corporate-primary inline-flex items-center gap-2 rounded-lg px-7 py-3.5 text-[15px] font-semibold"
                >
                  <span>Book Free Consultation</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={siteConfig.phones[0].whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-corporate-secondary inline-flex items-center gap-2 rounded-lg px-6 py-3.5 text-[15px] font-semibold"
                >
                  <MessageCircle className="h-4.5 w-4.5 text-[#059669]" />
                  <span>WhatsApp Now</span>
                </a>
              </div>

              {/* Small Trust Badges */}
              <div className="mt-9 grid grid-cols-1 gap-x-6 gap-y-2.5 border-t border-slate-200/80 pt-7 sm:grid-cols-2 max-w-xl">
                {trustBadges.map((badge) => (
                  <div
                    key={badge}
                    className="flex items-center gap-2 text-[14px] font-medium text-[#0F172A]"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-[#059669]">
                      <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                    </span>
                    <span>{badge}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Clean Financial Illustration */}
            <div className="lg:col-span-5">
              <HeroIllustration />
            </div>
          </div>
        </div>
      </section>

      {/* 2. SERVICES PREVIEW */}
      <section className="bg-white py-20 lg:py-28 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end mb-14">
              <div className="max-w-2xl">
                <div className="mb-3 inline-flex items-center gap-2">
                  <span className="h-[2px] w-6 bg-[#14B8A6]" />
                  <span className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#0F172A]">
                    Practice Areas
                  </span>
                </div>
                <h2 className="text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
                  Comprehensive Tax, Accounting &amp; Advisory Services
                </h2>
                <p className="mt-4 text-[16px] leading-relaxed text-[#475569]">
                  Structured compliance, statutory reporting, and financial consulting tailored for individuals, growing startups, and corporate entities across Pakistan.
                </p>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-[#0F172A] hover:text-[#059669] transition-colors shrink-0"
              >
                <span>Explore Full Service Scope</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {servicesData.map((service, idx) => (
              <Reveal key={service.id} delayMs={(idx % 5) * 60}>
                <article className="corporate-card flex h-full flex-col p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-[#F8FAFC] text-[#0F172A]">
                    <DynamicIcon name={service.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-[17.5px] font-bold text-[#111827]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-[14px] leading-relaxed text-[#475569]">
                    {service.shortDescription}
                  </p>
                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <Link
                      to={`/services#${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#059669] transition-colors hover:text-[#0F172A]"
                    >
                      <span>Read More</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE US */}
      <section className="bg-[#F8FAFC] py-20 lg:py-28 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center mb-14 lg:mb-16">
              <div className="mb-3 inline-flex items-center gap-2">
                <span className="h-[2px] w-6 bg-[#14B8A6]" />
                <span className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#0F172A]">
                  The Clarivo Standard
                </span>
                <span className="h-[2px] w-6 bg-[#14B8A6]" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
                Why Choose Clarivo Consulting
              </h2>
              <p className="mt-4 text-[16px] leading-relaxed text-[#475569]">
                We combine CA-trained regulatory precision with modern digital infrastructure so your financial compliance remains effortless and dependable.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {whyChooseUsData.map((item, idx) => (
              <Reveal key={item.title} delayMs={(idx % 3) * 80}>
                <div className="corporate-card h-full p-7">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#0F172A] text-[#14B8A6]">
                    <DynamicIcon name={item.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-[18px] font-bold text-[#111827]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#475569]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ABOUT US */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <Reveal className="lg:col-span-6">
              <div className="mb-3 inline-flex items-center gap-2">
                <span className="h-[2px] w-6 bg-[#14B8A6]" />
                <span className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#0F172A]">
                  About Us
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
                {/* Mission & Vision */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6">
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

                  <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6">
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

                {/* Company Values */}
                <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7 shadow-[0_4px_20px_-6px_rgba(15,23,42,0.04)]">
                  <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
                    <Shield className="h-5 w-5 text-[#0F172A]" />
                    <h3 className="text-[15px] font-bold uppercase tracking-wider text-[#111827]">
                      Company Values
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

      {/* 5. STATISTICS SECTION */}
      <StatsCounter />

      {/* 6. INDUSTRIES WE SERVE */}
      <section className="bg-[#F8FAFC] py-20 lg:py-28 border-b border-slate-200">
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
                  Sector-specific taxation, accounting, and regulatory compliance across 14 core segments of the domestic and overseas Pakistani economy.
                </p>
              </div>
              <Link
                to="/industries"
                className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-[#0F172A] hover:text-[#059669] transition-colors shrink-0"
              >
                <span>View Industry Advisory</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
            {industriesData.map((industry, idx) => (
              <Reveal key={industry.name} delayMs={(idx % 7) * 40}>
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

      {/* 7. MID-PAGE CTA SECTION */}
      <PreFooterCTA variant="mid" />

      {/* 8. MEET OUR EXPERTS */}
      <ExpertsSection />

      {/* 9. WHY CLIENTS TRUST US */}
      <section className="bg-[#F8FAFC] py-20 lg:py-28 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center mb-14">
              <div className="mb-3 inline-flex items-center gap-2">
                <span className="h-[2px] w-6 bg-[#14B8A6]" />
                <span className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#0F172A]">
                  Client Assurance
                </span>
                <span className="h-[2px] w-6 bg-[#14B8A6]" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
                Why Clients Trust Us
              </h2>
              <p className="mt-4 text-[16px] leading-relaxed text-[#475569]">
                Built on accuracy, ethical governance, and dependable response times that safeguard your financial standing.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {trustReasonsData.map((reason, idx) => (
              <Reveal key={reason.title} delayMs={(idx % 3) * 70}>
                <div className="flex h-full items-start gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-[0_4px_20px_-6px_rgba(15,23,42,0.04)]">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#059669]" strokeWidth={2} />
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

      {/* 10. CLIENT TESTIMONIALS */}
      <section className="bg-white py-20 lg:py-28 border-b border-slate-200">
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

      {/* 11. FAQ PREVIEW */}
      <section className="bg-[#F8FAFC] py-20 lg:py-28 border-b border-slate-200">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-12">
              <div className="mb-3 inline-flex items-center gap-2">
                <span className="h-[2px] w-6 bg-[#14B8A6]" />
                <span className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#0F172A]">
                  Clarity &amp; Guidance
                </span>
                <span className="h-[2px] w-6 bg-[#14B8A6]" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
                Frequently Asked Questions
              </h2>
              <p className="mt-4 text-[16px] text-[#475569]">
                Direct answers on NTN registration, SECP timelines, freelancer taxation, and remote advisory.
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <FaqAccordion items={faqsData} />
          </Reveal>
        </div>
      </section>

      {/* 12. INSIGHTS & BLOG PREVIEW */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end mb-14">
              <div className="max-w-2xl">
                <div className="mb-3 inline-flex items-center gap-2">
                  <span className="h-[2px] w-6 bg-[#14B8A6]" />
                  <span className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#0F172A]">
                    Knowledge &amp; Briefings
                  </span>
                </div>
                <h2 className="text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
                  Tax, FBR &amp; Regulatory Insights
                </h2>
              </div>
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-[#0F172A] hover:text-[#059669] transition-colors shrink-0"
              >
                <span>View All Articles</span>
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
