import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '../data/content';

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white shadow-[0_4px_20px_-6px_rgba(15,23,42,0.04)]">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="px-6 py-5 sm:px-8">
            <button
              type="button"
              onClick={() => toggle(item.id)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 text-left"
            >
              <span className="font-['Manrope'] text-[16px] font-semibold text-[#111827] sm:text-[17px]">
                {item.question}
              </span>
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-all duration-300 ${
                  isOpen
                    ? 'border-[#0F172A] bg-[#0F172A] text-white rotate-180'
                    : 'border-slate-200 bg-slate-50 text-[#0F172A]'
                }`}
              >
                <ChevronDown className="h-4 w-4" />
              </span>
            </button>

            <div className="accordion-content" data-open={isOpen}>
              <div className="accordion-inner">
                <p className="pt-4 pr-8 text-[15px] leading-relaxed text-[#475569]">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
