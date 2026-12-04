import type { CSSProperties } from 'react';
import { Backpack, CalendarHeart, Umbrella, UsersRound, type LucideIcon } from 'lucide-react';
import { IconBadge, type IconBadgeTone } from '@/components/IconBadge';
import { Section } from '@/components/Section';
import { SectionHeading } from '@/components/SectionHeading';
import { WaveMark } from '@/components/WaveMark';
import { sectionIds } from '@/data/business';
import { useLanguage } from '@/hooks/useLanguage';

const occasions: ReadonlyArray<{ key: 'family' | 'friends' | 'functions' | 'beach'; icon: LucideIcon; tone: IconBadgeTone }> = [
  { key: 'family', icon: UsersRound, tone: 'sea' },
  { key: 'friends', icon: Backpack, tone: 'ocean' },
  { key: 'functions', icon: CalendarHeart, tone: 'sand' },
  { key: 'beach', icon: Umbrella, tone: 'sea' },
];

export function PerfectFor() {
  const { t } = useLanguage();

  return (
    <Section id="perfect-for" nav={sectionIds.facilities} labelledBy="perfect-for-title" tone="sand">
      <SectionHeading id="perfect-for-title" eyebrow={t.perfectFor.eyebrow} title={t.perfectFor.title} />

      <ul className="mt-12 grid gap-4 sm:grid-cols-2 md:mt-14 lg:grid-cols-4 lg:gap-5">
        {occasions.map(({ key, icon, tone }, i) => (
          <li
            key={key}
            data-reveal
            data-spotlight
            style={{ '--i': i } as CSSProperties}
            className="group card relative flex flex-col gap-4 overflow-clip p-6 transition-[box-shadow,transform] duration-500 ease-soft hover:-translate-y-1 hover:shadow-lift"
          >
            <IconBadge icon={icon} tone={tone} />
            <h3 className="text-xl leading-snug font-medium ta:text-lg">{t.perfectFor[key].title}</h3>
            <p className="text-muted-strong">{t.perfectFor[key].text}</p>
            {/* Subtle coastal flourish */}
            <WaveMark className="pointer-events-none absolute top-7 right-6 h-3 w-12 text-sand-300 transition-colors duration-500 group-hover:text-sea-600" />
          </li>
        ))}
      </ul>
    </Section>
  );
}
