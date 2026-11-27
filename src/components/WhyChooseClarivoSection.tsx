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
        {showHeading && (
          <Reveal>
            <div className="mx-auto max-w-3xl text-center mb-16">
              <div className="mb-3 inline-flex items-center gap-2">
                <span className="h-[2px] w-6 bg-[#14B8A6]" />
                <span className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#0F172A]">
                  Institutional Standards
                </span>
                <span className="h-[2px] w-6 bg-[#14B8A6]" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
                Why Choose Clarivo Consulting
              </h2>
              <p className="mt-5 text-[16.5px] leading-relaxed text-[#475569]">
                {whyChooseClarivoIntro}
              </p>
            </div>
          </Reveal>
        )}

        {!showHeading && (
          <Reveal>
            <div className="mx-auto max-w-3xl text-center mb-14">
              <p className="text-[16.5px] leading-relaxed text-[#475569]">
                {whyChooseClarivoIntro}
              </p>
            </div>
          </Reveal>
        )}

        {/* 10 Core Pillars in a clean 2-column / 5-row institutional layout */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7">
          {whyChooseUsData.map((item, idx) => (
            <Reveal key={item.title} delayMs={(idx % 4) * 50}>
              <div className="corporate-card flex h-full items-start gap-5 bg-white p-7">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#0F172A] text-[#14B8A6]">
                  <DynamicIcon name={item.icon} className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-[17.5px] font-bold text-[#111827]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-[#475569]">
                    {item.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delayMs={100}>
          <div className="mt-12 text-center">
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
    </section>
  );
}
