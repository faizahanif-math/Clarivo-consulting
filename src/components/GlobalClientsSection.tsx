import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe2 } from 'lucide-react';
import { globalClientsIntro, globalCountriesData } from '../data/content';
import { CountryFlag } from './CountryFlag';
import { Reveal } from './Reveal';

interface GlobalClientsSectionProps {
  showLinkToPage?: boolean;
}

export function GlobalClientsSection({ showLinkToPage = true }: GlobalClientsSectionProps) {
  const [selectedCode, setSelectedCode] = useState<string>('ALL');

  const regions = ['ALL', 'South Asia Hub', 'GCC', 'Europe', 'North America'];

  const visibleCountries =
    selectedCode === 'ALL'
      ? globalCountriesData
      : globalCountriesData.filter((c) => c.region === selectedCode);

  return (
    <section className="bg-[#F8FAFC] py-20 lg:py-28 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end mb-12">
            <div className="max-w-3xl">
              <div className="mb-3 inline-flex items-center gap-2">
                <span className="h-[2px] w-6 bg-[#14B8A6]" />
                <span className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#0F172A]">
                  Global Footprint
                </span>
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
                Serving Clients Across Multiple Countries
              </h2>
              <p className="mt-4 text-[16.5px] leading-relaxed text-[#475569]">
                {globalClientsIntro}
              </p>
            </div>

            {showLinkToPage && (
              <Link
                to="/global-clients"
                className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-[#0F172A] hover:text-[#059669] transition-colors shrink-0"
              >
                <span>Global Desk Details</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </div>
        </Reveal>

        {/* Subtle Interactive Region Filter Bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
          <div className="flex flex-wrap items-center gap-2">
            {regions.map((region) => {
              const active = selectedCode === region;
              return (
                <button
                  key={region}
                  type="button"
                  onClick={() => setSelectedCode(region)}
                  className={`rounded-lg px-3.5 py-2 text-[13px] font-semibold transition-all duration-300 ${
                    active
                      ? 'bg-[#0F172A] text-white'
                      : 'border border-slate-200 bg-white text-[#475569] hover:border-slate-300 hover:text-[#0F172A]'
                  }`}
                >
                  {region === 'ALL' ? 'All Jurisdictions (8)' : region}
                </button>
              );
            })}
          </div>

          <div className="inline-flex items-center gap-2 text-[13px] font-medium text-[#475569]">
            <Globe2 className="h-4 w-4 text-[#059669]" />
            <span>Remote Cross-Border &amp; Multi-Currency Delivery</span>
          </div>
        </div>

        {/* 8 Country Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleCountries.map((country, idx) => (
            <Reveal key={country.code} delayMs={(idx % 4) * 60}>
              <article className="corporate-card flex h-full flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <CountryFlag code={country.code} className="h-6 w-9" />
                  <span className="rounded-md border border-slate-200 bg-[#F8FAFC] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    {country.region}
                  </span>
                </div>

                <h3 className="mt-4 text-[17.5px] font-bold text-[#111827]">
                  {country.name}
                </h3>

                <p className="mt-2.5 flex-1 text-[13.5px] leading-relaxed text-[#475569]">
                  {country.focus}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4">
                  {country.servicesHighlight.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-[#F8FAFC] border border-slate-200/80 px-2 py-0.5 text-[11.5px] font-medium text-[#0F172A]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
