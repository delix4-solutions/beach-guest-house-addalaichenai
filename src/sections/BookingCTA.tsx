import { Phone } from 'lucide-react';
import { Button } from '@/components/Button';
import { Container } from '@/components/Container';
import { WaveMark } from '@/components/WaveMark';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import { business, sectionIds } from '@/data/business';
import { useLanguage } from '@/hooks/useLanguage';
import { whatsappUrl } from '@/utils/whatsapp';

/** Conversion band. Solid sea-700 base (AA contrast for white text) with soft light + wave lines. */
export function BookingCTA() {
  const { t } = useLanguage();

  return (
    <section
      id={sectionIds.book}
      aria-labelledby="book-title"
      className="relative isolate overflow-hidden bg-sea-700 py-20 text-white md:py-28"
    >
      {/* Decorative light + waves */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_85%_10%,rgb(37_99_235/0.45),transparent_70%),radial-gradient(50%_70%_at_5%_100%,rgb(94_234_212/0.25),transparent_70%)]"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 -z-10 h-40 w-full text-white md:h-56"
      >
        {[0, 1, 2].map((i) => (
          <path
            key={i}
            d={`M0 ${150 + i * 50} C 240 ${100 + i * 50}, 480 ${200 + i * 50}, 720 ${150 + i * 50} S 1200 ${100 + i * 50}, 1440 ${150 + i * 50}`}
            fill="none"
            stroke="currentColor"
            strokeOpacity={0.14 - i * 0.03}
            strokeWidth="2"
          />
        ))}
      </svg>

      <Container size="narrow" className="text-center">
        <p className="eyebrow justify-center text-sea-100">
          <WaveMark className="h-2.5 w-7" />
          {t.booking.eyebrow}
        </p>
        <h2
          id="book-title"
          className="mt-4 text-h2 font-medium text-white ta:text-[clamp(1.625rem,1.35rem+1.4vw,2.5rem)]"
        >
          {t.booking.title}
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lead text-white/90">{t.booking.text}</p>

        <div className="mt-10 flex justify-center">
          <Button
            href={whatsappUrl(t.whatsapp.general)}
            external
            variant="whatsapp"
            size="lg"
            icon={WhatsAppIcon}
            className="w-full min-h-16! px-10! text-lg! sm:w-auto"
          >
            {t.booking.cta}
          </Button>
        </div>

        <p className="mt-6 flex flex-wrap items-center justify-center gap-x-2 text-white/85">
          <Phone className="size-4" strokeWidth={2} aria-hidden="true" />
          <span>{t.booking.orCall}</span>
          <a
            href={business.phoneHref}
            lang="en"
            className="inline-flex min-h-11 items-center font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
          >
            {business.phoneDisplay}
          </a>
        </p>
      </Container>
    </section>
  );
}
