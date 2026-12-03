# Sharing and accessibility review

Reviewed November 9, 2026. This is a focused implementation review, not a claim of full WCAG conformance.

## Changes

- Added a shared 1200 x 630 social card, image alternative text, Open Graph and Twitter/X metadata, a canonical homepage URL, and an SVG favicon.
- Added descriptions to the nine main routes and generated research/publication detail pages. Navigation updates the browser title and description metadata. The current hash router still serves a single HTML document: crawlers that do not run JavaScript see the portfolio-wide homepage description and card. Separate search-indexed pages and previews would require a later routing/prerendering change.
- Darkened small dates, labels, badges, and secondary text while retaining the warm color palette.
- Strengthened visible focus outlines and form control borders, enlarged menu, button, and slideshow targets, and added focus scroll margins beneath the sticky header.
- Added Escape dismissal for additional navigation, focus restoration to its summary, and closure when keyboard focus leaves the header. Existing skip navigation, route heading focus, dialog semantics, input labels, accessible status messages, and reduced-motion support are retained.

## Verification

- 799 browser assertions across 39 routes at 1440, 1024, 768, 390, and 320 CSS pixels: current route, heading, description updates, and absence of page-level horizontal overflow.
- Real browser Tab, Enter, Escape, and arrow-key input via Chrome DevTools Protocol, including skip navigation, desktop additional navigation, mobile menu, route focus, slideshow keyboard changes, and paused autoplay after manual interaction.
- Reduced-motion checks confirmed news animation is disabled and slideshow autoplay controls are hidden.
- Evaluated 4,155 visible text instances across routes at desktop and mobile widths against computed solid backgrounds. The final check found no text contrast failures at the 4.5:1 normal-text / 3:1 large-text thresholds. This audit approximates background ancestry; it does not prove every image-overlay, transparency, or non-text contrast case. Input borders and focus indicators were also strengthened separately.
- Inspected the rendered social card and mobile Contact layout; verified PNG dimensions, sharing metadata, and successful local responses for card and favicon assets.

## Limits

Testing used local headless Chrome with system font fallbacks. Other browsers, assistive-technology combinations, and actual social-platform previews were not independently tested. Public sharing previews require deployment and may remain cached by platforms. External logo availability and Web3Forms delivery are separate outstanding concerns; the contact form now has its owner-supplied public access key, with actual inbox delivery still unverified. The source CV remains outside public assets.
