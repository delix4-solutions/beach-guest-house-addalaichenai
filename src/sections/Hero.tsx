import type { MouseEvent } from 'react';
import { ArrowDown } from 'lucide-react';
import { Button } from '@/components/Button';
import { Container } from '@/components/Container';
import { Photo } from '@/components/Photo';
import { RatingBadge } from '@/components/RatingBadge';
import { WaveDivider } from '@/components/WaveDivider';
import { WaveMark } from '@/components/WaveMark';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import { rooms, sectionIds } from '@/data/business';
import { useLanguage } from '@/hooks/useLanguage';
import { fill, formatLKR } from '@/utils/format';
import { scrollToSection } from '@/utils/scroll';
import { whatsappUrl } from '@/utils/whatsapp';

const lowestPrice = Math.min(...rooms.map((r) => r.pricePerNight));

/** Full-bleed beachfront hero. Bottom-aligned copy keeps the sea + palms visible above it. */
export function Hero() {
  const { t } = useLanguage();

  const onViewRooms = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollToSection(sectionIds.rooms);
  };

  return (
    <section
      id={sectionIds.home}
      aria-labelledby="hero-title"
      data-ambient
      className="hero-stage relative isolate flex min-h-[max(38rem,100svh)] items-end overflow-hidden bg-navy-950 text-white md:min-h-[max(42rem,94svh)]"
    >
      {/* The headline is deliberately NOT animated in: it's the LCP element, so it must paint immediately. */}
      {/* Photo – on narrow portrait screens, keep the beach gate (centre of frame) in view. */}
      {/* Wrapper carries the scroll parallax; the <img> keeps its own load-in zoom. */}
      <div className="hero-parallax absolute inset-0 -z-20">
        <Photo
          name="hero"
          priority
          sizes="100vw"
          className="size-full object-[52%_50%] animate-hero-zoom"
        />
        {/* Ambient: warm sunlight drifting through the palms (motion.css). */}
        <div aria-hidden="true" className="sun-light pointer-events-none absolute -inset-[10%]" />
      </div>

      {/* Overlays: bottom fade for copy, side fade on wide screens, gentle top shade for the nav. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(7_21_40/0.92)_0%,rgb(7_21_40/0.62)_32%,rgb(7_21_40/0.12)_62%,rgb(7_21_40/0.3)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 hidden bg-[linear-gradient(to_right,rgb(7_21_40/0.55),transparent_60%)] md:block"
      />

      <Container className="pt-[calc(var(--nav-h)+3rem)] pb-28 sm:pb-32 md:pb-44">
        <div className="hero-copy max-w-3xl">
          <div className="animate-fade-up">
            <RatingBadge />
          </div>

          <p
            className="eyebrow mt-5 text-sea-100 sm:mt-6"
          >
            <WaveMark draw="load" className="h-2.5 w-7" />
            {t.hero.eyebrow}
          </p>

          <h1
            id="hero-title"
            className="mt-4 text-display font-medium text-white text-shadow-soft ta:text-[clamp(1.5rem,0.95rem+2.6vw,3.25rem)] ta:leading-[1.32]"
          >
            {t.hero.titleBefore}
            <em className="font-normal text-sand-100 italic ta:font-bold ta:not-italic">{t.hero.titleEm}</em>
            {t.hero.titleAfter}
          </h1>

          <p className="mt-5 max-w-xl text-lead text-white/88 max-sm:ta:text-base">
            {t.hero.subtitle}
          </p>

          <div className="mt-8 flex flex-col gap-3 animate-fade-up [animation-delay:120ms] sm:flex-row sm:flex-wrap sm:items-center">
            <Button
              href={whatsappUrl(t.whatsapp.general)}
              external
              variant="whatsapp"
              size="lg"
              icon={WhatsAppIcon}
            >
              {t.nav.bookNow}
            </Button>
            <Button
              href={`#${sectionIds.rooms}`}
              onClick={onViewRooms}
              variant="glass"
              size="lg"
              icon={ArrowDown}
              iconPosition="end"
            >
              {t.hero.viewRooms}
            </Button>
          </div>

          <p className="mt-5 text-sm text-white/75 animate-fade-up [animation-delay:200ms] sm:text-base">
            {fill(t.hero.priceFrom, { price: formatLKR(lowestPrice) })}
          </p>
        </div>
      </Container>

      <WaveDivider overlay from="bg-transparent" to="text-white" />
    </section>
  );
}
