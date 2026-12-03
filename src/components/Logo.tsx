import type { MouseEvent } from 'react';
import { business, sectionIds } from '@/data/business';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/utils/format';
import { scrollToSection } from '@/utils/scroll';

/** Two-wave brand mark – mirrors the favicon. Reads on light and dark backgrounds. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-grid shrink-0 place-items-center rounded-[0.7rem] bg-navy-900 ring-1 ring-white/15',
        className,
      )}
    >
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.9" strokeLinecap="round" className="size-[62%]">
        <path d="M2 9.5c1.67-2.25 3.33-2.25 5 0s3.33 2.25 5 0 3.33-2.25 5 0 3.33 2.25 5 0" className="stroke-sea-300" />
        <path d="M2 15.5c1.67-2.25 3.33-2.25 5 0s3.33 2.25 5 0 3.33-2.25 5 0 3.33 2.25 5 0" className="stroke-sand-100" />
      </svg>
    </span>
  );
}

interface LogoProps {
  /** `light` = white text for dark/photo backgrounds, `dark` = navy text. */
  tone?: 'light' | 'dark';
  showTagline?: boolean;
  /** Render as a link back to the top of the page. */
  asLink?: boolean;
  onNavigate?: () => void;
  className?: string;
}

export function Logo({ tone = 'dark', showTagline = true, asLink = true, onNavigate, className }: LogoProps) {
  const { t } = useLanguage();
  const light = tone === 'light';

  const content = (
    <>
      <LogoMark className="size-8 sm:size-9 md:size-10" />
      <span className="flex flex-col leading-none">
        <span
          lang="en"
          className={cn(
            'font-display text-[0.9375rem] font-medium tracking-[-0.01em] whitespace-nowrap transition-colors duration-500 min-[400px]:text-[1.0625rem] md:text-xl',
            light ? 'text-white' : 'text-navy-900',
          )}
        >
          {business.name}
        </span>
        {showTagline && (
          <span
            className={cn(
              'mt-1 hidden text-[0.6875rem] font-semibold tracking-[0.2em] uppercase transition-colors duration-500 md:block',
              'ta:text-xs ta:tracking-normal',
              light ? 'text-white/75' : 'text-sea-700',
            )}
          >
            {t.common.brandTagline}
          </span>
        )}
      </span>
    </>
  );

  const classes = cn('inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-xl min-[400px]:gap-2 sm:gap-2.5', className);

  if (!asLink) return <span className={classes}>{content}</span>;

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate?.();
    scrollToSection(sectionIds.home);
  };

  return (
    <a href={`#${sectionIds.home}`} onClick={onClick} className={classes}>
      {content}
    </a>
  );
}
