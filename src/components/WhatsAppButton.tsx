import { useLanguage } from '@/hooks/useLanguage';
import { externalLinkProps, whatsappUrl } from '@/utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

/**
 * Floating WhatsApp shortcut (general booking message). Sits 80px above the
 * bottom edge (plus the safe area) so hosting badges/toolbars – e.g. Netlify's –
 * can't cover it; a tooltip label appears on hover/focus for pointer devices.
 */
export function WhatsAppButton() {
  const { t } = useLanguage();

  return (
    <a
      href={whatsappUrl(t.whatsapp.general)}
      {...externalLinkProps}
      aria-label={`${t.floating.label} (${t.common.opensInNewTab})`}
      className="group fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[calc(5rem+env(safe-area-inset-bottom))] z-40 inline-grid size-14 animate-fade-up place-items-center rounded-full bg-whatsapp text-navy-950 shadow-glow-whatsapp ring-4 ring-white/70 transition-[transform,background-color] duration-300 ease-soft [animation-delay:600ms] hover:scale-105 hover:bg-whatsapp-600 sm:right-6 sm:size-16"
    >
      <span
        aria-hidden="true"
        data-inview="true"
        className="cta-pulse pointer-events-none absolute inset-0 rounded-full border-2 border-whatsapp [animation-delay:2.2s]!"
      />
      <WhatsAppIcon className="size-7 sm:size-8" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-full mr-3 hidden translate-x-1 rounded-full bg-navy-900 px-4 py-2 text-sm font-semibold whitespace-nowrap text-white opacity-0 shadow-lift transition-[opacity,transform] duration-300 ease-soft group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 sm:block"
      >
        {t.floating.label}
      </span>
    </a>
  );
}
