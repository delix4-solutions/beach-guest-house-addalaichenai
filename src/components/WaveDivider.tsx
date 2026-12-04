import { cn } from '@/utils/format';

interface WaveDividerProps {
  /** Background of the section above, e.g. `bg-white`. */
  from?: string;
  /** Text colour = fill of the section below, e.g. `text-sand-50`. */
  to?: string;
  /** Mirror horizontally so consecutive dividers don't repeat. */
  flip?: boolean;
  /** Pin to the bottom edge of the parent (e.g. over a hero photo) instead of sitting in the flow. */
  overlay?: boolean;
  className?: string;
}

/** Delicate two-layer wave separating two sections. Purely decorative; the back layer swells like a slow tide. */
export function WaveDivider({ from = 'bg-white', to = 'text-sand-50', flip, overlay, className }: WaveDividerProps) {
  return (
    <div
      aria-hidden="true"
      data-ambient
      className={cn(
        'leading-none',
        overlay ? 'pointer-events-none absolute inset-x-0 -bottom-px' : 'relative -my-px',
        from,
        to,
        className,
      )}
    >
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className={cn('block h-8 w-full sm:h-12 md:h-16', flip && '-scale-x-100')}
      >
        <path
          fill="currentColor"
          opacity="0.3"
          className="tide-swell"
          d="M0 58c180-26 420-38 660-14s480 36 780 4v32H0Z"
        />
        <path fill="currentColor" d="M0 44c240 34 480 40 720 12S1200 6 1440 30v50H0Z" />
      </svg>
    </div>
  );
}
