import type { CSSProperties } from 'react';
import { Info } from 'lucide-react';
import { RoomCard } from '@/components/RoomCard';
import { Section } from '@/components/Section';
import { SectionHeading } from '@/components/SectionHeading';
import { rooms, sectionIds } from '@/data/business';
import { useLanguage } from '@/hooks/useLanguage';

export function Rooms() {
  const { t } = useLanguage();

  return (
    <Section id={sectionIds.rooms} labelledBy="rooms-title" tone="sand">
      <SectionHeading
        id="rooms-title"
        eyebrow={t.rooms.eyebrow}
        title={t.rooms.title}
        description={t.rooms.description}
      />

      <ul className="mx-auto mt-12 grid max-w-5xl gap-6 md:mt-16 md:grid-cols-2 lg:gap-8">
        {rooms.map((room, i) => (
          <li key={room.id} data-reveal style={{ '--i': i % 2 } as CSSProperties}>
            <RoomCard room={room} />
          </li>
        ))}
      </ul>

      <p data-reveal className="mx-auto mt-8 flex max-w-2xl items-start gap-2.5 text-base text-ink/80 md:mt-10 md:justify-center md:text-center">
        <Info className="mt-[0.2em] size-[1.125rem] shrink-0 text-sea-700" strokeWidth={1.75} aria-hidden="true" />
        <span>{t.rooms.note}</span>
      </p>
    </Section>
  );
}
