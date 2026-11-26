import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { testimonialsData } from '../data/content';

export function TestimonialSlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonialsData.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? testimonialsData.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonialsData.length);
  };

  const current = testimonialsData[activeIndex];

  return (
    <div className="mx-auto max-w-4xl">
      <div className="corporate-card relative overflow-hidden bg-white p-8 sm:p-12">
        <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-6">
          <div className="flex items-center gap-1" aria-label={`${current.rating} out of 5 stars`}>
            {Array.from({ length: current.rating }).map((_, idx) => (
              <Star
                key={idx}
                className="h-4.5 w-4.5 fill-[#059669] text-[#059669]"
                aria-hidden="true"
              />
            ))}
          </div>
          <Quote className="h-7 w-7 text-slate-200" aria-hidden="true" />
        </div>

        <div key={current.id} className="py-8 animate-fade-in">
          <blockquote className="font-['Manrope'] text-xl font-semibold leading-relaxed text-[#111827] sm:text-2xl">
            &ldquo;{current.quote}&rdquo;
          </blockquote>

          <div className="mt-6 flex flex-col gap-1">
            <p className="text-[15.5px] font-bold text-[#0F172A]">{current.author}</p>
            <p className="text-[13.5px] text-[#64748B]">
              {current.role} &bull; {current.sector}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 pt-6">
          <div className="flex items-center gap-2">
            {testimonialsData.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View testimonial ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === activeIndex ? 'w-7 bg-[#0F172A]' : 'w-2 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-[#0F172A] transition-colors hover:bg-[#0F172A] hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-[#0F172A] transition-colors hover:bg-[#0F172A] hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
