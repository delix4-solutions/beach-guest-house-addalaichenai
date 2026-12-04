import type { CSSProperties } from 'react';
import { Clock3 } from 'lucide-react';
import { Section } from '@/components/Section';
import { SectionHeading } from '@/components/SectionHeading';
import { business, sectionIds } from '@/data/business';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/utils/format';

export function CheckInOut() {
  const { t } = useLanguage();
  const c = t.checkInOut;

  const cards = [
    { label: c.checkIn, from: c.checkInFrom, to: c.checkInTo, times: business.checkIn, tone: 'sea' as const },
    { label: c.checkOut, from: c.checkOutFrom, to: c.checkOutTo, times: business.checkOut, tone: 'ocean' as const },
  ];

  return (
    <Section id="check-in" nav={sectionIds.facilities} labelledBy="check-in-title" tone="white" spacing="compact">
      <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <SectionHeading id="check-in-title" eyebrow={c.eyebrow} title={c.title} align="start" className="max-lg:mx-auto max-lg:items-center max-lg:text-center" />

        <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5">
          {cards.map(({ label, from, to, times, tone }, i) => (
            <li
              key={label}
              data-reveal
              style={{ '--i': i } as CSSProperties}
              className={cn(
                'flex items-start gap-5 rounded-card p-6 ring-1 ring-inset sm:flex-col sm:p-8',
                tone === 'sea' ? 'bg-sea-50 ring-sea-100' : 'bg-ocean-50 ring-ocean-100',
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  'inline-grid size-14 shrink-0 place-items-center rounded-[1.125rem] bg-white shadow-soft',
                  tone === 'sea' ? 'text-sea-700' : 'text-ocean-700',
                )}
              >
                <Clock3 className="size-7" strokeWidth={1.75} />
              </span>
              <div>
                <h3
                  className={cn(
                    'font-sans text-base font-semibold ta:font-tamil',
                    tone === 'sea' ? 'text-sea-700' : 'text-ocean-700',
                  )}
                >
                  {label}
                </h3>
                <p className="mt-2 font-display text-[1.625rem] leading-tight font-medium text-navy-900 sm:text-[1.875rem] ta:font-tamil ta:text-xl ta:font-semibold">
                  {/* "from –" stays together; the explicit space lets the line wrap before "to"
                      (JSX drops whitespace between elements, which previously caused overflow). */}
                  <span className="whitespace-nowrap">
                    <time dateTime={times.from}>{from}</time>{' '}
                    <span aria-hidden="true" className="text-muted">
                      –
                    </span>
                  </span>{' '}
                  <span className="sr-only">{c.to} </span>
                  <time dateTime={times.to} className="whitespace-nowrap">
                    {to}
                  </time>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
