import { CalendarCheck2, CheckCircle2, Lock, MessageCircle, Phone } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { PageBanner } from '../components/PageBanner';
import { ConsultationForm } from '../components/ConsultationForm';
import { Reveal } from '../components/Reveal';
import { siteConfig } from '../data/siteConfig';

const consultationHighlights = [
  '1-on-1 review with our accounting & tax compliance desk',
  'Clear assessment of your cross-border or statutory obligations',
  'Transparent fee proposal before any engagement begins',
  'Available remotely worldwide (Zoom / Meet / WhatsApp) or in person',
];

export function ConsultationPage() {
  return (
    <>
      <SEOHead
        title="Book Free Consultation"
        description="Schedule a free remote or physical consultation for international bookkeeping, Virtual CFO support, tax compliance, or corporate registration with Clarivo Consulting."
        canonicalPath="/consultation"
      />

      <PageBanner
        eyebrow="Free Initial Assessment"
        title="Book Your Consultation"
        subtitle="Select your preferred date, time, and service area to discuss your accounting, tax, or advisory needs in complete confidence."
        breadcrumbLabel="Book Consultation"
      />

      <section className="bg-[#F8FAFC] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Info Sidebar with Visual */}
            <Reveal className="lg:col-span-5 space-y-6">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_6px_24px_-10px_rgba(15,23,42,0.06)]">
                <img
                  src="/images/sections/tax-consultation.jpg"
                  alt="Executive tax and accounting consultation session"
                  loading="lazy"
                  className="h-56 w-full object-cover"
                />
                <div className="p-7 sm:p-8">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F172A] text-[#14B8A6]">
                      <CalendarCheck2 className="h-5 w-5" />
                    </div>
                    <h2 className="text-xl font-bold text-[#111827]">
                      What to Expect
                    </h2>
                  </div>

                  <p className="mt-3 text-[14.5px] leading-relaxed text-[#475569]">
                    Whether establishing a new entity, organizing international books, or optimizing tax compliance, our consultation provides clear next steps.
                  </p>

                  <ul className="mt-5 space-y-3 border-t border-slate-100 pt-5">
                    {consultationHighlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[14px] text-[#334155]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                    <div className="flex items-center gap-2 text-[13px] font-bold text-[#0F172A]">
                      <Lock className="h-4 w-4 text-[#059669]" />
                      <span>Need Immediate Assistance?</span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      <a
                        href={siteConfig.phones[0].whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-corporate-primary inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-[13px] font-semibold"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>WhatsApp</span>
                      </a>
                      <a
                        href={siteConfig.phones[0].href}
                        className="btn-corporate-secondary inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-[13px] font-semibold"
                      >
                        <Phone className="h-4 w-4" />
                        <span>{siteConfig.phones[0].display}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right Booking Form */}
            <Reveal className="lg:col-span-7" delayMs={80}>
              <div className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-10 shadow-[0_6px_24px_-10px_rgba(15,23,42,0.06)]">
                <h2 className="text-2xl font-bold text-[#111827]">
                  Schedule Your Session
                </h2>
                <p className="mt-2 mb-7 text-[15px] text-[#475569]">
                  Fill out the appointment details below and we will confirm your slot promptly.
                </p>
                <ConsultationForm />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
