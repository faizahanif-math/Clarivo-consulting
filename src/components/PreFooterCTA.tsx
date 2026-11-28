import { Link } from 'react-router-dom';
import { ArrowRight, PhoneCall } from 'lucide-react';

interface PreFooterCTAProps {
  variant?: 'final' | 'mid';
}

export function PreFooterCTA({ variant = 'final' }: PreFooterCTAProps) {
  const isMid = variant === 'mid';

  return (
    <section
      className={`${
        isMid ? 'bg-[#F8FAFC] py-20' : 'bg-[#0F172A] py-20 lg:py-24 border-b border-slate-800'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`relative overflow-hidden rounded-2xl p-8 sm:p-12 lg:p-16 ${
            isMid
              ? 'border border-slate-200 bg-white shadow-[0_12px_36px_-14px_rgba(15,23,42,0.08)]'
              : 'border border-slate-800 bg-[#111C33]'
          }`}
        >
          {/* Subtle Architectural Background Accent */}
          <img
            src="/images/hero-office.jpg"
            alt=""
            aria-hidden="true"
            loading="lazy"
            className={`pointer-events-none absolute inset-0 h-full w-full object-cover ${
              isMid ? 'opacity-[0.04]' : 'opacity-[0.12]'
            }`}
          />

          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2">
                <span className="h-[2px] w-6 bg-[#14B8A6]" />
                <span
                  className={`text-[12px] font-semibold uppercase tracking-[0.14em] ${
                    isMid ? 'text-[#0F172A]' : 'text-[#14B8A6]'
                  }`}
                >
                  {isMid ? 'Advisory Desk' : 'Get Started With Clarivo Consulting'}
                </span>
              </div>
              <h2
                className={`text-2xl font-bold tracking-tight sm:text-3xl lg:text-[34px] ${
                  isMid ? 'text-[#111827]' : 'text-white'
                }`}
              >
                {isMid
                  ? 'Need Professional Tax & Accounting Support?'
                  : 'Ready to Simplify Your Tax & Accounting Needs?'}
              </h2>
              <p
                className={`mt-3.5 text-[16px] leading-relaxed ${
                  isMid ? 'text-[#475569]' : 'text-slate-300'
                }`}
              >
                {isMid
                  ? 'Speak with our accounting, tax compliance, and advisory specialists today.'
                  : 'Book a free consultation with our team today and let Clarivo Consulting keep your organization compliant, structured, and focused on growth.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <Link
                to="/consultation"
                className="btn-corporate-primary inline-flex items-center gap-2 rounded-lg px-6 py-3.5 text-[14.5px] font-semibold"
              >
                <span>Book Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              {isMid ? (
                <a
                  href="tel:+923394900149"
                  className="btn-corporate-secondary inline-flex items-center gap-2 rounded-lg px-6 py-3.5 text-[14.5px] font-semibold"
                >
                  <PhoneCall className="h-4 w-4" />
                  <span>Call Now</span>
                </a>
              ) : (
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-500 bg-transparent px-6 py-3.5 text-[14.5px] font-semibold text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-[#0F172A]"
                >
                  <span>Contact Us</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
