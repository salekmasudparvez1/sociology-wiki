import type { MonogramMotif } from '../../shared/types.ts';

interface ThinkerMonogramProps {
  name: string;
  motif: MonogramMotif;
  size?: 'sm' | 'md' | 'lg';
}

function getInitials(name: string): string {
  const parts = name
    .replace(/\./g, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'ST';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function ThinkerMonogram({ name, motif, size = 'md' }: ThinkerMonogramProps) {
  const initials = getInitials(name);

  const dims =
    size === 'sm'
      ? 'w-12 h-12 text-sm'
      : size === 'lg'
        ? 'w-full aspect-[4/3] text-4xl'
        : 'w-16 h-16 text-lg';

  const renderMotifGeometry = () => {
    switch (motif) {
      case 'dialectic':
        return (
          <g stroke="currentColor" strokeWidth="1" fill="none" opacity="0.28">
            <circle cx="90" cy="70" r="46" />
            <circle cx="150" cy="70" r="46" />
            <line x1="20" y1="70" x2="220" y2="70" />
          </g>
        );
      case 'solidarity':
        return (
          <g stroke="currentColor" strokeWidth="1" fill="none" opacity="0.28">
            <circle cx="120" cy="70" r="52" />
            <circle cx="120" cy="70" r="34" />
            <circle cx="120" cy="70" r="16" />
          </g>
        );
      case 'rationality':
        return (
          <g stroke="currentColor" strokeWidth="1" fill="none" opacity="0.28">
            <rect x="65" y="20" width="110" height="100" />
            <line x1="65" y1="53" x2="175" y2="53" />
            <line x1="65" y1="86" x2="175" y2="86" />
            <line x1="102" y1="20" x2="102" y2="120" />
            <line x1="138" y1="20" x2="138" y2="120" />
          </g>
        );
      case 'positivism':
        return (
          <g stroke="currentColor" strokeWidth="1" fill="none" opacity="0.28">
            <polygon points="120,16 178,116 62,116" />
            <line x1="81" y1="83" x2="159" y2="83" />
            <line x1="100" y1="50" x2="140" y2="50" />
          </g>
        );
      case 'metropolis':
        return (
          <g stroke="currentColor" strokeWidth="1" fill="none" opacity="0.28">
            <circle cx="120" cy="70" r="48" />
            <line x1="120" y1="14" x2="120" y2="126" />
            <line x1="64" y1="70" x2="176" y2="70" />
            <line x1="80" y1="30" x2="160" y2="110" />
            <line x1="160" y1="30" x2="80" y2="110" />
          </g>
        );
      case 'double-vision':
        return (
          <g stroke="currentColor" strokeWidth="1" fill="none" opacity="0.28">
            <ellipse cx="102" cy="70" rx="44" ry="28" />
            <ellipse cx="138" cy="70" rx="44" ry="28" />
          </g>
        );
      case 'structure':
        return (
          <g stroke="currentColor" strokeWidth="1" fill="none" opacity="0.28">
            <polygon points="120,18 168,45 168,95 120,122 72,95 72,45" />
            <line x1="120" y1="18" x2="120" y2="122" />
            <line x1="72" y1="45" x2="168" y2="95" />
            <line x1="168" y1="45" x2="72" y2="95" />
          </g>
        );
      case 'ethnography':
        return (
          <g stroke="currentColor" strokeWidth="1" fill="none" opacity="0.28">
            <circle cx="120" cy="70" r="50" strokeDasharray="4 4" />
            <path d="M55 70 Q120 22 185 70 Q120 118 55 70 Z" />
          </g>
        );
      case 'habitus':
      default:
        return (
          <g stroke="currentColor" strokeWidth="1" fill="none" opacity="0.28">
            <rect x="74" y="24" width="92" height="92" transform="rotate(12 120 70)" />
            <rect x="74" y="24" width="92" height="92" transform="rotate(-12 120 70)" />
          </g>
        );
    }
  };

  if (size !== 'lg') {
    return (
      <div
        className={`${dims} shrink-0 rounded-lg border border-stone-300 dark:border-zinc-700 bg-stone-100 dark:bg-zinc-800/80 flex items-center justify-center font-editorial font-semibold tracking-tight text-stone-800 dark:text-stone-100 select-none`}
        aria-hidden="true"
      >
        {initials}
      </div>
    );
  }

  return (
    <div
      className={`${dims} relative overflow-hidden border border-stone-200 dark:border-zinc-700 bg-stone-100/90 dark:bg-zinc-900 flex flex-col items-center justify-center text-stone-700 dark:text-stone-300 select-none`}
      aria-label={`Archival monograph emblem for ${name}`}
    >
      <svg
        viewBox="0 0 240 140"
        className="absolute inset-0 w-full h-full pointer-events-none text-stone-500 dark:text-stone-400"
        preserveAspectRatio="xMidYMid slice"
      >
        {renderMotifGeometry()}
      </svg>
      <span className="relative z-10 font-editorial text-4xl font-semibold tracking-tight text-stone-900 dark:text-stone-100">
        {initials}
      </span>
      <span className="relative z-10 mt-1 text-[11px] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400 font-sans">
        {motif.replace('-', ' ')}
      </span>
    </div>
  );
}
