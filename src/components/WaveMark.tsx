import { cn } from '@/utils/format';

/** Small hand-drawn wave stroke – the brand's recurring motif (eyebrows, logo accents). */
export function WaveMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 10"
      fill="none"
      aria-hidden="true"
      className={cn('shrink-0', className)}
      preserveAspectRatio="none"
    >
      <path
        d="M1 5.5c2.2-3 4.4-3 6.6 0s4.4 3 6.6 0 4.4-3 6.6 0 4.4 3 6.2 0"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}
