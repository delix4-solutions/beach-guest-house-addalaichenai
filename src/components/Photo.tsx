import { ImageIcon } from 'lucide-react';
import { altFor, getImage, type ImageName } from '@/data/images';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/utils/format';

interface PhotoProps {
  name: ImageName;
  /** `sizes` attribute – how wide the image renders, e.g. "(min-width: 1024px) 50vw, 100vw". */
  sizes: string;
  /** Applied to the <img> (or placeholder). Include sizing + object-position here. */
  className?: string;
  /** Above-the-fold image: eager + high fetch priority. Everything else lazy-loads. */
  priority?: boolean;
  /** Override the default alt text from the translations. */
  alt?: string;
  /** `cover` crops to fill (default); `contain` shows the whole photo (lightbox). */
  fit?: 'cover' | 'contain';
}

/**
 * Responsive photograph: WebP srcset with a JPEG fallback, intrinsic width/height
 * to prevent layout shift, lazy by default. When the owner's photo hasn't been
 * supplied yet, renders a neutral placeholder that is clearly labelled as such.
 */
export function Photo({ name, sizes, className, priority, alt, fit = 'cover' }: PhotoProps) {
  const { t } = useLanguage();
  const img = getImage(name);
  const altText = alt ?? altFor(t, name);

  if (!img.available) {
    return (
      <div
        role="img"
        aria-label={t.alt.placeholder}
        className={cn('media-placeholder grid place-items-center text-center text-navy-800/70', className)}
      >
        <span className="flex flex-col items-center gap-2 p-4 text-sm">
          <ImageIcon className="size-7 text-navy-800/40" strokeWidth={1.5} aria-hidden="true" />
          <span className="font-medium">{t.alt.placeholder}</span>
          <code className="text-xs text-navy-800/50">{name}.jpg</code>
        </span>
      </div>
    );
  }

  return (
    <picture className="contents">
      <source type="image/webp" srcSet={img.srcSet} sizes={sizes} />
      <img
        src={img.src}
        width={img.width}
        height={img.height}
        alt={altText}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        className={cn(fit === 'cover' ? 'object-cover' : 'object-contain', className)}
      />
    </picture>
  );
}
