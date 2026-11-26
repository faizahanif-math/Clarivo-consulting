import { useEffect, useRef, useState } from 'react';
import { statsData } from '../data/content';

interface AnimatedNumberProps {
  target: number;
  suffix: string;
  start: boolean;
}

function AnimatedNumber({ target, suffix, start }: AnimatedNumberProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    const duration = 550;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Smooth easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [start, target]);

  return (
    <span className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

export function StatsCounter() {
  const sectionRef = useRef<HTMLElement>(null);
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setTriggered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#0F172A] py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4 lg:gap-12">
          {statsData.map((stat, index) => (
            <div
              key={stat.label}
              className={`flex flex-col items-center text-center ${
                index < statsData.length - 1
                  ? 'lg:border-r lg:border-slate-800 lg:pr-8'
                  : ''
              }`}
            >
              <div className="font-['Manrope'] text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[42px]">
                <AnimatedNumber
                  target={stat.value}
                  suffix={stat.suffix}
                  start={triggered}
                />
              </div>
              <div className="mt-2 h-[2px] w-8 rounded-full bg-[#14B8A6]" />
              <p className="mt-3 text-[14px] font-medium text-slate-300 sm:text-[15px]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
