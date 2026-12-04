import type { CSSProperties } from 'react';
import { CarFront, CookingPot, PartyPopper, TreePalm } from 'lucide-react';
import { FacilityCard } from '@/components/FacilityCard';
import { Section } from '@/components/Section';
import { SectionHeading } from '@/components/SectionHeading';
import { sectionIds } from '@/data/business';
import { useLanguage } from '@/hooks/useLanguage';
import { whatsappUrl } from '@/utils/whatsapp';

export function Facilities() {
  const { t } = useLanguage();
  const f = t.facilities;

  return (
    <Section id={sectionIds.facilities} labelledBy="facilities-title" tone="white">
      <SectionHeading id="facilities-title" eyebrow={f.eyebrow} title={f.title} />

      <ul className="mt-12 grid gap-5 md:mt-16 md:grid-cols-2 lg:gap-6">
        <li data-reveal style={{ '--i': 0 } as CSSProperties}>
          <FacilityCard icon={CookingPot} tone="sand" title={f.kitchen.title} items={f.kitchen.items} image="kitchen" />
        </li>
        <li data-reveal style={{ '--i': 1 } as CSSProperties}>
          <FacilityCard icon={CarFront} tone="ocean" title={f.parking.title} items={f.parking.items} image="parking" />
        </li>
        <li data-reveal style={{ '--i': 0 } as CSSProperties}>
          <FacilityCard
            icon={TreePalm}
            tone="sea"
            title={f.outdoor.title}
            items={f.outdoor.items}
            image="beach-1"
            imagePosition="object-[50%_32%]"
          />
        </li>
        <li data-reveal style={{ '--i': 1 } as CSSProperties}>
          <FacilityCard
            icon={PartyPopper}
            tone="navy"
            title={f.functions.title}
            items={f.functions.items}
            action={{ href: whatsappUrl(t.whatsapp.functions), label: f.functions.cta }}
          />
        </li>
      </ul>
    </Section>
  );
}
