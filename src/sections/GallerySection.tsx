import { Gallery } from '@/components/Gallery';
import { Section } from '@/components/Section';
import { SectionHeading } from '@/components/SectionHeading';
import { sectionIds } from '@/data/business';
import { galleryItems } from '@/data/gallery';
import { useLanguage } from '@/hooks/useLanguage';

export function GallerySection() {
  const { t } = useLanguage();

  return (
    <Section id={sectionIds.gallery} labelledBy="gallery-title" tone="navy">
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
