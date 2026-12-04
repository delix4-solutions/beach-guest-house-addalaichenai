import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';
import { Menu } from 'lucide-react';
import { navItems } from '@/data/navigation';
import { sectionIds } from '@/data/business';
import { useLanguage } from '@/hooks/useLanguage';
import { useScrolled, useScrollSpy } from '@/hooks/useScrollSpy';
import { cn } from '@/utils/format';
import { scrollToSection } from '@/utils/scroll';
import { whatsappUrl } from '@/utils/whatsapp';
import { Button } from './Button';
import { Container } from './Container';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Logo } from './Logo';
import { MobileMenu } from './MobileMenu';
import { WhatsAppIcon } from './WhatsAppIcon';

const MENU_ID = 'mobile-menu';

/**
 * Sticky header. Transparent over the hero photo, turning into a frosted
 * white bar once the page scrolls. Desktop links from `lg`, drawer below.
 */
export function Navbar() {
  const { t, lang } = useLanguage();
  const scrolled = useScrolled(24);
  const active = useScrollSpy(sectionIds.home);
  const [menuOpen, setMenuOpen] = useState(false);
  const pendingTarget = useRef<string | null>(null);

  const solid = scrolled;
  const tone = solid ? 'dark' : 'light';

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  // Scroll only after the drawer has released its scroll lock + focus trap.
  useEffect(() => {
    if (!menuOpen && pendingTarget.current) {
      const id = pendingTarget.current;
      pendingTarget.current = null;
      scrollToSection(id);
    }
  }, [menuOpen]);

  const navigateFromMenu = useCallback((id: string) => {
    pendingTarget.current = id;
    setMenuOpen(false);
  }, []);

  const onDesktopLink = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    scrollToSection(id);
  };

  // Close the drawer if the viewport grows into the desktop layout.
  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${lang === 'ta' ? 1280 : 1024}px)`);
    const onChange = () => mq.matches && setMenuOpen(false);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [lang]);

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ease-soft',
          solid
            ? 'bg-white/90 shadow-[0_1px_0_rgb(11_31_58/0.06),0_10px_30px_-18px_rgb(11_31_58/0.35)] backdrop-blur-lg'
            : 'bg-gradient-to-b from-navy-950/55 via-navy-950/20 to-transparent',
        )}
      >
        <Container className="flex h-(--nav-h) items-center justify-between gap-1.5 min-[400px]:gap-2 sm:gap-3">
          <Logo tone={tone} />

          {/* Tamil labels are longer, so the full desktop nav starts at xl in Tamil. */}
          <nav aria-label={t.a11y.mainNav} className="hidden lg:block ta:lg:hidden ta:xl:block">
            <ul className="flex items-center gap-0.5 xl:gap-1">
              {navItems.map((item) => {
                const isActive = active === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => onDesktopLink(e, item.id)}
                      aria-current={isActive ? 'true' : undefined}
                      className={cn(
                        'relative inline-flex min-h-11 items-center rounded-full px-3 text-[0.9375rem] font-medium whitespace-nowrap transition-colors duration-300 xl:px-4',
                        'after:absolute after:inset-x-3 after:bottom-1.5 after:h-0.5 after:origin-center after:rounded-full after:transition-transform after:duration-300 after:ease-soft xl:after:inset-x-4',
                        isActive ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-50',
                        solid
                          ? cn('after:bg-sea-600', isActive ? 'text-navy-900' : 'text-ink/75 hover:text-navy-900')
                          : cn('after:bg-white', isActive ? 'text-white' : 'text-white/80 hover:text-white'),
                      )}
                    >
                      {item.label(t)}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-3">
            <LanguageSwitcher tone={tone} />

            <Button
              href={whatsappUrl(t.whatsapp.general)}
              external
              variant="whatsapp"
              icon={WhatsAppIcon}
              className="min-h-11! px-5! shadow-none! max-lg:hidden!"
            >
              <span className="whitespace-nowrap xl:hidden ta:xl:inline ta:2xl:hidden">{t.nav.bookShort}</span>
              <span className="hidden whitespace-nowrap xl:inline ta:xl:hidden ta:2xl:inline">
                {t.nav.bookNow}
              </span>
            </Button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls={MENU_ID}
              aria-label={t.a11y.openMenu}
              className={cn(
                'inline-grid size-11 shrink-0 place-items-center rounded-full ring-1 transition-colors duration-300 lg:hidden ta:lg:inline-grid ta:xl:hidden',
                solid
                  ? 'bg-white text-navy-900 ring-line hover:bg-mist'
                  : 'bg-white/10 text-white ring-white/30 backdrop-blur-md hover:bg-white/20',
              )}
            >
              <Menu className="size-5" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </Container>

        {/* Thin tide line tracking reading progress – only on the solid bar (motion.css). */}
        <span
          aria-hidden="true"
          className={cn(
            'scroll-progress pointer-events-none absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-sea-600 via-sea-300 to-ocean-600 transition-opacity duration-500',
            solid ? 'opacity-100' : 'opacity-0',
          )}
        />
      </header>

      <MobileMenu
        id={MENU_ID}
        open={menuOpen}
        active={active}
        onClose={closeMenu}
        onNavigate={navigateFromMenu}
      />
    </>
  );
}
