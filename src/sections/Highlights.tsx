import { Car, DoorOpen, Flame, ShowerHead, Sunrise, Waves, type LucideIcon } from 'lucide-react';
import { Container } from '@/components/Container';
import { IconBadge } from '@/components/IconBadge';
import type { Translation } from '@/data/translations';
import { useLanguage } from '@/hooks/useLanguage';

type HighlightKey = Exclude<keyof Translation['highlights'], 'title'>;

const items: ReadonlyArray<{ key: HighlightKey; icon: LucideIcon }> = [
  { key: 'seaView', icon: Sunrise },
  { key: 'balcony', icon: DoorOpen },
  { key: 'bathroom', icon: ShowerHead },
  { key: 'beach', icon: Waves },
  { key: 'parking', icon: Car },
  { key: 'bbq', icon: Flame },
];

/** Six confirmed highlights on a floating card that overlaps the hero's wave edge. */
export function Highlights() {
  const { t } = useLanguage();

  return (
    <section aria-labelledby="highlights-title" className="relative z-10 flow-root bg-white pb-4 md:pb-8">
      <Container>
        <div className="card relative -mt-14 px-3 py-7 min-[400px]:px-4 sm:-mt-16 sm:px-8 md:-mt-24 md:py-9 lg:px-4">
          <h2 id="highlights-title" className="sr-only">
            {t.highlights.title}
          </h2>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-7 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-6 lg:gap-x-0 lg:divide-x lg:divide-line">
            {items.map(({ key, icon }, i) => (
              <li
                key={key}
                style={{ animationDelay: `${260 + i * 70}ms` }}
                className="flex animate-fade-up flex-col items-center gap-3 text-center lg:px-4"
              >
                <IconBadge icon={icon} tone="sea" />
                <span className="text-base leading-snug font-medium text-balance text-navy-900 ta:text-[0.9375rem] ta:leading-normal">
                  {t.highlights[key]}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
