import { Star } from 'lucide-react';
import { business } from '@/data/business';
import { useLanguage } from '@/hooks/useLanguage';
import { cn, fill } from '@/utils/format';
import { externalLinkProps } from '@/utils/whatsapp';

function Stars({ value }: { value: number }) {
  const pct = `${(value / 5) * 100}%`;
  const row = (filled: boolean) =>
    Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        aria-hidden="true"
        strokeWidth={1.5}
        className={cn('size-4 shrink-0', filled ? 'fill-amber-400 text-amber-400' : 'text-white/45')}
      />
    ));
  return (
    <span className="relative inline-flex" aria-hidden="true">
      <span className="inline-flex gap-0.5">{row(false)}</span>
      <span className="absolute inset-y-0 left-0 inline-flex gap-0.5 overflow-hidden" style={{ width: pct }}>
        {row(true)}
      </span>
    </span>
  );
}

/** Verified Google rating (4.2 ★, 89 reviews). Links to the Maps listing so visitors can check it. */
export function RatingBadge({ className }: { className?: string }) {
  const { t } = useLanguage();
  const { rating, reviewCount } = business.google;

  return (
    <a
      href={business.mapsUrl}
      {...externalLinkProps}
      className={cn(
        'inline-flex min-h-11 flex-wrap items-center gap-x-2.5 gap-y-1 rounded-full bg-white/12 px-4 py-2 text-sm text-white ring-1 ring-white/25 backdrop-blur-md',
        'transition-colors duration-300 hover:bg-white/20',
        className,
      )}
    >
      <span className="text-base font-semibold">
        {rating.toFixed(1)}
        <span className="sr-only">{t.hero.outOf5}</span>
      </span>
      <Stars value={rating} />
      <span className="text-white/85">
        {t.hero.ratingOnGoogle} · {fill(t.hero.reviews, { count: reviewCount })}
      </span>
      <span className="sr-only"> ({t.common.opensInNewTab})</span>
    </a>
  );
}
