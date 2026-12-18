# Transport & Tours Kenya — Architecture & Design

## Chosen direction
**Design movement:** editorial safari modernism — the confidence of a premium travel journal fused with the pacing and materiality of a contemporary infrastructure brand.

## Core principles
- Let Kenya do the visual work: warm light, wide horizons, city energy, and coast-to-savannah contrast.
- Use large, declarative type and quiet, precise supporting copy.
- Make every transition feel like one continuous journey, not a set of disconnected cards.
- Keep motion useful and lightweight: opacity, transform, and scroll progress only; no scroll hijacking.

## Color philosophy
A warm mineral canvas (#f2efe8) gives the page a tactile editorial base. Charcoal ink carries the information hierarchy. The signature accent is **Kilimanjaro coral** (#ef6b4a), a recognisable sunset tone used sparingly for actions and navigation markers. Deep forest and midnight overlays keep photography legible without generic gradients.

## Layout paradigm
A route-based editorial layout: full-width visual chapters are stitched together by a thin route line, numbered waypoints, and shared edge gutters. Horizontal showcases become “route legs” on desktop and stack into readable cards on mobile.

## Signature elements
1. A fixed, minimal “TTK” wordmark with a coral route dot.
2. Small uppercase route markers and oversized chapter numbers.
3. Seamless warm-to-charcoal gradient handoffs between visual chapters.

## Interaction philosophy
Interactions are calm, reversible, and informative. Navigation anchors scroll to chapters, tour/service items expand with native buttons, and hover states reveal the next step without hiding content. Reduced-motion users get the same hierarchy with no parallax or stagger.

## Animation
Use CSS intersection reveals with transform/opacity, a slow hero scale on capable devices, and a single horizontal scroll rail. Respect `prefers-reduced-motion`; never animate large images continuously on mobile or low-power devices.

## Typography system
- Display: `Arial Narrow`, `Helvetica Neue`, Arial, sans-serif; tight tracking, weight 800–900.
- Body: Inter system stack; 15–18px with generous line-height.
- Meta: IBM Plex Mono fallback; uppercase, letter-spaced, for waypoints and labels.

## Brand essence
**Positioning:** trusted movement across Kenya for people who want the journey handled with intelligence and care.
Personality: assured, warm, exacting.

## Brand voice
Headlines sound like confident invitations: “Go further. We’ll handle the road.”
Microcopy is specific: “Airport pickup, made quiet.” / “Tell us where Kenya starts for you.”

## Wordmark & logo
A compact `TTK` monogram set in a custom three-line lockup, paired with a coral route dot. The full name appears in the footer and metadata, not in the primary header lockup.

## CMS-ready architecture
The first visual release keeps content in typed arrays, but the database schema introduces content tables for tours, vehicles, destinations, testimonials, and media. The next CMS milestone can wire these into protected tRPC procedures and a staff dashboard without changing the public page structure.

## Performance budget
- Local, stable image assets with `loading="lazy"` except the hero.
- No autoplay video until a CMS-provided compressed MP4/WebM is supplied; current hero uses a responsive image with an optional video slot.
- CSS-first motion, no large client libraries added for the initial experience.
- Semantic sections, route manifest, descriptive alt text, and metadata in the initial HTML.
