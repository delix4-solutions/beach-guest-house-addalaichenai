import type { MouseEvent } from 'react';
import { MapPin, Phone, Star } from 'lucide-react';
import { business } from '@/data/business';
import { navItems } from '@/data/navigation';
import { useLanguage } from '@/hooks/useLanguage';
import { fill } from '@/utils/format';
import { scrollToSection } from '@/utils/scroll';
import { externalLinkProps, whatsappUrl } from '@/utils/whatsapp';
import { Container } from './Container';
import { Logo } from './Logo';
import { WhatsAppIcon } from './WhatsAppIcon';

const linkClass =
  'inline-flex min-h-11 items-center gap-3 text-white/80 transition-colors hover:text-white focus-visible:text-white';

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  const onNav = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    scrollToSection(id);
  };

  return (
    <footer className="bg-navy-950 text-white">
      <Container className="grid gap-12 pt-16 pb-10 md:grid-cols-[1.4fr_1fr_1.2fr] md:gap-10 md:pt-20">
        <div className="max-w-sm">
          <Logo tone="light" />
          <p className="mt-5 text-white/70">{t.footer.tagline}</p>
          <p className="mt-4 flex items-start gap-3 text-white/70">
            <MapPin className="mt-[0.3em] size-[1.125rem] shrink-0 text-sea-300" strokeWidth={1.75} aria-hidden="true" />
            <span>{t.footer.address}</span>
          </p>
        </div>

        <nav aria-labelledby="footer-explore">
          <h2 id="footer-explore" className="font-sans text-sm font-semibold tracking-[0.16em] text-sea-300 uppercase ta:tracking-normal ta:normal-case">
            {t.footer.explore}
          </h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 md:grid-cols-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} onClick={(e) => onNav(e, item.id)} className={linkClass}>
                  {item.label(t)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-sans text-sm font-semibold tracking-[0.16em] text-sea-300 uppercase ta:tracking-normal ta:normal-case">
            {t.nav.contact}
          </h2>
          <ul className="mt-4 space-y-1">
            <li>
              <a href={business.phoneHref} className={linkClass}>
                <Phone className="size-5 shrink-0 text-sea-300" strokeWidth={1.75} aria-hidden="true" />
                <span className="sr-only">{t.a11y.callUs}: </span>
                <span lang="en">{business.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a href={whatsappUrl(t.whatsapp.general)} {...externalLinkProps} className={linkClass}>
                <WhatsAppIcon className="size-5 shrink-0 text-whatsapp" />
                <span>{t.footer.whatsapp}</span>
                <span className="sr-only"> ({t.common.opensInNewTab})</span>
              </a>
            </li>
            <li>
              <a href={business.mapsUrl} {...externalLinkProps} className={linkClass}>
                <MapPin className="size-5 shrink-0 text-sea-300" strokeWidth={1.75} aria-hidden="true" />
                <span>{t.footer.maps}</span>
                <span className="sr-only"> ({t.common.opensInNewTab})</span>
              </a>
            </li>
            <li>
              <a href={business.mapsUrl} {...externalLinkProps} className={linkClass}>
                <Star className="size-5 shrink-0 fill-amber-400 text-amber-400" strokeWidth={1.75} aria-hidden="true" />
                <span>
                  {business.google.rating.toFixed(1)} · {fill(t.footer.reviews, { count: business.google.reviewCount })}
                </span>
                <span className="sr-only"> ({t.common.opensInNewTab})</span>
              </a>
            </li>
          </ul>
        </div>
      </Container>

      {/* Extra bottom padding on phones keeps the floating WhatsApp button clear of the credits. */}
      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-6 pb-40 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between sm:pb-6">
          <p suppressHydrationWarning>{fill(t.footer.rights, { year })}</p>
          <p>
            {t.footer.credit}{' '}
            <a
              href={business.credit.url}
              {...externalLinkProps}
              className="font-semibold text-white/85 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
            >
              {business.credit.name}
              <span className="sr-only"> ({t.common.opensInNewTab})</span>
            </a>
          </p>
        </Container>
      </div>
    </footer>
  );
}
