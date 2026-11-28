import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { PageBanner } from '../components/PageBanner';
import { ContactForm } from '../components/ContactForm';
import { Reveal } from '../components/Reveal';
import { siteConfig } from '../data/siteConfig';

export function ContactPage() {
  return (
    <>
      <SEOHead
        title="Contact Us"
        description="Contact Clarivo Consulting at 0339-4900149 or 0329-8898834 via phone, WhatsApp, or our secure contact form for local and international tax, accounting, and compliance advisory."
        canonicalPath="/contact"
      />

      <PageBanner
        eyebrow="Get In Touch"
        title="Contact Clarivo Consulting"
        subtitle="Connect with our tax, accounting, and international corporate advisory desk for remote or physical appointments."
        breadcrumbLabel="Contact"
      />

      <section className="bg-[#F8FAFC] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Primary Contact Cards */}
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3 mb-14">
            {/* Card 1: Phone Numbers + WhatsApp & Call Now */}
            <Reveal>
              <div className="corporate-card flex h-full flex-col p-7">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#0F172A] text-[#14B8A6]">
                  <Phone className="h-5 w-5" />
                </div>
                <h2 className="mt-5 text-[19px] font-bold text-[#111827]">
                  Phone Numbers
                </h2>
                <p className="mt-1.5 text-[14px] text-[#64748B]">
                  Direct voice and WhatsApp advisory lines.
                </p>

                <div className="mt-5 space-y-3">
                  {siteConfig.phones.map((phone) => (
                    <div
                      key={phone.display}
                      className="flex items-center justify-between rounded-lg border border-slate-200 bg-[#F8FAFC] px-4 py-2.5"
                    >
                      <div>
                        <p className="text-[11.5px] font-medium text-[#64748B]">
                          {phone.label}
                        </p>
                        <a
                          href={phone.href}
                          className="text-[15.5px] font-bold text-[#0F172A] hover:text-[#059669]"
                        >
                          {phone.display}
                        </a>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3 pt-4 border-t border-slate-100 mt-auto">
                  <a
                    href={siteConfig.phones[0].whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-corporate-primary inline-flex items-center justify-center gap-1.5 rounded-lg px-3.5 py-2.5 text-[13.5px] font-semibold"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href={siteConfig.phones[0].href}
                    className="btn-corporate-secondary inline-flex items-center justify-center gap-1.5 rounded-lg px-3.5 py-2.5 text-[13.5px] font-semibold"
                  >
                    <Phone className="h-4 w-4" />
                    <span>Call Now</span>
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Card 2: Corporate Email Card */}
            <Reveal delayMs={70}>
              <div className="corporate-card flex h-full flex-col p-7">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#0F172A] text-[#14B8A6]">
                  <Mail className="h-5 w-5" />
                </div>
                <h2 className="mt-5 text-[19px] font-bold text-[#111827]">
                  Email Correspondence
                </h2>
                <p className="mt-1.5 text-[14px] text-[#64748B]">
                  Send financial documents, notices, or engagement inquiries.
                </p>

                <div className="mt-5 space-y-3 text-[14px]">
                  <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-4 py-2.5">
                    <p className="text-[11.5px] font-medium text-[#64748B]">
                      General Desk (Placeholder)
                    </p>
                    <a
                      href={`mailto:${siteConfig.email.primary}`}
                      className="font-semibold text-[#0F172A] hover:text-[#059669] break-all"
                    >
                      {siteConfig.email.primary}
                    </a>
                  </div>

                  <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-4 py-2.5">
                    <p className="text-[11.5px] font-medium text-[#64748B]">
                      Tax &amp; Audit Advisory Desk
                    </p>
                    <a
                      href={`mailto:${siteConfig.email.advisory}`}
                      className="font-semibold text-[#0F172A] hover:text-[#059669] break-all"
                    >
                      {siteConfig.email.advisory}
                    </a>
                  </div>

                  <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-4 py-2.5">
                    <p className="text-[11.5px] font-medium text-[#64748B]">
                      International Client Desk
                    </p>
                    <a
                      href={`mailto:${siteConfig.email.international}`}
                      className="font-semibold text-[#0F172A] hover:text-[#059669] break-all"
                    >
                      {siteConfig.email.international}
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Card 3: Office Address Card */}
            <Reveal delayMs={140}>
              <div className="corporate-card flex h-full flex-col p-7 md:col-span-2 lg:col-span-1">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#0F172A] text-[#14B8A6]">
                  <MapPin className="h-5 w-5" />
                </div>
                <h2 className="mt-5 text-[19px] font-bold text-[#111827]">
                  Office Address &amp; Hours
                </h2>
                <p className="mt-1.5 text-[14px] text-[#64748B]">
                  Physical appointments and international remote consulting.
                </p>

                <div className="mt-5 space-y-4 text-[14px] text-[#475569]">
                  <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4">
                    <p className="font-semibold text-[#111827]">
                      {siteConfig.officeAddress.line1}
                    </p>
                    <p className="mt-1">{siteConfig.officeAddress.line2}</p>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                    <div>
                      <p className="font-semibold text-[#111827]">
                        {siteConfig.officeAddress.hours}
                      </p>
                      <p className="mt-1 text-[13px] text-[#64748B]">
                        {siteConfig.officeAddress.consultationMode}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Contact Form & Modern Office Reception Visual + Map */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <Reveal className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-10 shadow-[0_6px_24px_-10px_rgba(15,23,42,0.06)]">
                <h2 className="text-2xl font-bold text-[#111827]">Send Us a Message</h2>
                <p className="mt-2 mb-7 text-[15px] text-[#475569]">
                  Complete the inquiry form below and our advisory desk will respond promptly.
                </p>
                <ContactForm />
              </div>
            </Reveal>

            {/* Right Side: Modern Office Reception Image + Google Maps Embed Space */}
            <Reveal className="lg:col-span-5 space-y-7" delayMs={80}>
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_6px_24px_-10px_rgba(15,23,42,0.06)]">
                <img
                  src="/images/sections/office-reception.jpg"
                  alt="Clarivo Consulting modern corporate office reception"
                  loading="lazy"
                  className="h-64 w-full object-cover sm:h-72"
                />
                <div className="border-t border-slate-100 p-6">
                  <p className="text-[12px] font-semibold uppercase tracking-wider text-[#0F766E]">
                    Client Reception &amp; Advisory Desk
                  </p>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#475569]">
                    Confidential document intake, remote onboarding, and scheduled executive consultations.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-[0_6px_24px_-10px_rgba(15,23,42,0.06)]">
                <h2 className="text-lg font-bold text-[#111827]">Office Location Map</h2>
                <p className="mt-1 text-[13.5px] text-[#64748B]">
                  Reserved space for embedding your verified Google Maps office pin.
                </p>

                <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFC]">
                  {siteConfig.officeAddress.googleMapsEmbedUrl ? (
                    <iframe
                      title="Clarivo Consulting Office Location"
                      src={siteConfig.officeAddress.googleMapsEmbedUrl}
                      className="h-60 w-full border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  ) : (
                    <div className="flex h-56 flex-col items-center justify-center p-6 text-center">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0F172A] shadow-xs">
                        <MapPin className="h-5 w-5 text-[#14B8A6]" />
                      </div>
                      <p className="mt-3 text-[14.5px] font-semibold text-[#111827]">
                        Google Maps Embed Ready
                      </p>
                      <p className="mt-1 max-w-xs text-[13px] leading-relaxed text-[#64748B]">
                        Set{' '}
                        <code className="rounded bg-slate-200/70 px-1.5 py-0.5 text-[11.5px] text-[#0F172A]">
                          googleMapsEmbedUrl
                        </code>{' '}
                        in{' '}
                        <code className="rounded bg-slate-200/70 px-1.5 py-0.5 text-[11.5px] text-[#0F172A]">
                          siteConfig.ts
                        </code>{' '}
                        to display your live map.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
