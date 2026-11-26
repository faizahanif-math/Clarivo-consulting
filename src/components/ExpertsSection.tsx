import { LinkedInIcon } from './LinkedInIcon';
import { expertsData } from '../data/experts';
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
            <div className="mx-auto max-w-2xl text-center mb-14 lg:mb-16">
              <div className="mb-3 inline-flex items-center gap-2">
                <span className="h-[2px] w-6 bg-[#14B8A6]" />
                <span className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#0F172A]">
                  Leadership &amp; Specialists
                </span>
                <span className="h-[2px] w-6 bg-[#14B8A6]" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
                Meet Our Experts
              </h2>
              <p className="mt-4 text-[16px] leading-relaxed text-[#475569]">
                Our multidisciplinary leadership brings together CA Finalist audit and tax expertise, digital operations leadership, and business analytics to deliver reliable corporate advisory.
              </p>
            </div>
          </Reveal>
        )}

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
                    <h3 className="text-[20px] font-bold text-[#111827]">{expert.name}</h3>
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
