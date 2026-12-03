import type { LucideIcon } from 'lucide-react';
import { cn } from '@/utils/format';

export type IconBadgeTone = 'sea' | 'ocean' | 'sand' | 'onDark';

const tones: Record<IconBadgeTone, string> = {
  sea: 'bg-sea-50 text-sea-700 ring-sea-100',
  ocean: 'bg-ocean-50 text-ocean-700 ring-ocean-100',
  sand: 'bg-sand-100 text-navy-800 ring-sand-200',
  onDark: 'bg-white/10 text-white ring-white/20',
};

interface IconBadgeProps {
  icon: LucideIcon;
  tone?: IconBadgeTone;
  size?: 'md' | 'lg';
  className?: string;
}

/** Consistent icon container: one size scale, one stroke weight across the site. */
export function IconBadge({ icon: Icon, tone = 'sea', size = 'md', className }: IconBadgeProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-grid shrink-0 place-items-center ring-1 ring-inset',
        size === 'md' ? 'size-12 rounded-2xl' : 'size-14 rounded-[1.125rem]',
        tones[tone],
        className,
      )}
    >
      <Icon className={size === 'md' ? 'size-6' : 'size-7'} strokeWidth={1.75} />
    </span>
  );
}
