interface BrandLogoProps {
  variant?: 'dark' | 'light';
  showTagline?: boolean;
}

export function BrandLogo({ variant = 'dark', showTagline = false }: BrandLogoProps) {
  const isLight = variant === 'light';

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${
          isLight
            ? 'border-white/15 bg-white/10'
            : 'border-[#0F172A]/10 bg-[#0F172A]'
        }`}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M40.5 21.5C38.1 19.3 34.9 18 31.3 18C23.4 18 17 24.3 17 32C17 39.7 23.4 46 31.3 46C35 46 38.3 44.6 40.8 42.3"
            stroke="#FFFFFF"
            strokeWidth="4.6"
            strokeLinecap="round"
          />
          <path
            d="M45 25L33 37L27.5 31.5"
            stroke="#14B8A6"
            strokeWidth="4.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div className="flex flex-col leading-tight">
        <span
          className={`font-['Manrope'] text-[18px] font-bold tracking-tight ${
            isLight ? 'text-white' : 'text-[#0F172A]'
          }`}
        >
          Clarivo{' '}
          <span className={isLight ? 'text-[#14B8A6]' : 'text-[#0F172A] font-medium'}>
            Consulting
          </span>
        </span>
        {showTagline && (
          <span
            className={`text-[11px] font-medium tracking-wide uppercase ${
              isLight ? 'text-slate-400' : 'text-[#64748B]'
            }`}
          >
            Tax &amp; Accounting Advisory
          </span>
        )}
      </div>
    </div>
  );
}
