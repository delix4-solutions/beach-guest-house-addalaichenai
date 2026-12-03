import { useRef, type MouseEvent } from 'react';
import { MapPin, Phone, X } from 'lucide-react';
import { business } from '@/data/business';
import { navItems } from '@/data/navigation';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { useLanguage } from '@/hooks/useLanguage';
import { useScrollLock } from '@/hooks/useScrollLock';
import { cn } from '@/utils/format';
import { externalLinkProps, whatsappUrl } from '@/utils/whatsapp';
import { Button } from './Button';
import { Logo } from './Logo';
import { WaveDivider } from './WaveDivider';
import { WhatsAppIcon } from './WhatsAppIcon';

interface MobileMenuProps {
  id: string;
  open: boolean;
  active: string;
  onClose: () => void;
  onNavigate: (id: string) => void;
}

/** Slide-in navigation drawer (below `lg`). Modal: focus-trapped, Esc closes, page scroll locked. */
export function MobileMenu({ id, open, active, onClose, onNavigate }: MobileMenuProps) {
  const { t } = useLanguage();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useScrollLock(open);
  useFocusTrap(panelRef, open, onClose, closeRef);

  const onLink = (e: MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    onNavigate(target);
  };

  return (
    <div
      inert={!open}
      className={cn(
        'fixed inset-0 z-[60] lg:hidden ta:lg:block ta:xl:hidden',
        // Visible instantly on open (so focus can move in); delayed hide on close so the slide-out plays.
        open ? 'visible' : 'invisible transition-[visibility] duration-500',
      )}
    >
      {/* Backdrop – mouse/touch convenience; keyboard users have Esc + the close button. */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className={cn(
          'absolute inset-0 bg-navy-950/55 backdrop-blur-[2px] transition-opacity duration-500 ease-soft',
          open ? 'opacity-100' : 'opacity-0',
        )}
      />

      <div
        ref={panelRef}
        id={id}
        role="dialog"
        aria-modal="true"
        aria-label={t.a11y.menu}
        tabIndex={-1}
        className={cn(
          'absolute inset-y-0 right-0 flex w-[min(88vw,24rem)] flex-col overflow-y-auto overscroll-contain bg-white shadow-lift',
          'transition-transform duration-500 ease-soft',
          open ? 'translate-x-0' : 'translate-x-full',
        )}
      >
        <div className="flex h-(--nav-h) shrink-0 items-center justify-between gap-3 border-b border-line px-5">
          <Logo tone="dark" showTagline={false} onNavigate={onClose} />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={t.a11y.closeMenu}
            className="inline-grid size-11 shrink-0 place-items-center rounded-full text-navy-900 ring-1 ring-line transition-colors hover:bg-mist"
          >
            <X className="size-5" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <nav aria-label={t.a11y.mobileNav} className="px-5 pt-4 pb-6">
          <ul className="flex flex-col">
            {navItems.map((item, i) => {
              const isActive = active === item.id;
              return (
                <li key={item.id} className="border-b border-line/70 last:border-b-0">
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => onLink(e, item.id)}
                    aria-current={isActive ? 'true' : undefined}
                    className={cn(
                      'group flex min-h-14 items-center gap-4 py-2 font-display text-2xl font-medium transition-colors',
                      'ta:font-tamil ta:text-xl ta:font-semibold',
                      isActive ? 'text-navy-900' : 'text-ink/70 hover:text-navy-900',
                    )}
                    style={{ transitionDelay: open ? `${80 + i * 40}ms` : '0ms' }}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'w-6 font-sans text-xs font-semibold tabular-nums',
                        isActive ? 'text-sea-600' : 'text-muted/70',
                      )}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="flex-1">{item.label(t)}</span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        'size-2 rounded-full bg-sea-600 transition-transform duration-300',
                        isActive ? 'scale-100' : 'scale-0',
                      )}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-auto">
          <div className="space-y-5 px-5 pb-6">
            <Button
              href={whatsappUrl(t.whatsapp.general)}
              external
              variant="whatsapp"
              size="lg"
              icon={WhatsAppIcon}
              fullWidth
            >
              {t.nav.bookNow}
            </Button>

            <p className="eyebrow">{t.nav.contact}</p>

            <ul className="-mt-3 space-y-1 text-base">
              <li>
                <a
                  href={business.phoneHref}
                  className="flex min-h-11 items-center gap-3 rounded-lg text-ink hover:text-ocean-700"
                >
                  <Phone className="size-5 text-sea-700" strokeWidth={1.75} aria-hidden="true" />
                  <span className="sr-only">{t.a11y.callUs}: </span>
                  <span lang="en">{business.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={business.mapsUrl}
                  {...externalLinkProps}
                  className="flex min-h-11 items-center gap-3 rounded-lg text-ink hover:text-ocean-700"
                >
                  <MapPin className="size-5 text-sea-700" strokeWidth={1.75} aria-hidden="true" />
                  <span>{t.common.locationShort}</span>
                  <span className="sr-only"> ({t.common.opensInNewTab})</span>
                </a>
              </li>
            </ul>
          </div>
          <WaveDivider from="bg-white" to="text-sand-100" />
          <div className="h-4 bg-sand-100" />
        </div>
      </div>
    </div>
  );
}
