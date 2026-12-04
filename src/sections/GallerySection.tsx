import { Gallery } from '@/components/Gallery';
import { Section } from '@/components/Section';
import { SectionHeading } from '@/components/SectionHeading';
import { sectionIds } from '@/data/business';
import { galleryItems } from '@/data/gallery';
import { useLanguage } from '@/hooks/useLanguage';

export function GallerySection() {
  const { t } = useLanguage();

  return (
    <Section id={sectionIds.gallery} labelledBy="gallery-title" tone="navy" className="isolate overflow-clip" ambient>
      {/* Ambient: a soft sea glow drifting behind the photographs. */}
      <div
        aria-hidden="true"
        className="sea-glow pointer-events-none absolute inset-x-0 top-0 -z-10 h-[40rem] bg-[radial-gradient(45%_55%_at_20%_20%,rgb(94_234_212/0.14),transparent_70%),radial-gradient(40%_50%_at_85%_35%,rgb(37_99_235/0.16),transparent_70%)]"
      />
      <SectionHeading
        id="gallery-title"
        tone="dark"
        eyebrow={t.gallery.eyebrow}
        title={t.gallery.title}
        description={t.gallery.description}
      />
      <div className="mt-12 md:mt-16">
        <Gallery items={galleryItems} />
      </div>
    </Section>
  );
}
