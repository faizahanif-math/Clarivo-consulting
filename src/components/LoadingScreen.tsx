import { useEffect, useState } from 'react';
import { BrandLogo } from './BrandLogo';

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => setFading(true), 420);
    const removeTimer = window.setTimeout(() => setVisible(false), 780);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-label="Loading Clarivo Consulting"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white transition-opacity duration-350 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-5">
        <BrandLogo variant="dark" showTagline />
        <div className="h-[2px] w-40 overflow-hidden rounded-full bg-slate-100">
          <div className="h-full w-1/2 rounded-full bg-[#14B8A6] animate-loader-bar" />
        </div>
      </div>
    </div>
  );
}
