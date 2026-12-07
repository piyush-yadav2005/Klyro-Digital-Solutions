interface BrandMarkProps {
  variant?: 'default' | 'light';
  showText?: boolean;
}

export function BrandMark({ variant = 'default', showText = true }: BrandMarkProps) {
  const isLight = variant === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        width="26"
        height="26"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path d="M12 8H24V56H12V8Z" fill={isLight ? '#FFFFFF' : '#111113'} />
        <path d="M27 29L48 8H58L32 34L27 29Z" fill={isLight ? '#FFFFFF' : '#111113'} />
        <path d="M33 35L56 56H42L27 41L33 35Z" fill={isLight ? '#FFFFFF' : '#111113'} />
        <path d="M25 43L31 49L24 56H14L25 43Z" fill={isLight ? '#D97706' : '#1D4ED8'} />
      </svg>
      {showText && (
        <span
          className={`font-display text-lg font-extrabold tracking-[0.22em] transition-colors ${
            isLight ? 'text-[#FFFFFF]' : 'text-[#111113]'
          }`}
        >
          KLYRO
        </span>
      )}
    </span>
  );
}
