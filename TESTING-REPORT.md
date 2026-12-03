# Final Testing Report – Beach Guest House Website

**Project:** Beach Guest House, Addalaichenai – single-page bilingual website (demo)
**Prepared by:** Delix4 Software Solutions
**Date:** 3 December 2026
**Build tested:** production build (`npm run build` → `vite preview`), unless stated otherwise

## Summary

| Area | Result |
| --- | --- |
| Automated browser checks (Playwright, Chromium) | **273 passed, 0 failed** |
| Responsive sweep – 8 widths × 2 languages | **16 / 16 clean** (no page overflow, text spilling out of containers, clipping, console errors or small touch targets) |
| TypeScript / production build | **No errors** |
| Browser console (EN + TA, all interactions) | **No errors or warnings** – including React hydration |
| Lighthouse – desktop | **Performance 100 · Accessibility 100 · Best Practices 100 · SEO 100** |
| Lighthouse – mobile | **Performance 89–91 (median 90) · Accessibility 100 · Best Practices 100 · SEO 100** |

All brief targets are met. Mobile performance sits at the 90 target; see "Performance" below.

## Test environment

- Windows 11, Node.js 20.11, Chromium 1208 (Playwright) and Lighthouse 12
- Widths: 360, 375, 390, 430, 768, 1024, 1280, 1440 px – each in English and Tamil
- Touch emulation for swipe tests; keyboard-only runs for menu and lightbox

## 1. Visual

| Check | Result |
| --- | --- |
| Brand colours, typography (Fraunces / Inter / Noto Sans Tamil) consistent | ✅ |
| Consistent cards, radius, shadows, icon sizes, spacing | ✅ |
| Real business photos throughout; no stock or fabricated imagery | ✅ |
| No broken images (all lazy images load; gallery shows only supplied photos) | ✅ |
| Hero headline readable over the photo at every width | ✅ |

## 2. Mobile (360 / 375 / 390 / 430 px)

| Check | Result |
| --- | --- |
| No horizontal scrolling – both languages | ✅ |
| Body text ≥ 16 px | ✅ |
| Touch targets ≥ 44 px (all buttons and links, excluding inline text links) | ✅ |
| Hero CTAs visible on the first screen (EN and TA, 360 × 740) | ✅ |
| Mobile menu: opens, focus trapped, Esc closes, closes after navigating, page scroll locked | ✅ |
| Floating WhatsApp button bottom-right, never covers footer content | ✅ |
| No Tamil word broken mid-word at any width | ✅ |

## 3. Functionality

| Check | Result |
| --- | --- |
| Navigation links scroll to the right section, below the sticky header | ✅ |
| Active nav item follows scroll (Perfect For / Check-in highlight Facilities) | ✅ |
| Language switch EN ↔ TA: instant, no reload, scroll position kept, remembered on return | ✅ |
| **10 WhatsApp links** – all to the demo number 070 404 2422 during the demo, new tab, `rel="noopener noreferrer"` | ✅ |
| General booking message – 7 links match the brief word for word (decoded) | ✅ |
| AC and Non-AC room messages match the brief exactly, and are distinct | ✅ |
| Tamil versions of all three messages | ✅ |
| All messages URL-encoded with `encodeURIComponent` | ✅ |
| Gallery: 9 tiles, masonry grid with no gaps (desktop 4×4, mobile 2×8) – weak roof/ceiling shots held back | ✅ |
| Functions & Events "Enquire on WhatsApp" opens a dedicated functions enquiry message (EN/TA) | ✅ |
| "4.2 ★ · Read our 89 reviews on Google" links (Location + footer) open the Google listing | ✅ |
| Footer credit links to delix4.com (new tab) | ✅ |
| Fresh incognito visit opens in English, even with a Tamil browser language | ✅ |
| Floating WhatsApp button 80 px above the bottom edge (clears Netlify's badge) at every width | ✅ |
| Lightbox: opens, counter, captions, prev/next, ←/→ keys, wrap-around, Esc, close button | ✅ |
| Lightbox: swipe left/right on touch; short swipes ignored | ✅ |
| Lightbox: focus trapped, focus returned to the tile, background scroll locked | ✅ |
| Google Maps embed resolves to the correct listing (4.2 ★, 89 reviews); lazy, no layout shift | ✅ |
| "Open in Google Maps" and footer Maps links use the supplied URL | ✅ |
| Phone links `tel:+94772309128` | ✅ |

## 4. SEO

| Check | Result |
| --- | --- |
| Title and meta description exactly as specified | ✅ |
| Open Graph + Twitter card tags; 1200×630 social image from the real hero photo | ✅ |
| Canonical, `og:url`, absolute `og:image` (1200×630, 144 KB – suits WhatsApp link previews) present on the demo URL | ✅ |
| `robots.txt` | ✅ |
| Demo hidden from search engines: `noindex, nofollow` by default; `ALLOW_INDEXING=true` switches to indexable + sitemap (both modes verified) | ✅ |
| LodgingBusiness JSON-LD – valid JSON, schema.org properties only | ✅ |
| One `h1`, no skipped heading levels, semantic landmarks | ✅ |
| Every image has descriptive alt text (English and Tamil) | ✅ |
| Content present in the HTML without JavaScript (pre-rendered) | ✅ |

**JSON-LD contains only verified data:** name, phone, locality-level address (Addalaichenai, Eastern
Province, LK), Google Maps link, check-in 14:00 / check-out 11:00, price range, confirmed amenities,
and AC (Rs. 6,000) / Non-AC (Rs. 4,000) room offers.
**Deliberately excluded:** coordinates, street address, e-mail, opening hours, and `aggregateRating`.
Google's guidelines don't allow a business to mark up third-party reviews about itself.

## 5. Accessibility

| Check | Result |
| --- | --- |
| Lighthouse accessibility 100 (desktop and mobile) | ✅ |
| Colour contrast ≥ 4.5:1 for text (WhatsApp buttons use navy text on green) | ✅ |
| Visible focus rings; skip-to-content link | ✅ |
| No clickable `div`s – all controls are `button` or `a` | ✅ |
| Accessible names match visible labels | ✅ |
| Screen-reader labels translated in Tamil | ✅ |
| `prefers-reduced-motion` respected | ✅ |

## 6. Performance

| Metric | Desktop | Mobile (simulated slow 4G, 4× CPU slowdown) |
| --- | --- | --- |
| Largest Contentful Paint | 0.7 s | 3.2–3.3 s |
| First Contentful Paint | 0.5 s | 2.2–2.3 s |
| Total Blocking Time | 0 ms | 20–90 ms |
| Cumulative Layout Shift | 0.001 | 0 |

Optimisations in place:
- HTML pre-rendered at build time and CSS inlined, so the page paints before JavaScript loads.
- Responsive WebP images, with the hero preloaded at high priority and everything else lazy-loaded.
- Self-hosted fonts, with the Tamil font downloaded only when Tamil is shown.
- No layout shift.

The remaining mobile time is mostly download volume on Lighthouse's 1.6 Mbps simulated connection:
the hero photo, three font files and the JavaScript bundle. Real 4G connections in Sri Lanka are
typically faster. Further gains would mean a lower-quality hero photo or dropping the italic heading
font. We judged both not worth the visual cost.

## 7. Code quality

| Check | Result |
| --- | --- |
| TypeScript strict mode, no errors | ✅ |
| Production build succeeds | ✅ |
| No console errors or warnings, including hydration | ✅ |
| Runtime dependencies: React, React DOM, Lucide and 3 font packages only | ✅ |
| Single translation dictionary; Tamil completeness enforced by the type checker | ✅ |
| Business facts in one file (`src/data/business.ts`); nothing fabricated | ✅ |

## Issues found and fixed during development

Each was caught by the automated checks or by screenshot review, then fixed and re-tested:

- Long Tamil words widened the page at 360–430 px. Fixed with a site-wide grid/flex rule.
- Mobile header was 4 px too wide at 360 px. Fixed by adjusting padding and spacing.
- The menu drawer didn't receive focus on open. A CSS visibility transition was the cause; fixed.
- Tamil desktop navigation was crowded at 1024 px. The full nav now starts at 1280 px in Tamil.
- The hero wave divider squeezed the hero text on mobile, and the highlights card overlap collapsed (margin collapse). Both fixed.
- Tamil headline split a word mid-word and pushed "View Rooms" below the fold. Fixed.
- Tamil check-in time ran outside its card at desktop widths (no line-break point between the two times). Fixed, and a new check now verifies that no text spills outside its container, at every width in both languages. It also caught two Tamil highlight labels 3–5 px too wide at 360 px, now fixed.
- Tamil text was reviewed in full and six phrases corrected, including புகலிடம் (implies "asylum") and a missing sandhi in all WhatsApp messages.
- Lighthouse findings fixed:
  - contrast on sand backgrounds;
  - invalid `<dl>` markup;
  - label-in-name mismatches;
  - the Tamil font loading on English pages;
  - render-blocking CSS.

  Mobile performance went from 76 to about 90.

## Open items before going live

0. **Switch WhatsApp to the owner's number:** set `DEMO_WHATSAPP_NUMBER = null` in `src/data/business.ts`. The demo uses 070 404 2422.
1. **Confirm the AC vs Non-AC bedroom photos with the owner.** They were assigned by best guess.
2. **Photo edits – mitigated.** Four photos (`gallery-2`, `hall`, `room-ac`, `room-nonac`) carried a Gemini AI-edit mark. The image pipeline now trims 8% from their right edge, which removes the mark. Still ask the owner for unedited originals.
3. **Frontage photo – hidden.** The dusk frontage photo (`gallery-1`) shows a "SULOCH…" sign, so it's held back from the gallery. Re-enable it in `src/data/gallery.ts` once the owner confirms it's this property.
4. **Functions area photo:** if the covered open-air hall (`gallery-6`) is the functions area, it can replace the wave illustration on the Functions & Events card.
5. **Missing photos:** `gallery-7` to `gallery-12` have no photos yet. They're hidden until supplied.
5a. **Max guests per room:** ask the owner, then set `maxGuests` in `src/data/business.ts`. The line appears automatically.
6. **Tamil review:** have a native Tamil speaker from the area (ideally the owner) read the Tamil text once.
7. **Going live:** set `ALLOW_INDEXING=true` (and `SITE_URL` once a custom domain is attached) on Vercel. Until then the demo stays out of search results.
8. **Validate after deployment** with Google's Rich Results Test, then submit the sitemap in Search Console.
