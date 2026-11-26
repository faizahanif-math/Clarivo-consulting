import { Link } from 'react-router-dom';
import { ArrowLeft, Mail } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';

export function NotFoundPage() {
  return (
    <>
      <SEOHead
        title="404 — Page Not Found"
        description="The requested page could not be found on Clarivo Consulting."
      />

      <section className="flex min-h-[72vh] items-center justify-center bg-[#F8FAFC] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-[0_12px_36px_-14px_rgba(15,23,42,0.08)] sm:p-14 animate-fade-up">
          <p className="font-['Manrope'] text-6xl font-extrabold tracking-tight text-[#0F172A]">
            404
          </p>
          <div className="mx-auto my-5 h-[2px] w-12 bg-[#14B8A6]" />
          <h1 className="text-2xl font-bold text-[#111827] sm:text-3xl">
            Oops! The page you&apos;re looking for doesn&apos;t exist.
          </h1>
          <p className="mt-3.5 text-[15.5px] leading-relaxed text-[#475569]">
            The link may have been moved or typed incorrectly. Return to our homepage or reach out to our team for assistance.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              to="/"
              className="btn-corporate-primary inline-flex items-center gap-2 rounded-lg px-6 py-3 text-[14.5px] font-semibold"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Go Home</span>
            </Link>
            <Link
              to="/contact"
              className="btn-corporate-secondary inline-flex items-center gap-2 rounded-lg px-6 py-3 text-[14.5px] font-semibold"
            >
              <Mail className="h-4 w-4" />
              <span>Contact Us</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
