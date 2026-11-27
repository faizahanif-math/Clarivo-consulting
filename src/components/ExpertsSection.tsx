import { LinkedInIcon } from './LinkedInIcon';
import { DynamicIcon } from './ServiceIcon';
import { expertsData, practiceDivisions } from '../data/experts';
import { Reveal } from './Reveal';

interface ExpertsSectionProps {
  showHeading?: boolean;
}

export function ExpertsSection({ showHeading = true }: ExpertsSectionProps) {
  return (
    <section className="bg-white py-20 lg:py-28 border-y border-slate-200/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeading && (
          <Reveal>
            <div className="mx-auto max-w-3xl text-center mb-14 lg:mb-16">
              <div className="mb-3 inline-flex items-center gap-2">
                <span className="h-[2px] w-6 bg-[#14B8A6]" />
                <span className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#0F172A]">
                  Multidisciplinary Practice
                </span>
                <span className="h-[2px] w-6 bg-[#14B8A6]" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
                Qualified Accountants &amp; Consultants
              </h2>
              <p className="mt-4 text-[16.5px] leading-relaxed text-[#475569]">
                Our firm unites qualified accounting professionals, tax &amp; compliance specialists, digital operations leadership, and business analytics specialists to serve organizations locally and internationally.
              </p>
            </div>
          </Reveal>
        )}

        {/* 4 Functional Practice Designation Pillars */}
        <Reveal>
          <div className="mb-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {practiceDivisions.map((division) => (
              <div
                key={division.title}
                className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F172A] text-[#14B8A6]">
                  <DynamicIcon name={division.icon} className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-[15.5px] font-bold text-[#111827]">
                  {division.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#475569]">
                  {division.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Leadership Profiles */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {expertsData.map((expert, idx) => (
            <Reveal key={expert.id} delayMs={idx * 90}>
              <article className="corporate-card flex h-full flex-col overflow-hidden bg-white">
                {/* Standardized Portrait Frame — swap image path in src/data/experts.ts anytime */}
                <div
                  className={`relative flex aspect-[4/3] w-full items-end justify-center overflow-hidden border-b border-slate-100 ${
                    expert.id === 'shamas-choudhary'
                      ? 'bg-gradient-to-b from-[#F8FAFC] to-white pt-6 px-6'
                      : 'bg-[#F8FAFC]'
                  }`}
                >
                  <img
                    src={expert.photo}
                    alt={expert.photoAlt}
                    loading="lazy"
                    className={
                      expert.id === 'shamas-choudhary'
                        ? 'h-[88%] w-auto max-w-[76%] rounded-t-xl object-contain object-bottom brightness-[1.03] contrast-[1.03]'
                        : 'h-full w-full object-cover object-top'
                    }
                  />
                  {expert.roleBadge && (
                    <span className="absolute top-3.5 left-3.5 rounded-md border border-slate-200/90 bg-white/95 px-2.5 py-1 text-[11.5px] font-semibold tracking-wide text-[#0F172A] shadow-sm">
                      {expert.roleBadge}
                    </span>
                  )}
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-7">
                  <div>
                    <p className="text-[11.5px] font-semibold uppercase tracking-wider text-[#64748B]">
                      {expert.practiceDivision}
                    </p>
                    <h3 className="mt-1 text-[20px] font-bold text-[#111827]">{expert.name}</h3>
                    <p className="mt-1 text-[13.5px] font-semibold text-[#0F766E]">
                      {expert.designation}
                    </p>
                  </div>

                  <p className="mt-4 text-[14.5px] leading-relaxed text-[#475569]">
                    {expert.bio}
                  </p>

                  {/* Expertise Tags */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {expert.expertiseTags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 text-[12px] font-medium text-[#334155]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* LinkedIn Button — rendered strictly where available */}
                  {expert.linkedinUrl && (
                    <div className="mt-6 pt-5 border-t border-slate-100 mt-auto">
                      <a
                        href={expert.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-[13.5px] font-semibold text-[#0F172A] transition-all duration-300 hover:border-[#0F172A] hover:bg-[#0F172A] hover:text-white"
                      >
                        <LinkedInIcon className="h-4 w-4" />
                        <span>View LinkedIn Profile</span>
                      </a>
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
