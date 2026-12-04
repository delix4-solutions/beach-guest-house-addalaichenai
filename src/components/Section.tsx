import type { ReactNode } from 'react';
import { cn } from '@/utils/format';
import { Container } from './Container';

export type SectionTone = 'white' | 'mist' | 'sand' | 'navy';

const tones: Record<SectionTone, string> = {
  white: 'bg-white',
  mist: 'bg-mist',
  sand: 'bg-sand-50',
  navy: 'bg-navy-900 text-white',
};

interface SectionProps {
  id?: string;
  /** id of the section's heading – gives the landmark an accessible name. */
  labelledBy?: string;
  tone?: SectionTone;
  /** `default` for content sections, `compact` for slimmer bands. */
  spacing?: 'default' | 'compact' | 'none';
  className?: string;
  containerClassName?: string;
  /** Render children without the inner Container (full-bleed layouts). */
  bleed?: boolean;
  /** Nav item to highlight while this section is in view (defaults to its id). */
  nav?: string;
  /** Contains looping ambient motion – lets useAmbientMotion pause it off-screen. */
  ambient?: boolean;
  children: ReactNode;
}

/** Semantic <section> with the site's tone + vertical rhythm. */
export function Section({
  id,
  labelledBy,
  tone = 'white',
  spacing = 'default',
  className,
  containerClassName,
  bleed,
  nav,
  ambient,
  children,
}: SectionProps) {
  const pad =
    spacing === 'default' ? 'py-20 md:py-28' : spacing === 'compact' ? 'py-12 md:py-16' : '';

  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      data-nav={nav}
      data-ambient={ambient || undefined}
      className={cn('relative', tones[tone], pad, className)}
    >
      {bleed ? children : <Container className={containerClassName}>{children}</Container>}
    </section>
  );
}
