import type { CountryCode } from '../data/content';

interface CountryFlagProps {
  code: CountryCode;
  className?: string;
}

export function CountryFlag({ code, className = 'h-6 w-9' }: CountryFlagProps) {
  const baseClass = `shrink-0 rounded-[3px] border border-slate-200/80 shadow-xs overflow-hidden ${className}`;

  switch (code) {
    case 'PK':
      return (
        <svg viewBox="0 0 36 24" className={baseClass} aria-hidden="true">
          <rect width="36" height="24" fill="#01411C" />
          <rect width="9" height="24" fill="#FFFFFF" />
          <circle cx="23" cy="12" r="5.5" fill="#FFFFFF" />
          <circle cx="24.5" cy="11" r="4.5" fill="#01411C" />
          <polygon
            points="25.8,8.5 26.5,10.2 28.3,10.2 26.9,11.3 27.4,13 25.8,12 24.3,13 24.8,11.3 23.4,10.2 25.2,10.2"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'AE':
      return (
        <svg viewBox="0 0 36 24" className={baseClass} aria-hidden="true">
          <rect x="9" y="0" width="27" height="8" fill="#00732F" />
          <rect x="9" y="8" width="27" height="8" fill="#FFFFFF" />
          <rect x="9" y="16" width="27" height="8" fill="#000000" />
          <rect x="0" y="0" width="9" height="24" fill="#FF0000" />
        </svg>
      );
    case 'SA':
      return (
        <svg viewBox="0 0 36 24" className={baseClass} aria-hidden="true">
          <rect width="36" height="24" fill="#006C35" />
          <path
            d="M9 10.2h18M11 7.8h14"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.92"
          />
          <path
            d="M10 15.5h15l1.5-1.2"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      );
    case 'QA':
      return (
        <svg viewBox="0 0 36 24" className={baseClass} aria-hidden="true">
          <rect width="36" height="24" fill="#8D1B3D" />
          <polygon
            points="0,0 11,0 13.5,2.4 11,4.8 13.5,7.2 11,9.6 13.5,12 11,14.4 13.5,16.8 11,19.2 13.5,21.6 11,24 0,24"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'OM':
      return (
        <svg viewBox="0 0 36 24" className={baseClass} aria-hidden="true">
          <rect x="10" y="0" width="26" height="8" fill="#FFFFFF" />
          <rect x="10" y="8" width="26" height="8" fill="#DB161B" />
          <rect x="10" y="16" width="26" height="8" fill="#008000" />
          <rect x="0" y="0" width="10" height="24" fill="#DB161B" />
          <circle cx="5" cy="6" r="2.2" fill="none" stroke="#FFFFFF" strokeWidth="1.1" />
        </svg>
      );
    case 'BH':
      return (
        <svg viewBox="0 0 36 24" className={baseClass} aria-hidden="true">
          <rect width="36" height="24" fill="#CE1126" />
          <polygon
            points="0,0 10.5,0 14,2.4 10.5,4.8 14,7.2 10.5,9.6 14,12 10.5,14.4 14,16.8 10.5,19.2 14,21.6 10.5,24 0,24"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'GB':
      return (
        <svg viewBox="0 0 36 24" className={baseClass} aria-hidden="true">
          <rect width="36" height="24" fill="#012169" />
          <path d="M0 0L36 24M36 0L0 24" stroke="#FFFFFF" strokeWidth="4.2" />
          <path d="M0 0L36 24M36 0L0 24" stroke="#C8102E" strokeWidth="2.2" />
          <path d="M18 0V24M0 12H36" stroke="#FFFFFF" strokeWidth="6.5" />
          <path d="M18 0V24M0 12H36" stroke="#C8102E" strokeWidth="3.8" />
        </svg>
      );
    case 'US':
      return (
        <svg viewBox="0 0 36 24" className={baseClass} aria-hidden="true">
          <rect width="36" height="24" fill="#FFFFFF" />
          <rect y="0" width="36" height="2.4" fill="#B22234" />
          <rect y="4.8" width="36" height="2.4" fill="#B22234" />
          <rect y="9.6" width="36" height="2.4" fill="#B22234" />
          <rect y="14.4" width="36" height="2.4" fill="#B22234" />
          <rect y="19.2" width="36" height="2.4" fill="#B22234" />
          <rect width="16" height="12.5" fill="#3C3B6E" />
          <circle cx="4" cy="3.5" r="0.8" fill="#FFFFFF" />
          <circle cx="8" cy="3.5" r="0.8" fill="#FFFFFF" />
          <circle cx="12" cy="3.5" r="0.8" fill="#FFFFFF" />
          <circle cx="6" cy="6.2" r="0.8" fill="#FFFFFF" />
          <circle cx="10" cy="6.2" r="0.8" fill="#FFFFFF" />
          <circle cx="4" cy="9" r="0.8" fill="#FFFFFF" />
          <circle cx="8" cy="9" r="0.8" fill="#FFFFFF" />
          <circle cx="12" cy="9" r="0.8" fill="#FFFFFF" />
        </svg>
      );
  }
}
