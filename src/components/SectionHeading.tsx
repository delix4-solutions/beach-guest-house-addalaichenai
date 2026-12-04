import type { ReactNode } from 'react';
import { cn } from '@/utils/format';
import { WaveMark } from './WaveMark';

interface SectionHeadingProps {
  /** Used for aria-labelledby on the parent <Section>. */
  id?: string;
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  align?: 'center' | 'start';
  /** `dark` for headings placed on navy / photographic backgrounds. */
  tone?: 'light' | 'dark';
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = 'center',
  tone = 'light',
  as: Heading = 'h2',
  className,
}: SectionHeadingProps) {
  const onDark = tone === 'dark';
  return (
    <header
      data-reveal
      className={cn(
        'flex max-w-2xl flex-col gap-4',
        align === 'center' ? 'mx-auto items-center text-center' : 'items-start text-start',
        className,
      )}
    >
      {eyebrow && (
        <p className={cn('eyebrow', onDark && 'text-sea-100')}>
          <WaveMark draw="scroll" className="h-2.5 w-7" />
          {eyebrow}
        </p>
      )}
      <Heading
        id={id}
        className={cn(
          'text-h2 font-medium ta:text-[clamp(1.625rem,1.35rem+1.4vw,2.5rem)]',
          onDark && 'text-white',
        )}
      >
        {title}
      </Heading>
      {description && (
        <p className={cn('text-lead', onDark ? 'text-white/80' : 'text-muted-strong')}>{description}</p>
      )}
    </header>
  );
}
