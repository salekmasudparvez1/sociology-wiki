import { useId } from 'react';

interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = 'h-10 sm:h-11 w-auto' }: BrandLogoProps) {
  const uid = useId().replace(/:/g, '');
  const gradientId = `logoGradient-${uid}`;
  const shadowId = `softShadow-${uid}`;

  return (
    <svg
      viewBox="0 0 520 140"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Sociology Thinkers"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
        <filter id={shadowId} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#6366F1" floodOpacity="0.15" />
        </filter>
      </defs>
      <g transform="translate(12 10)" filter={`url(#${shadowId})`}>
        <circle cx="60" cy="60" r="52" fill="none" stroke={`url(#${gradientId})`} strokeWidth="5" />
        <circle cx="60" cy="48" r="17" fill="none" stroke={`url(#${gradientId})`} strokeWidth="5" />
        <path
          d="M31 91 C34 72 44 64 60 64 C76 64 86 72 89 91"
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <circle cx="91" cy="27" r="8" fill={`url(#${gradientId})`} />
        <circle cx="103" cy="18" r="5" fill={`url(#${gradientId})`} />
        <circle cx="112" cy="12" r="3.5" fill={`url(#${gradientId})`} />
        <circle cx="28" cy="34" r="4" fill="#6366F1" />
        <circle cx="21" cy="47" r="3" fill="#8B5CF6" />
        <circle cx="31" cy="22" r="3" fill="#8B5CF6" />
        <path d="M28 34L21 47M28 34L31 22" stroke="#6366F1" strokeWidth="2" strokeLinecap="round" />
      </g>
      <text
        x="140"
        y="65"
        className="logo-title-main"
        fontFamily="Inter, Arial, Helvetica, sans-serif"
        fontSize="38"
        fontWeight="800"
        letterSpacing="-1.5"
      >
        Sociology
      </text>
      <text
        x="143"
        y="98"
        fill={`url(#${gradientId})`}
        fontFamily="Inter, Arial, Helvetica, sans-serif"
        fontSize="27"
        fontWeight="600"
        letterSpacing="2"
      >
        THINKERS
      </text>
      <rect x="143" y="108" width="118" height="3" rx="1.5" fill={`url(#${gradientId})`} />
    </svg>
  );
}
