import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock, Users } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { PageBanner } from '../components/PageBanner';
import { DynamicIcon } from '../components/ServiceIcon';
import { PreFooterCTA } from '../components/PreFooterCTA';
import { Reveal } from '../components/Reveal';
import {
  internationalServices,
  servicesData,
  type ServiceItem,
  statutoryServices,
} from '../data/services';

function ServiceDetailCard({ service }: { service: ServiceItem }) {
  return (
    <Reveal>
      <article
        id={service.slug}
        className="scroll-mt-28 rounded-2xl border border-slate-200 bg-white p-7 sm:p-10 shadow-[0_6px_24px_-10px_rgba(15,23,42,0.06)]"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0F172A] text-[#14B8A6]">
                <DynamicIcon name={service.icon} className="h-6 w-6" />
              </div>
              <div>
                <span className="text-[11.5px] font-semibold uppercase tracking-wider text-[#0F766E]">
                  {service.category === 'international'
                    ? 'International & Cross-Border Practice'
                    : 'Local & Statutory Practice'}
                </span>
                <h3 className="text-2xl font-bold text-[#111827]">{service.title}</h3>
              </div>
            </div>

            <p className="mt-5 text-[16px] leading-relaxed text-[#475569]">
              {service.fullDescription}
            </p>

            <div className="mt-6 flex flex-wrap gap-5 border-t border-slate-100 pt-5 text-[13.5px] text-[#475569]">
              <div className="inline-flex items-center gap-2">
                <Users className="h-4 w-4 text-[#059669]" />
                <span>
                  <strong className="text-[#111827]">Ideal For:</strong> {service.idealFor}
                </span>
              </div>
              <div className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#14B8A6]" />
                <span>
                  <strong className="text-[#111827]">Typical Timeline:</strong> {service.turnaround}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-6">
            <h4 className="text-[13px] font-bold uppercase tracking-wider text-[#0F172A]">
              Key Deliverables
            </h4>
            <ul className="mt-4 space-y-3">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[14px] text-[#334155]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 pt-5 border-t border-slate-200">
              <Link
                to="/consultation"
                className="btn-corporate-primary inline-flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-[14px] font-semibold"
              >
                <span>Consult on {service.title}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function ServicesPage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        window.setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
      }
    }
  }, [hash]);

  return (
    <>
      <SEOHead
        title="International & Statutory Services"
        description="Explore Clarivo Consulting services: International Bookkeeping, Remote Accounting, Virtual CFO Support, Financial Reporting, Business Registration Support, Tax Compliance, Payroll Processing, Accounting Outsourcing, Business Advisory, and Compliance Consulting."
        canonicalPath="/services"
      />

      <PageBanner
        eyebrow="Practice Areas"
        title="International & Statutory Advisory Services"
        subtitle="Comprehensive remote accounting, Virtual CFO support, IFRS financial reporting, cross-border tax compliance, and regulatory consulting for local and global enterprises."
        breadcrumbLabel="Services"
      />

      {/* Quick Anchor Bar */}
      <div className="border-b border-slate-200 bg-[#F8FAFC] py-4">
        <div className="mx-auto flex max-w-7xl flex-wrap gap-2 px-4 sm:px-6 lg:px-8">
          {servicesData.map((s) => (
            <a
              key={s.id}
              href={`#${s.slug}`}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[12.5px] font-medium text-[#0F172A] transition-colors hover:border-[#0F172A] hover:bg-[#0F172A] hover:text-white"
            >
              {s.title}
            </a>
          ))}
        </div>
      </div>

      {/* Section 1: International & Outsourced Practice */}
      <section className="bg-[#F8FAFC] py-16 lg:py-24 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-2 inline-flex items-center gap-2">
                <span className="h-[2px] w-6 bg-[#14B8A6]" />
                <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0F172A]">
                  Global Delivery
                </span>
              </div>
              <h2 className="text-2xl font-bold text-[#111827] sm:text-3xl">
                International Accounting, CFO &amp; Advisory Services
              </h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[#475569]">
                Dedicated remote accounting teams, IFRS reporting, and compliance advisory built for cross-border growth across the GCC, UK, USA, and Pakistan.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <img
                  src="/images/sections/accounting-desk.jpg"
                  alt="International accounting and financial reporting desk"
                  loading="lazy"
                  className="h-48 w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="space-y-8">
            {internationalServices.map((service) => (
              <ServiceDetailCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Domestic & Statutory Practice */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <div className="mb-2 inline-flex items-center gap-2">
              <span className="h-[2px] w-6 bg-[#14B8A6]" />
              <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0F172A]">
                Domestic Regulatory Desk
              </span>
            </div>
            <h2 className="text-2xl font-bold text-[#111827] sm:text-3xl">
              Pakistan FBR, SECP &amp; Audit Support Practice
            </h2>
          </div>

          <div className="space-y-8">
            {statutoryServices.map((service) => (
              <ServiceDetailCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      <PreFooterCTA variant="final" />
    </>
  );
}
