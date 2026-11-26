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
          className={`rounded-2xl p-8 sm:p-12 lg:p-16 ${
            isMid
              ? 'border border-slate-200 bg-white shadow-[0_12px_36px_-14px_rgba(15,23,42,0.08)]'
              : 'border border-slate-800 bg-[#111C33]'
          }`}
        >
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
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
                  ? 'Book your free consultation today.'
                  : 'Book a free consultation with our experts today and let Clarivo Consulting help you stay compliant, organized, and focused on growing your business.'}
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
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-600 bg-transparent px-6 py-3.5 text-[14.5px] font-semibold text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-[#0F172A]"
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
