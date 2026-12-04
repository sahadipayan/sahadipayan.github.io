# Dipayan Saha's portfolio

## View the redesign locally

Double-click `Preview.cmd`. It builds the portfolio, opens your browser at
http://127.0.0.1:8765/, and serves the page while the command window stays open.
Python must be installed. If that address is already in use, open it to see the
running preview.

For a preview without a server, run `python build.py`, then open `dist/index.html`
in Chrome or Edge. This generated file includes the styles and JavaScript.
Google Fonts are optional; the page uses system font fallbacks when offline.

## Homepage slideshow

The portfolio uses a photo-led homepage, shared warm palette, and top navigation across all routes. The slideshow shows three conference photographs
(DAC 2025, a conference talk, and the HOST 2025 SV-LLM demo) configured in `content.js` under `slideshow`.

Replace a slide with your own photograph like this:

```js
{
  src: 'assets/slideshow/my-photo.jpg',
  alt: 'A useful description of the photograph',
  title: 'Conference or photograph title',
  caption: 'Optional date, location, or caption',
  placeholder: false,
  objectPosition: '50% 35%'
}
```

The optional `objectPosition` controls the crop. Setting `placeholder: false`
removes the placeholder label. If `portrait` is supplied, it is included as
the first slide. An empty slideshow and no portrait hide the photo area.

The homepage uses a full-width photographic hero with the introduction over a warm ivory readability overlay. Slides change every 5 seconds, with previous/next controls, direct slide
selectors, pause/play, arrow-key navigation, and touch swiping. Hovering over the background does not pause automatic playback. Keyboard focus or manual navigation
stops it until Play is selected. Reduced-motion settings disable automatic
playback. Moving to another page or scrolling the carousel out of view stops
the timer.

Placeholder image files and their original generation prompts are documented
in `assets/slideshow/README.md`. Replace these with supplied photographs before
using them to represent real people, institutions, or events.

## Education

Education has its own route, `#/education`, with the Ph.D., master's, and
bachelor's records, advisor, examination date, and dissertation links.
Professional experience and teaching remain at `#/experience`, which links
to the Education tab. The homepage contains the introduction/slideshow,
news, and Get in touch; it no longer duplicates research or education lists.

Ph.D. graduation photos rotate beside the doctoral heading on Education. They are listed in `doctoralPhotos` in `content.js` (`{src, alt, caption, objectPosition}`) and live in `assets/graduation/` as web-sized copies (1600px long edge, metadata removed); the full-resolution originals are kept outside the site in `example/private-originals/graduation/`. Photos change every 4.5 seconds with a Pause photos control, pause while hovered or off screen, stay on the first photo for reduced-motion users, and open in the shared image viewer when clicked. On narrow screens the photos sit below the university name.

## Motion and news

The homepage news panel scrolls automatically. Use **Pause news** to stop it or
**Show all news** to read the full list. Scrolling also pauses while the news
viewport is hovered or focused. Operating-system reduced-motion settings
disable automatic movement and page transitions.

News entries live in the homepage's `.news-list` in `index.html`. Keep them in
reverse chronological order and use the `datetime` attribute for known dates.

## Edit and rebuild

Edit `index.html`, `styles.css`, `content.js`, or `script.js`, then run `python build.py` again
and refresh the browser. The build uses Python's standard library; no packages
need to be installed.

Run `python build.py` before every commit. It tags the `styles.css`, `content.js` and `script.js` links in `index.html` with a short content hash (`?v=…`), so visitors' browsers download changed files right away instead of reusing an old cached copy.

## GitHub Pages

The source files in the repository root remain ready for GitHub Pages. Publish
`index.html`, `styles.css`, `content.js`, `script.js`, and any `assets/` together. Local previews and builds
do not update the live website.

## Add photos and project details

`content.js` is the source for project summaries, individual project pages,
figures, and gallery photographs. Existing project URLs such as
`#/projects/sv-llm` can be shared and bookmarked.

Save images under `assets/`, then reference their paths in `content.js`. The
build copies this folder into `dist/`. Portrait and gallery layouts appear
only when their content is supplied; empty figure and section arrays produce
no visible placeholders.

Portrait example:

```js
portrait: {src: 'assets/portrait.jpg', alt: 'Dipayan Saha'},
```

Each project's `figures` array accepts entries such as:

```js
{src: 'assets/sv-llm/architecture.png', alt: 'SV-LLM architecture', caption: 'Your figure caption.'}
```

Use each project's `sections` array for detailed material:

```js
{title: 'My contribution', paragraphs: ['Your contribution in your own words.'], figures: []}
```

Sections can cover motivation, contributions, methodology, evaluation, and
results. Add only supplied or verified information. Figures and gallery photos
open at a larger size when clicked and can be closed with Escape.

The `gallery` array accepts `{src, alt, caption, date}` entries. Its navigation
link appears automatically when the first photograph is added. All images
need meaningful alternative text; captions should describe the figure or event.

## Publication records and paper pages

`content.js` contains a separate `publications` array. The index groups these
records by year, newest first, with search and year/type filters. Each title
opens a shareable page such as `#/publications/sv-llm`.

Publication cards show the title, type, complete available author list, venue,
and year. A "View manuscript" button beside the title opens its source without
displaying a raw URL. Conference-program destinations use "View program".
The "View abstract" text control expands the full verified abstract with a source link. The card footer keeps
"Paper details" visible; clicking either that link or the title opens the full
paper page directly.

Each record contains `slug`, `title`, `year`, `type`, `venue`, `url`, and
`summary` (short SEO description). Verified abstracts use `abstract`, `abstractSource`, and optionally `abstractSourceLabel`. Supported types are `journal`, `conference`, `preprint`, `patent`, and
`manuscript`. Optional fields include `authors`, `doi`, `citation`, `award`,
`date` (ISO format), `dateLabel`, `dateKind`, and `urlLabel`. Use `urlLabel` to
distinguish an official conference program from a paper download.

To expand a paper page, add `description: ['Paragraph one.', 'Paragraph two.']`,
`figures: [{src, alt, caption}]`, and/or `sections: [{title, paragraphs, figures}]`
to that record. The full abstract is expandable on the year-grouped index and appears on the individual page alongside the description and figures. Empty optional
fields do not create visible placeholder sections.

The bibliography follows the supplied CV (November 2026 update), with the upcoming book chapter excluded. A year alone does
not imply an exact publication day. Manuscript venues and public URLs that
have not been supplied are identified as missing rather than invented. Update
the record and its snapshot note as confirmed bibliographic information arrives.


Education institution marks use original remote images from the [UF Brand Center](https://brandcenter.ufl.edu/the-university-logo/) and [BUET EEE branding resources](https://eee.buet.ac.bd/outreach/branding). They require internet access; institution names remain visible if image loading fails. Degrees appear vertically, and Education follows Home in the main navigation.

The warm ivory background, horizontal header, heading hierarchy, and card treatment are shared by all routes, including project and publication detail pages. Research, service, talks, and contact use vertical content blocks; publications retain year groups and filters, and Experience retains its timeline. Additional pages are accessible from the header menu.


## Contact form

The Contact page submits JSON over HTTPS to Web3Forms (`https://api.web3forms.com/submit`). Visitors stay on the page and see pending, success, or error feedback. Success is shown only after an HTTP-success response with `success: true`; failed requests retain the message. Duplicate submissions are blocked while pending, inputs are locked during sending, and a 20-second timeout restores the form. Name, email, and message are required; the email field provides Reply-To. The supported `botcheck` honeypot is included. Direct email remains available.

**Access key configured:** the owner-supplied public Web3Forms access key is set in `contact.accessKey` in `content.js`. It is intended for the form created with `dipayansahabd@gmail.com`. The access key determines the receiving inbox; it must belong to the intended Gmail form. It is designed for frontend code, not a Gmail password. If the key is removed, Send is disabled and the page directs visitors to email instead of making a failing request. Without JavaScript, visitors also use the direct email link.

Official references: https://docs.web3forms.com/getting-started/examples/advanced-all-options and https://web3forms.com/privacy. FormSubmit has been removed. Automated checks mock the network and do not send real email or assert actual delivery. A real end-to-end delivery check remains necessary once the key is supplied.


Publication update: 24 records (3 journal articles, 17 conference papers, 3 preprints, and 1 published patent application). The former VeriChat, LAsset, and Threat2SVA manuscript entries are updated to their 2026 conference records; Assertain and US 2026/0080138 A1 are added. BugBench, absent from the supplied CV, and the expressly excluded upcoming book chapter are omitted. Existing paper/project slugs and supplied descriptions are preserved for retained records. `authorsEtAl` marks author lists abbreviated in the CV, rather than inventing missing names. `resourceLabel` distinguishes patent, preprint, program, and publication-listing links. VeriChat retains the CV's Accepted status.

LAsset's author order follows its author-submitted arXiv record, which differs from the CV: https://arxiv.org/abs/2601.02624. Assertain's public preprint and authors: https://arxiv.org/abs/2604.01583. Threat2SVA links explicitly to the coauthor publication listing because a direct manuscript URL was not verified: https://tehranipoor.ece.ufl.edu/publications/. Patent details and inventor names: https://patents.google.com/patent/US20260080138A1/en. VeriChat's publisher DOI is https://doi.org/10.1109/COINS69995.2026.11715649. The CV itself stays outside the public assets. Citation counts are not presented as live metrics.


## News timeline

Update `news` in `content.js` with `{date, dateLabel, text, links: [{label, href}]}`. Dates may be year, year-month, or full ISO date; keep the precision actually supplied. Entries sort newest first, with year-only entries following precisely dated entries within their year (their order does not assert an unknown acceptance/publication month). The displayed date range is derived from these records. Scrolling, pause/play, and Show all news remain available; reduced motion preferences are respected.

News shows updates from March 2026 onward (currently four: the January 2027 MEST webinar, SecID at DATE 2027, the BECITHCON 2026 invited talk, and the March 2026 patent application publication), newest first and capped at six. Each item has a short `tag` label. Older items were removed. The ticker steps one item at a time when there are more than four; with four or fewer, the Show all and Pause controls are hidden. The static news list in index.html is the no-JavaScript fallback and should match content.js when editing.


## Talks & Presentations

`#/talks` follows the CV's Talks & Presentations section with four jump-linked cards: Invited Talks & Presentations (talks, the HOST 2025 tutorial, and conference demonstrations, newest first, with photos where available), Posters, and Training Modules (MEST/nanoHUB). Entries with an abstract get a "Learn more" toggle.

## Services, Media & Awards

`#/services` holds mentoring (with each mentee's current employer), journal reviewing (19 journals, 34 reviews, listed by impact factor; one journal shows CiteScore and one has no metric), conference reviewing (VLSID 2025, plus DAC and HOST sub-reviewing), judging, volunteering & conference organization, and professional memberships. Impact factors are time-sensitive and should be refreshed occasionally. `#/awards` shows media coverage first, then awards & travel grants and academic honors. The old `#/achievements` and `#/reviews` links redirect to these pages (`routeAliases` in `script.js`).


## Sharing and accessibility

The portfolio now has a shared social preview card in `assets/social/`, a favicon, Open Graph and Twitter/X metadata, and route descriptions. Main route descriptions live in `index.html` as `data-description` attributes; project and paper descriptions derive from their existing content in `script.js`. The router updates browser metadata on navigation. With the current hash routes, non-JavaScript sharing crawlers see one portfolio-wide card and homepage description, not separately indexed detail-page metadata.

The configured public root is `https://sahadipayan.github.io/`, matching the repository origin. Deploy the PNG and source assets together with the built HTML for the sharing preview to work publicly. This update remains local. See `ACCESSIBILITY.md` for keyboard, contrast, mobile checks, and verification limits.

The owner supplied the Web3Forms public access key on November 9, 2026. Sending is now enabled in the local build. No real submission was sent during configuration checks; inbox association and actual delivery must be confirmed with an end-to-end message.

Abstracts: 20 verified texts and their source URLs are recorded in `assets/publication-abstracts.json` and included in `content.js`. Source labels distinguish manuscript versions and conference abstracts where applicable. Update both records together. Four abstracts remain unavailable: `threat2sva`, `hdl-vulnerability-detection`, `malaria-detection`, and `eye-gaze-robot`. Their cards omit the abstract control; detail pages identify the missing text. Do not substitute the SEO summary for an abstract.

## About

The About introduction sits on Home, directly below the slideshow, followed by News and "A few moments along the way", then the footer. The owner's first-person introduction lives in `index.html` under `#home-about .about-introduction`. The right-hand portrait is `assets/slideshow/my_photo.jpeg`. There is no separate About tab; `#/about` links still open Home and scroll to this section (`sectionRoutes` in `script.js`). On mobile the portrait follows the introduction.

## Publication framework figures

LAsset, Assertain, SV-LLM, VeriChat, PD-PSC, and SoCureLLM use the supplied images in `assets/frameworks/`. Each publication’s `previewFigure: {src, alt, caption}` adds a right-side figure beside the metadata on desktop and a stacked figure below it on narrow screens. Images retain their full content and open in the shared full-size viewer. The `figures` array adds the same diagram to its individual paper page. The abstract continues to expand across the full card width.

## Security and privacy

See `SECURITY.md` for the CSP, lossless JPEG metadata removal, CAPTCHA account setup, local asset importer, and verification limits. Run `python localize_assets.py` from a network-connected terminal to bundle the original fonts and remaining logos, then rebuild before publishing. hCaptcha must also be enabled in the Web3Forms dashboard to enforce token validation on the server.

## Shared footer

A single compact footer in `index.html` is shared by all pages and detail routes. It shows the current copyright year, contact email, LinkedIn/GitHub/Google Scholar profiles, and seven page links. The year and current-page link state update in `script.js`. Social icons are inline vectors/text with accessible labels and require no third-party icon library. Page links use two columns at all sizes; the background matches the warm page background. Footer styling is scoped to `.site-footer` at the end of `styles.css`.

## Research themes, timeline, and personal moments

Publication and project records support `themes: ["Topic", "Another topic"]`. These render as non-interactive labels on cards and detail pages; publication search also matches them. The experience timeline keeps its previous styling, chronology, and logos. `aboutMoments` in `content.js` accepts `{src, alt, caption, date}` and renders supplied personal photographs after News on Home, using the shared image viewer. It currently contains the genuine 2022 HOST winning photograph. Add more supplied photos to grow the strip; no fictional events or empty photo slots are shown. Section entrances run once as content enters view, reveal immediately on keyboard focus, and respect reduced-motion preferences.

The homepage statement is “I develop AI solutions for chip verification.”, set in a handwriting font stack (Caveat if locally imported, then Segoe Print / Bradley Hand / system cursive). Local SVG pen strokes underline “AI solutions” and circle “chip verification”; the same words remain accessible as text. The warm ivory overlay is strongest behind the statement and lighter toward the right so the background slideshow remains visible. The optional font/logo importer also bundles Caveat and its OFL license.

## Section dividers and news layout

The decorative `sectionDivider()` helper creates four local SVG patterns (sweep, wave, arc, double stroke). They mark selected major breaks on Home, Research, Education, Experience, Publications, Talks & Presentations, Services, Media & Awards, and Contact. Year dividers regenerate with publication filters. They have no interaction or animation and are hidden from assistive technology. The existing footer curve remains separate. About labels now read “About”. News shares the warm page background and measures responsive row heights to reserve six rows, keeping at least five complete updates visible during continuous scrolling. Resize and font-ready events refresh the measurement; Show all/Show less remain available.

Caspia experience includes the supplied SVx demo (`uAjrKnuDSBM`) directly below its contributions. The responsive 16:9 iframe uses YouTube privacy-enhanced mode, lazy loading, a scoped referrer policy required by the player, and an external watch link. CSP permits only the added `www.youtube-nocookie.com` frame origin. Live playback could not be verified in the restricted workspace.

## Image viewer

All framework and photo viewers share zoom/pan controls: plus/minus or mouse wheel zoom from fit (100%) up to 600%; wheel and double-click zoom around the selected point; drag moves within the image bounds. Touch supports pinch zoom and dragging. Keyboard supports plus/minus, 0 or Home to fit, and arrow keys to pan when the image area is focused. Fit image restores the complete diagram, and opening a different image resets the zoom. No additional libraries or external services are used. Browser checks cover magnification, pointer anchoring, simulated drag/pinch, keyboard controls, limits/reset, four viewport widths, and shared use by award photos. Real touch-device testing remains outstanding.

## Research directions

Below the overview illustration, the Research page (`#/projects`) shows six research directions from `researchDirections` in `content.js`, in the same order as the figure. Each entry has `id`, `theme` (`teal`, `lavender` or `sage`, matching the figure), `title`, `why`, `how`, `links` and `papers`. In `how`, the first mention of each name in `links` becomes a link: a publication slug opens `#/publications/<slug>`, and a full `https://` URL opens in a new tab. `papers` lists the publication pills shown under each direction (`slug`, `label`, `venue`). The static markup inside `#project-index` in `index.html` is the no-JavaScript fallback and should match `content.js`. The older project detail pages (`#/projects/sv-llm` and others) still work for existing links but are no longer listed on the Research page.

## Homepage research questions

Below the homepage statement, one research question at a time fades in with a small twinkling star, stays for about 3 seconds, and fades out as the next one appears in a different spot. The questions live in `heroQuestions` in `content.js`; edit, add, or remove them there. Positions are kept to the left and centre of the hero, away from the top-right and middle-right and from the slideshow caption and controls (desktop slots and phone slots are listed in `heroQuestions()` in `script.js`). The rotation pauses when the tab is hidden or another page is open. With reduced motion, the first question is shown without movement. Screen readers get the full list once, from the visually hidden `#hero-questions-list`.
