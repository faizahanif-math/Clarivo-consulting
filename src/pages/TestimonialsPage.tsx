import { Star } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { PageBanner } from '../components/PageBanner';
import { TestimonialSlider } from '../components/TestimonialSlider';
import { StatsCounter } from '../components/StatsCounter';
import { PreFooterCTA } from '../components/PreFooterCTA';
import { Reveal } from '../components/Reveal';
import { testimonialsData } from '../data/content';

export function TestimonialsPage() {
  return (
    <>
      <SEOHead
        title="Client Testimonials"
        description="Read verified client feedback on Clarivo Consulting's tax filing, accounting, SECP compliance, and financial advisory services."
        canonicalPath="/testimonials"
      />

      <PageBanner
        eyebrow="Client Feedback"
        title="Client Testimonials"
        subtitle="Trusted by business owners, IT exporters, freelancers, and private limited companies for accurate compliance and responsive advisory."
        breadcrumbLabel="Testimonials"
      />

      <section className="bg-[#F8FAFC] py-16 lg:py-24 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_12px_36px_-14px_rgba(15,23,42,0.1)]">
                <img
                  src="/images/sections/business-handshake.jpg"
                  alt="Long-term client advisory partnership"
                  loading="lazy"
                  className="h-72 w-full object-cover"
                />
                <div className="border-t border-slate-100 p-5">
                  <p className="text-[12px] font-semibold uppercase tracking-wider text-[#0F766E]">
                    Client Trust
                  </p>
                  <p className="mt-1 text-[14px] text-[#475569]">
                    Consistent accuracy and confidential reporting across 8 jurisdictions.
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal className="lg:col-span-7" delayMs={80}>
              <TestimonialSlider />
            </Reveal>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {testimonialsData.map((t, idx) => (
              <Reveal key={t.id} delayMs={idx * 70}>
                <article className="corporate-card flex h-full flex-col p-7">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-[#059669] text-[#059669]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <blockquote className="mt-4 flex-1 text-[15.5px] leading-relaxed text-[#111827]">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <p className="text-[14.5px] font-bold text-[#0F172A]">{t.author}</p>
                    <p className="text-[12.5px] text-[#64748B]">
                      {t.role} &bull; {t.sector}
                    </p>
                  </div>
                </article>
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
