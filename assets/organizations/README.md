# Experience logo sources

Experience uses the supplied local FICS logo and externally hosted original marks for the remaining organizations. Organization names remain visible if an image request fails. Remote marks require internet access. Original image files are not modified or traced. No multiply blending is used. UF and DESCO now reference transparent SVG assets. ChipStack, Caspia, and Sonargaon raster images use the inline `logo-remove-white` SVG alpha filter, which makes near-white pixels transparent in the rendered result; the source raster files themselves still have their original backgrounds. The supplied transparent FICS file is unfiltered.

- Caspia Technologies: company-supplied media logo in PR Newswire (media ID 2429043).
- FICS Research: `FICS-Logo.png`, supplied by the portfolio owner; original 400 x 238 RGBA PNG with transparency. Used locally from both source and built site.
- ChipStack Inc.: company profile, https://www.choppingblock.ai/companies/chipstack (original ChipStack mark, rather than the Cadence wordmark).
- DESCO: https://commons.wikimedia.org/wiki/File:Logo_of_DESCO.svg; SVG rendition by Nahian from the DESCO mark, public domain text logo.
- University of Florida: https://commons.wikimedia.org/wiki/File:University_of_Florida_logo.svg; UF signature, public domain text logo, used in Education and Experience.
- Sonargaon University: official university Vimeo profile, https://vimeo.com/sonargaonuniversity.

Replace image source paths with local originals if supplied later. Keep the originals unaltered.


## Format choices

Use authentic SVG artwork where available, or transparent PNG. An SVG file can also contain an opaque background; the format alone does not guarantee transparency. Do not wrap a JPEG in SVG or trace a mark and present it as an original vector logo.

Education now references the official BUET SVG at https://eee.buet.ac.bd/outreach/branding/BUET_logo_color.svg. ChipStack has no verified transparent original available in this checkout; its existing JPEG uses a real alpha mask in the browser rather than background blending. Near-white elements are also removed by this mask, so a supplied original transparent logo remains preferable. Replace those remote URLs with supplied local transparent originals when available.

Caspia uses the separate `caspia-remove-matte` luminance alpha filter to remove light gray JPEG matte pixels as well as white. This applies only to its monochrome logo; colored marks keep their own treatments. The remote source image itself remains unchanged.
