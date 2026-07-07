import type { CSSProperties } from 'react';

type TenzorLogoProps = {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  className?: string;
};

const sizeMap: Record<NonNullable<TenzorLogoProps['size']>, { mark: number; word: string }> = {
  sm: { mark: 28, word: 'text-lg' },
  md: { mark: 40, word: 'text-2xl' },
  lg: { mark: 84, word: 'text-5xl md:text-7xl' }
};

export function TenzorLogo({ size = 'md', showWordmark = true, className = '' }: TenzorLogoProps) {
  const { mark, word } = sizeMap[size];

  return (
    <span className={`inline-flex items-center gap-3 ${className}`.trim()}>
      <svg
        width={mark}
        height={mark}
        viewBox="0 0 72 72"
        fill="none"
        aria-hidden="true"
        style={{ flex: 'none' } as CSSProperties}
      >
        <path
          d="M16 14H20C34.3594 14 46 25.6406 46 40V58"
          stroke="currentColor"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <circle cx="53" cy="18" r="8" fill="currentColor" />
      </svg>
      {showWordmark ? (
        <span className={`font-inter font-black uppercase tracking-[-0.08em] ${word}`}>Tenzor</span>
      ) : null}
    </span>
  );
}