import { ExternalLink, MapPin, Phone, Star } from 'lucide-react';
import { Button } from '@/components/Button';
import { Section } from '@/components/Section';
import { SectionHeading } from '@/components/SectionHeading';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import { business, mapsEmbedUrl, sectionIds } from '@/data/business';
import { useLanguage } from '@/hooks/useLanguage';
import { fill } from '@/utils/format';
import { externalLinkProps, whatsappUrl } from '@/utils/whatsapp';

export function Location() {
  const { t, lang } = useLanguage();
  const l = t.location;

  return (
    <Section id={sectionIds.location} labelledBy="location-title" tone="white">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
        <div>
          <SectionHeading id="location-title" eyebrow={l.eyebrow} title={l.title} align="start" />

          <address data-reveal className="mt-8 not-italic">
            <ul className="card divide-y divide-line">
              <li className="flex gap-4 p-5 sm:p-6">
                <span
                  aria-hidden="true"
                  className="inline-grid size-11 shrink-0 place-items-center rounded-xl bg-sea-50 text-sea-700"
                >
                  <MapPin className="size-5" strokeWidth={1.75} />
                </span>
                <div>
                  <p className="font-semibold text-navy-900">
                    <span className="sr-only">{l.addressLabel}: </span>
                    {l.name}
                  </p>
                  <p className="mt-0.5 text-muted-strong">{l.address}</p>
                </div>
              </li>
              <li className="flex items-center gap-4 p-5 sm:p-6">
                <span
                  aria-hidden="true"
                  className="inline-grid size-11 shrink-0 place-items-center rounded-xl bg-ocean-50 text-ocean-700"
                >
                  <Phone className="size-5" strokeWidth={1.75} />
                </span>
                <div>
                  <p className="text-sm text-muted-strong">{l.phoneLabel}</p>
                  <p>
                    <a
                      href={business.phoneHref}
                      lang="en"
                      className="inline-flex min-h-11 items-center font-semibold text-navy-900 underline decoration-line underline-offset-4 hover:decoration-ocean-600"
                    >
                      {business.phoneDisplay}
                    </a>
                  </p>
                </div>
              </li>
              <li className="flex items-center gap-4 p-5 sm:p-6">
                <span
                  aria-hidden="true"
                  className="inline-grid size-11 shrink-0 place-items-center rounded-xl bg-amber-50 text-amber-500"
                >
                  <Star className="size-5 fill-current" strokeWidth={1.75} />
                </span>
                <a
                  href={business.mapsUrl}
                  {...externalLinkProps}
                  className="inline-flex min-h-11 flex-wrap items-center gap-x-2 font-semibold text-navy-900 underline decoration-line underline-offset-4 hover:decoration-ocean-600"
                >
                  <span>{business.google.rating.toFixed(1)} ★</span>
                  <span aria-hidden="true">·</span>
                  <span>{fill(t.footer.reviews, { count: business.google.reviewCount })}</span>
                  <span className="sr-only"> ({t.common.opensInNewTab})</span>
                </a>
              </li>
            </ul>
          </address>

          <div data-reveal className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href={business.mapsUrl} external variant="primary" icon={ExternalLink} iconPosition="end">
              {l.openMaps}
            </Button>
            <Button href={whatsappUrl(t.whatsapp.general)} external variant="whatsapp" icon={WhatsAppIcon}>
              {l.whatsapp}
            </Button>
          </div>
        </div>

        {/* Fixed aspect ratio reserves space → no layout shift while the map loads. */}
        <div data-reveal className="relative aspect-[4/3] overflow-hidden rounded-card bg-sand-100 shadow-lift ring-1 ring-line sm:aspect-[16/10] lg:aspect-auto lg:h-[32rem]">
          <iframe
            key={lang}
            src={mapsEmbedUrl(lang)}
            title={l.mapTitle}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="absolute inset-0 size-full border-0"
          />
        </div>
      </div>
    </Section>
  );
}
