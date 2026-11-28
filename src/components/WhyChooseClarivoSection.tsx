import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { DynamicIcon } from './ServiceIcon';
import { whyChooseClarivoIntro, whyChooseUsData } from '../data/content';
import { Reveal } from './Reveal';

interface WhyChooseClarivoSectionProps {
  showHeading?: boolean;
  background?: 'white' | 'slate';
}

export function WhyChooseClarivoSection({
  showHeading = true,
  background = 'white',
}: WhyChooseClarivoSectionProps) {
  const bgClass = background === 'white' ? 'bg-white' : 'bg-[#F8FAFC]';

  return (
    <section className={`${bgClass} py-24 lg:py-32 border-y border-slate-200/80`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Large Professional Business Image */}
          <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_16px_44px_-16px_rgba(15,23,42,0.12)]">
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <img
                  src="/images/sections/business-meeting.jpg"
                  alt="Clarivo Consulting advisors reviewing corporate tax and financial reporting strategy"
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-[#0F172A]/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 text-white">
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#5EEAD4]">
                    Institutional Practice
                  </p>
                  <p className="mt-1.5 font-['Manrope'] text-xl font-bold leading-snug">
                    Precision, Discretion &amp; Cross-Border Governance
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Heading, Paragraph & 10 Concise Pillars */}
          <div className="lg:col-span-7">
            {showHeading && (
              <Reveal>
                <div className="mb-10">
                  <div className="mb-3 inline-flex items-center gap-2">
                    <span className="h-[2px] w-6 bg-[#14B8A6]" />
                    <span className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#0F172A]">
                      Institutional Standards
                    </span>
                  </div>
                  <h2 className="text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
                    Why Choose Clarivo Consulting
                  </h2>
                  <p className="mt-4 text-[16px] leading-relaxed text-[#475569]">
                    {whyChooseClarivoIntro}
                  </p>
                </div>
              </Reveal>
            )}

            {!showHeading && (
              <Reveal>
                <p className="mb-8 text-[16px] leading-relaxed text-[#475569]">
                  {whyChooseClarivoIntro}
                </p>
              </Reveal>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {whyChooseUsData.map((item, idx) => (
                <Reveal key={item.title} delayMs={(idx % 4) * 45}>
                  <div className="corporate-card flex h-full items-start gap-4 bg-white p-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0F172A] text-[#14B8A6]">
                      <DynamicIcon name={item.icon} className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <h3 className="text-[15.5px] font-bold text-[#111827] leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-[#475569]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delayMs={80}>
              <div className="mt-9">
                <Link
                  to="/consultation"
                  className="btn-corporate-primary inline-flex items-center gap-2 rounded-lg px-7 py-3.5 text-[14.5px] font-semibold"
                >
                  <span>Schedule a Confidential Consultation</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
