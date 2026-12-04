import { useEffect } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { WaveDivider } from './components/WaveDivider';
import { WhatsAppButton } from './components/WhatsAppButton';
import { useAmbientMotion } from './hooks/useAmbientMotion';
import { useLanguage } from './hooks/useLanguage';
import { BookingCTA } from './sections/BookingCTA';
import { CheckInOut } from './sections/CheckInOut';
import { Facilities } from './sections/Facilities';
import { GallerySection } from './sections/GallerySection';
import { Hero } from './sections/Hero';
import { Highlights } from './sections/Highlights';
import { Location } from './sections/Location';
import { PerfectFor } from './sections/PerfectFor';
import { Rooms } from './sections/Rooms';

/**
 * Page composition, in the order set by the brief:
 * Navbar → Hero → Highlights → Rooms → Facilities → PerfectFor →
 * CheckInOut → Gallery → Location → BookingCTA → Footer.
 */
export function App() {
  const { t } = useLanguage();
  useAmbientMotion();

  // Pre-rendered markup has been hydrated / replaced – drop the marker that hides it for Tamil visitors.
  useEffect(() => document.getElementById('root')?.removeAttribute('data-ssr'), []);

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[100] rounded-full bg-navy-900 px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {t.common.skipToContent}
      </a>

      <Navbar />

      <main id="main" tabIndex={-1}>
        <Hero />
        <Highlights />
        <WaveDivider from="bg-white" to="text-sand-50" />
        <Rooms />
        <WaveDivider from="bg-sand-50" to="text-white" flip />
        <Facilities />
        <WaveDivider from="bg-white" to="text-sand-50" />
        <PerfectFor />
        <WaveDivider from="bg-sand-50" to="text-white" flip />
        <CheckInOut />
        <WaveDivider from="bg-white" to="text-navy-900" />
        <GallerySection />
        <WaveDivider from="bg-navy-900" to="text-white" flip />
        <Location />
        <WaveDivider from="bg-white" to="text-sea-700" />
        <BookingCTA />
      </main>

      <WaveDivider from="bg-sea-700" to="text-navy-950" flip />
      <Footer />
      <WhatsAppButton />
    </>
  );
}
