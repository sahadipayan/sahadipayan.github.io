# Temporary slideshow photographs

These are AI-generated placeholder photographs made with the built-in image generation tool. They do not depict Dipayan Saha, an identified institution, or an actual event.

Files:

- `workspace-placeholder.png`
- `campus-placeholder.png`
- `conference-placeholder.png`

Replace their entries in `content.js` → `slideshow` with supplied photographs, captions, and alternative text. Set `placeholder: false` for real photos; the visible placeholder label will then disappear. Keep this README out of the slideshow photo array.

## Generation prompts

### workspace

Use case: photorealistic-natural. Asset type: temporary photo for an academic hardware-security researcher's website slideshow. Primary request: a tasteful editorial photograph of an unoccupied electronics research workspace, with an oscilloscope, compact circuit board, and notebook on a clean desk by a window. Composition: vertical 4:5 photograph, cinematic but natural, realistic equipment, subtle navy and warm ivory colors, soft daylight, sophisticated and quiet, no people, no logos, no readable text. This is generic placeholder imagery, not a specific institution or real person's workplace.

### campus

Use case: photorealistic-natural. Asset type: temporary photo for an academic research portfolio slideshow. Primary request: an elegant university campus walkway with modern research building architecture, trees and warm late-afternoon sunlight. Composition: vertical 4:5 editorial photograph, sophisticated natural tones, clean architectural lines, soft depth, realistic photography. No people, no recognizable institution, no logos, no readable signs or text. Generic placeholder scene.

### conference

Use case: photorealistic-natural. Asset type: temporary photo for a research portfolio slideshow. Primary request: a beautifully photographed empty academic conference auditorium, with a softly illuminated blank screen and orderly seats, viewed diagonally from near the stage. Composition: vertical 4:5 editorial photograph, warm wood, muted navy seats and subtle teal lighting, understated professional atmosphere, natural photographic realism. No people, no logos, no text, no branding. Generic placeholder scene rather than an actual event.


## Award moments

The Service & awards banner uses `awardMoments` in `content.js`, independently of the homepage slideshow. The supplied `host_competition_winning.jpg` is the first photograph (2022 HOST Microelectronics Security Challenge, Winner, IP Security Track). Add further records with `src`, `alt`, `title`, `caption`, and `year`; preserve the photo’s actual event and date. With one photograph the navigation controls are hidden. With multiple photographs it cycles every 6.5 seconds, pauses on hover or keyboard focus, and provides previous/next and pause controls. Reduced motion starts paused. Manual navigation pauses automatic rotation. Clicking the photograph opens the full-size viewer. Corner captions move below the image on smaller screens so the group stays visible.

The homepage slideshow spans the full hero width, with introductory text above a warm ivory overlay. Homepage slides change every 5 seconds; the award-moment slideshow retains its separate timing. Prefer wide landscape replacements and set `objectPosition` per photo if its subject needs a different crop. Mobile retains the background photo, stacked controls, and a stronger readability overlay.
