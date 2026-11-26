import { CalendarCheck2, CheckCircle2, Lock, MessageCircle, Phone } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { PageBanner } from '../components/PageBanner';
import { ConsultationForm } from '../components/ConsultationForm';
import { Reveal } from '../components/Reveal';
import { siteConfig } from '../data/siteConfig';

const consultationHighlights = [
  '1-on-1 review with our tax & compliance advisory desk',
  'Clear assessment of your FBR, SECP, or accounting status',
  'Transparent fee proposal before any engagement begins',
  'Available online (Zoom / Meet / WhatsApp) or in person',
];

export function ConsultationPage() {
  return (
    <>
      <SEOHead
        title="Book Free Consultation"
        description="Schedule a free online or physical tax, accounting, SECP registration, or financial advisory consultation with Clarivo Consulting."
        canonicalPath="/consultation"
      />

      <PageBanner
        eyebrow="Free Initial Assessment"
        title="Book Your Free Consultation"
        subtitle="Select your preferred date, time, and service area to discuss your tax, accounting, or corporate compliance needs in complete confidence."
        breadcrumbLabel="Book Consultation"
      />

      <section className="bg-[#F8FAFC] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Info Sidebar */}
            <Reveal className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-9 shadow-[0_6px_24px_-10px_rgba(15,23,42,0.06)]">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#0F172A] text-[#14B8A6]">
                  <CalendarCheck2 className="h-5 w-5" />
                </div>
                <h2 className="mt-5 text-2xl font-bold text-[#111827]">
                  What to Expect
                </h2>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#475569]">
                  Whether you are registering a new company, filing your annual return, or restructuring your accounting workflow, our consultation provides clear next steps.
                </p>

                <ul className="mt-6 space-y-3.5 border-t border-slate-100 pt-6">
                  {consultationHighlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[14.5px] text-[#334155]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#059669]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
                  <div className="flex items-center gap-2 text-[13.5px] font-bold text-[#0F172A]">
                    <Lock className="h-4 w-4 text-[#059669]" />
                    <span>Need Immediate Assistance?</span>
                  </div>
                  <p className="mt-1.5 text-[13.5px] text-[#64748B]">
                    Reach our advisory desk directly by phone or WhatsApp:
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2.5">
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
