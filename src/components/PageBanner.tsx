import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface PageBannerProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumbLabel: string;
}

export function PageBanner({
  eyebrow,
  title,
  subtitle,
  breadcrumbLabel,
}: PageBannerProps) {
  return (
    <section className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20 animate-fade-up">
        <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-[13px] text-[#64748B]">
          <Link to="/" className="hover:text-[#0F172A] transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <span className="font-medium text-[#0F172A]">{breadcrumbLabel}</span>
        </nav>

        <div className="max-w-3xl">
          <div className="mb-3 inline-flex items-center gap-2">
            <span className="h-[2px] w-6 bg-[#14B8A6]" />
            <span className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#0F172A]">
              {eyebrow}
            </span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl lg:text-[44px] lg:leading-[1.15]">
            {title}
          </h1>
          <p className="mt-4 text-[16.5px] leading-relaxed text-[#475569] sm:text-[17.5px]">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}
