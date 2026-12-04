import { Check, type LucideIcon } from 'lucide-react';
import type { ImageName } from '@/data/images';
import { cn } from '@/utils/format';
import { Button } from './Button';
import { IconBadge, type IconBadgeTone } from './IconBadge';
import { Photo } from './Photo';
import { WhatsAppIcon } from './WhatsAppIcon';

export type FacilityTone = 'sand' | 'ocean' | 'sea' | 'navy';

const surfaces: Record<FacilityTone, { card: string; badge: IconBadgeTone; check: string; text: string }> = {
  sand: { card: 'bg-sand-100/70 ring-sand-200', badge: 'sand', check: 'text-sea-700', text: 'text-ink' },
  ocean: { card: 'bg-ocean-50 ring-ocean-100', badge: 'ocean', check: 'text-ocean-700', text: 'text-ink' },
  sea: { card: 'bg-sea-50 ring-sea-100', badge: 'sea', check: 'text-sea-700', text: 'text-ink' },
  navy: { card: 'bg-navy-900 ring-navy-800', badge: 'onDark', check: 'text-sea-300', text: 'text-white/90' },
};

interface FacilityCardProps {
  icon: LucideIcon;
  title: string;
  items: readonly string[];
  tone: FacilityTone;
  /** Photo shown at the foot of the card; omit for the decorative wave panel. */
  image?: ImageName;
  imagePosition?: string;
  /** Optional WhatsApp enquiry button shown at the foot of the card. */
  action?: { href: string; label: string };
}

export function FacilityCard({ icon, title, items, tone, image, imagePosition, action }: FacilityCardProps) {
  const s = surfaces[tone];
  const dark = tone === 'navy';

  return (
    <article className={cn('flex h-full flex-col rounded-card p-6 ring-1 ring-inset sm:p-8', s.card)}>
      <div className="flex items-center gap-4">
        <IconBadge icon={icon} tone={s.badge} size="lg" />
        <h3 className={cn('text-h3 font-medium ta:text-lg', dark && 'text-white')}>{title}</h3>
      </div>

      <ul className="mt-6 space-y-3">
        {items.map((item) => (
          <li key={item} className={cn('flex items-start gap-3', s.text)}>
            <Check className={cn('mt-[0.3em] size-[1.125rem] shrink-0', s.check)} strokeWidth={2.25} aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-7">
        {/* A card with an action button uses a slightly shorter media panel so it stays level with its neighbour. */}
        <div className={cn('relative overflow-clip rounded-media', action ? 'aspect-[21/9]' : 'aspect-[16/9]')}>
          {image ? (
            <Photo
              name={image}
              sizes="(min-width: 1024px) 560px, (min-width: 768px) 45vw, 100vw"
              className={cn('media-settle size-full', imagePosition)}
            />
          ) : (
            <WavePanel />
          )}
        </div>
        {action && (
          <Button href={action.href} external variant="whatsapp" icon={WhatsAppIcon} fullWidth className="mt-5">
            {action.label}
            <span className="sr-only"> – {title}</span>
          </Button>
        )}
      </div>
    </article>
  );
}

/** Decorative layered waves – used where no photograph is claimed. */
function WavePanel() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 180"
      preserveAspectRatio="xMidYMid slice"
      className="size-full bg-navy-800"
    >
      <defs>
        <linearGradient id="wp-glow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5eead4" stopOpacity="0.22" />
          <stop offset="1" stopColor="#2563eb" stopOpacity="0.12" />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill="url(#wp-glow)" />
      <circle cx="252" cy="52" r="22" fill="#f5ebdd" opacity="0.85" />
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={i}
          d={`M-10 ${92 + i * 20} c26-14 52-14 78 0s52 14 78 0 52-14 78 0 52 14 78 0 52-14 78 0`}
          fill="none"
          stroke={i % 2 ? '#f5ebdd' : '#5eead4'}
          strokeOpacity={0.55 - i * 0.08}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}
