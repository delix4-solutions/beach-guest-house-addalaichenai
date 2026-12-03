/**
 * Build-time SEO: injects URL-dependent meta tags + LodgingBusiness JSON-LD into
 * index.html, and emits robots.txt / sitemap.xml.
 *
 * Site URL: set SITE_URL (e.g. https://beachguesthouse.lk). On Vercel it falls back
 * to the project's production domain automatically. Without a URL, tags that
 * require an absolute address (canonical, og:url, og:image, sitemap) are omitted
 * rather than pointing at a made-up domain.
 *
 * Indexing: OFF by default (demo). The page gets <meta name="robots" content="noindex, nofollow">
 * and no sitemap until ALLOW_INDEXING=true is set for the approved, live site.
 *
 * DATA RULE: only verified facts from src/data/business.ts. No coordinates,
 * postal address, e-mail, opening hours or third-party ratings.
 */
import type { Plugin } from 'vite';
import { business, rooms } from './src/data/business';

export const META = {
  title: 'Beach Guest House Addalaichenai | Beachfront Stay in Sri Lanka',
  description:
    'Enjoy a peaceful beachfront stay at Beach Guest House, Addalaichenai. Explore sea-view rooms, facilities and room prices, and contact us directly through WhatsApp.',
  ogImage: '/images/og-image.jpg',
  ogImageAlt: 'Tiled garden patio lined with coconut palms, opening onto the beach at Beach Guest House, Addalaichenai',
};

export function indexingAllowed(env: NodeJS.ProcessEnv = process.env): boolean {
  return env.ALLOW_INDEXING === 'true';
}

/** Public demo address. Override with SITE_URL once a custom domain is live. */
export const DEFAULT_SITE_URL = 'https://beachguesthouse-addalaichenai.netlify.app';

/**
 * Absolute site URL for canonical / og:url / og:image (WhatsApp & Facebook link
 * previews need absolute URLs). Order: explicit SITE_URL → Netlify's build-time
 * URL (main address; becomes the custom domain once one is set) → Vercel's
 * production domain → the demo default above (also covers drag-and-drop deploys).
 */
export function resolveSiteUrl(env: NodeJS.ProcessEnv = process.env): string {
  const raw =
    env.SITE_URL ||
    (env.NETLIFY === 'true' && env.URL ? env.URL : undefined) ||
    (env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}` : undefined) ||
    DEFAULT_SITE_URL;
  return raw.replace(/\/+$/, '');
}

const roomNames = { ac: 'AC Room', nonac: 'Non-AC Room' } as const;
const roomFeatures = ['Sea view', 'Private balcony', 'Attached bathroom'];
const amenities = [
  'Sea view from every room',
  'Private balcony',
  'Attached bathroom',
  'Beachfront',
  'Fully equipped kitchen',
  'Private parking',
  'Barbecue facilities',
  "Kids' play area",
  'Function and event areas',
];

export function buildJsonLd(siteUrl?: string): Record<string, unknown> {
  const prices = rooms.map((r) => r.pricePerNight);
  const fmt = (n: number) => `Rs. ${n.toLocaleString('en-LK')}`;

  const ld: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'LodgingBusiness',
    name: business.name,
    description: META.description,
    telephone: business.phoneHref.replace('tel:', ''),
    address: {
      '@type': 'PostalAddress',
      addressLocality: business.locality,
      addressRegion: business.province,
      addressCountry: business.countryCode,
    },
    hasMap: business.mapsUrl,
    checkinTime: business.checkIn.from,
    checkoutTime: business.checkOut.to,
    priceRange: `${fmt(Math.min(...prices))} – ${fmt(Math.max(...prices))}`,
    amenityFeature: amenities.map((name) => ({ '@type': 'LocationFeatureSpecification', name, value: true })),
    makesOffer: rooms.map((room) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'HotelRoom',
        name: roomNames[room.id],
        amenityFeature: roomFeatures.map((name) => ({ '@type': 'LocationFeatureSpecification', name, value: true })),
      },
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: room.pricePerNight,
        priceCurrency: 'LKR',
        unitText: 'per night',
      },
    })),
  };

  if (siteUrl) {
    ld['@id'] = `${siteUrl}/#lodging`;
    ld.url = `${siteUrl}/`;
    ld.image = `${siteUrl}${META.ogImage}`;
  }
  return ld;
}

/** `</script>`-safe JSON for inline embedding. */
const safeJson = (value: unknown) => JSON.stringify(value, null, 2).replace(/</g, '\\u003c');

export function seoPlugin(): Plugin {
  const siteUrl = resolveSiteUrl();
  const allowIndexing = indexingAllowed();
  let isSsrBuild = false;

  return {
    name: 'bgh-seo',
    configResolved(config) {
      isSsrBuild = Boolean(config.build.ssr);
    },
    transformIndexHtml(html) {
      const urlTags = siteUrl
        ? [
            `<link rel="canonical" href="${siteUrl}/" />`,
            `<meta property="og:url" content="${siteUrl}/" />`,
            `<meta property="og:image" content="${siteUrl}${META.ogImage}" />`,
            `<meta property="og:image:width" content="1200" />`,
            `<meta property="og:image:height" content="630" />`,
            `<meta property="og:image:alt" content="${META.ogImageAlt}" />`,
            `<meta name="twitter:image" content="${siteUrl}${META.ogImage}" />`,
          ].join('\n    ')
        : '<!-- SEO: set SITE_URL to emit canonical, og:url and og:image (absolute URLs required). -->';

      const jsonLd = `<script type="application/ld+json">\n${safeJson(buildJsonLd(siteUrl))}\n    </script>`;
      return html
        .replaceAll('%META_TITLE%', META.title)
        .replaceAll('%META_DESCRIPTION%', META.description)
        .replaceAll('%WHATSAPP_NUMBER%', business.whatsappNumber)
        .replace(
          '<!-- %SEO_ROBOTS% -->',
          allowIndexing
            ? '<meta name="robots" content="index, follow" />'
            : '<!-- Demo: hidden from search engines until ALLOW_INDEXING=true -->\n    <meta name="robots" content="noindex, nofollow" />',
        )
        .replace('<!-- %SEO_URL_TAGS% -->', urlTags)
        .replace('<!-- %SEO_JSON_LD% -->', jsonLd);
    },
    generateBundle() {
      if (isSsrBuild) return;
      // Crawling stays allowed so search engines can read the page's noindex tag.
      const withSitemap = Boolean(siteUrl) && allowIndexing;
      const robots = ['User-agent: *', 'Allow: /', ...(withSitemap ? ['', `Sitemap: ${siteUrl}/sitemap.xml`] : [])].join('\n');
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots + '\n' });
      if (withSitemap) {
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source:
            '<?xml version="1.0" encoding="UTF-8"?>\n' +
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
            `  <url><loc>${siteUrl}/</loc></url>\n` +
            '</urlset>\n',
        });
      }
    },
  };
}
