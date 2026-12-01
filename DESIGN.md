---
name: Paul Lee Portfolio
description: Paul's room at night in real 3D; every object in it opens a story in the language of that object.
colors:
  highlight: "#ffe14d"
  wood: "#4a2f1f"
  wood-deep: "#2b1b12"
  wood-text: "#f3e9dc"
  wood-text-soft: "#d2bea6"
  ink-label: "#1f5a41"
  paper: "#f7f6f2"
  card: "#fcfcfa"
  ink: "#171717"
  ink-soft: "#56544f"
  rule: "#dcdad3"
  screen: "#121418"
  screen-window: "#181b20"
  screen-line: "#2a2e36"
  screen-text: "#eef0f4"
  screen-muted: "#8b93a1"
  room-dark: "#120c08"
  wall-slate: "#3f4f5f"
  wall-slate-side: "#4a5b6b"
  oak: "#8a5a38"
  rug-rust: "#8f4936"
  walnut: "#5a3a24"
  brass: "#b8925a"
  shade-green: "#24453a"
  night-sky: "#0d1a2e"
  lamp-warm: "#ffd29a"
  moonlight: "#9db4d8"
  hover-glow: "#ffb35c"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(3rem, 5.4vw, 5.25rem)"
    fontWeight: 800
    lineHeight: 0.88
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 125"
  display-note:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(3.2rem, 10vw, 8rem)"
    fontWeight: 800
    lineHeight: 0.88
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 125"
  headline:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4.2vw, 3.25rem)"
    fontWeight: 750
    lineHeight: 1.02
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 112"
  title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.8rem, 3.4vw, 2.6rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 115"
  figure:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 5vw, 3.6rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.025em"
    fontFeature: "'tnum'"
    fontVariation: "'wdth' 118"
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.43
  screen:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.85rem"
    fontWeight: 400
    lineHeight: 1.55
rounded:
  sticky: "1px"
  paper: "2px"
  sheet: "3px"
  chip: "4px"
  control: "6px"
  badge: "10px"
  window: "12px"
  pill: "999px"
spacing:
  intro-inset: "clamp(1rem, 4vw, 4rem)"
  intro-pad: "clamp(1.25rem, 2.4vw, 2rem)"
  story-gutter: "2.5rem"
  story-gutter-sm: "1.25rem"
  story-top: "6rem"
  story-top-sm: "5rem"
  story-bottom: "4rem"
  readme-pad: "clamp(1.25rem, 3vw, 2.5rem)"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.control}"
    padding: "0 1.1rem"
    height: "2.75rem"
  button-primary-hover:
    backgroundColor: "#333333"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 1.1rem"
    height: "2.75rem"
  nav-link:
    textColor: "{colors.wood-text-soft}"
    typography: "{typography.label}"
    padding: "0 0.75rem"
    height: "2.75rem"
  nav-link-hover:
    textColor: "{colors.wood-text}"
  intro-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sheet}"
    padding: "{spacing.intro-pad}"
    width: "clamp(20rem, 30vw, 27rem)"
  room-tip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0.5rem 0.75rem"
  story-close:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "0 1rem"
    height: "2.75rem"
  story-close-dark:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  story-panel-paper:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  story-panel-card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
  story-panel-highlight:
    backgroundColor: "{colors.highlight}"
    textColor: "{colors.ink}"
  story-panel-screen:
    backgroundColor: "{colors.screen}"
    textColor: "{colors.screen-text}"
  story-panel-album:
    backgroundColor: "{colors.wood-deep}"
    textColor: "{colors.wood-text}"
  code-window:
    backgroundColor: "{colors.screen-window}"
    rounded: "{rounded.window}"
  code-tab-selected:
    backgroundColor: "#2a2f38"
    textColor: "#ffffff"
    rounded: "{rounded.control}"
    padding: "0.7rem 0.8rem"
  code-chip:
    backgroundColor: "#23272e"
    textColor: "#d9dde4"
    typography: "{typography.screen}"
    rounded: "{rounded.chip}"
    padding: "0.3rem 0.6rem"
  id-badge:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.badge}"
    padding: "1.1rem 1.1rem 1.3rem"
    width: "20rem"
  album-print:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.paper}"
    padding: "0.7rem 0.7rem 0"
  hobby-tag:
    backgroundColor: "{colors.wood-text}"
    textColor: "{colors.ink}"
    rounded: "{rounded.chip}"
    padding: "0.55rem 0.95rem"
---

# Design System: Paul Lee Portfolio

## Overview

**Creative North Star: "The Room at Night"**

The site is Paul's room, rendered in real 3D with Three.js: a cut-away corner seen in a three-quarter view, slate-blue walls, an oak plank floor, a rust rug, and a walnut desk under a brass lamp with a green enamel shade. The lamp is the scene's warm key light and really casts shadows; a night window on the back wall and a cool hemisphere and moon light hold the rest of the room in blue. Everything that carries content is an object in it: the lit laptop, the internship badge on the cork board, framed photos, a model bus, running shoes, dumbbells, a plate of donuts, a book and a Rubik's cube on the shelf, a sticky note and the résumé on the desk.

A paper intro card sits over the room's left side: the name in wide black Archivo, the intro, the internship ask struck with a yellow marker, and the Résumé button. The room is pushed right with a camera view offset so the card hides nothing. Hovering an object warms it with an amber glow and names it in a paper tooltip. Clicking flies the camera to it, then its story zooms out of the object's on-screen outline in the language of that object: a code window for the laptop, the ID badge beside a results readout, a dark album page of prints for the photos and hobbies, a giant yellow note for the sticky, a profile page for the portrait. Closing shrinks the story back and flies home. Without WebGL the earlier flat walnut desk stands in, with the same stories.

Over the 3D world, HTML speaks one language: cool white paper and card, near-black ink, one highlighter yellow, and Archivo pushed wide for display. The build refuses the hero-plus-card-grid page and a flat list of hobbies.

**Key Characteristics:**
- One real 3D room of simple shapes and flat materials, warm lamp against cool moonlight, ACES filmic tone mapping at 1.15 exposure, soft shadows.
- Hover is an emissive glow on the whole object plus a paper tooltip; click is a camera flight and a zoom.
- Every story takes its object's material: paper, card, highlight, screen or album.
- One accent: highlighter yellow, a marker stroke on light tones and plain yellow ink on dark ones.
- Archivo variable: 125% width and 800 for display, 112% to 120% for headings and figures, normal width for reading. Monospace only on screens.
- The lamp is a switch: lights fade, never snap.

## Colors

Cool slate and night blue held against one warm lamp in the room; paper, ink and one yellow on top of it.

### Primary
- **Highlighter Yellow** (highlight): the only UI accent. On paper and card it is a marker band behind a key phrase (58% to 92% of the line); on the Contact note it is the whole panel, and the marker turns into a 0.12em ink underline; on the screen and album tones it becomes the colour of the marked words and of the Work stat figure. Also every focus ring, selection, the story-focus flash, the selected code tab's 2px edge, the vinyl label and the mobile header's Résumé button.

### Secondary
- **Walnut** (wood) and **Deep Walnut** (wood-deep): the HTML chrome. Deep walnut is the sticky header, the theme colour, and the album story's page. Walnut is the html ground and the fallback desk.
- **Label Green** (ink-label): the one coloured ink on paper and card; stack labels on the profile and the results figures on the badge story. It echoes the lamp shade.

### Tertiary (the room)
The scene's materials are a closed palette that lives only inside the canvas:
- **Slate Wall** (wall-slate, back wall) and **Lit Slate** (wall-slate-side, the left wall, a step lighter so the corner reads), with an off-white skirting (#d9d2c5).
- **Oak Floor** (oak): canvas-drawn planks alternating #93603c and #845534 over the oak base.
- **Rust Rug** (rug-rust) with a darker border (#6e342a).
- **Desk Walnut** (walnut), **Lamp Brass** (brass), **Shade Green** (shade-green), with a bulb of #fff4d6 glowing #ffe4b0.
- **Night Sky** (night-sky) graded to #1f3a52 in the window, a moon of #f3ecd6, cream frames (#e8e2d6).
- Supporting props: dark picture frames (#2a1d15) with #f3efe7 mats, cork (#b98a5c), shelf wood (#6b4a33), a slate chair (#2d3a3a), a pale side table (#c9a27c), a terracotta pot (#b5653f), coral running shoes (#ff5a3c), aluminium laptop (#c7cad0).
- **Lamp Warm** (lamp-warm) and **Moonlight** (moonlight) are light colours, not surfaces. **Hover Glow** (hover-glow) is the emissive colour of a hovered object.
- **Room Dark** (room-dark): the stage's radial ground (#2a1d14 at center to room-dark), seen while the scene loads and around the cut-away.

### Neutral
- **Paper** (paper): the intro card, the About story, the tooltip, the close pill on dark tones.
- **Card Stock** (card): a hair brighter; the Experience story, the ID badge, album prints, result cells.
- **Ink** (ink) and **Soft Ink** (ink-soft): text on paper; the primary button and close pill.
- **Pencil Rule** (rule): hairlines, and the 1px gaps of the results grid.
- **Wood Text** (wood-text) and **Soft Wood Text** (wood-text-soft): text on walnut and on the album page; the room hint and loading line; hobby tags are wood-text chips.
- **Screen** family: screen (the Work panel), screen-window (the code window), screen-line (its 1px dividers and ring), screen-text (reading text), screen-muted (titlebar, README and Stack labels). Intermediate greys #9aa3b2, #aab2c0 and #c9ced8 step secondary text on the screen.

### Named Rules
**The One Marker Rule.** Yellow is the only accent. On light tones it is a marker band behind words, never a text colour; on dark tones (screen, album) it is the colour of the marked words. No second accent.

**The Room Palette Stays in the Room Rule.** Scene material colours never become HTML fills, text or story tones; the HTML never adds colours to the scene. The two meet only through the sticky note and badge textures, which are drawn in the HTML palette.

**The Warm Lamp, Cool Room Rule.** The lamp (lamp-warm) and the faint warm fill are the only warm light; the hemisphere (#c9d6ff sky, #3a2a20 ground) and the moon (moonlight) keep everything else blue.

## Typography

**Display Font:** Archivo (variable, width 62 to 125, weight 400 to 900), with system-ui fallback
**Body Font:** Archivo, normal width
**Label/Mono Font:** ui-monospace stack, only on screens and instruments
**Book Serif (exception):** Georgia, only on the spines of The Black Swan and Crime and Punishment, so classic printed books look printed

**Character:** One grotesque stretched to do two jobs: wide and black for names, headings and figures, read like a letterhead; plain and open for reading.

### Hierarchy
- **Display** (800, clamp(3rem, 5.4vw, 5.25rem), 0.88, width 125%): "Paul / Lee" on the intro card, on two lines.
- **Display Note** (800, clamp(3.2rem, 10vw, 8rem)): the Contact note's line. The email under it is a 800, clamp(1.6rem, 4.6vw, 3.2rem) text link at 110% width.
- **Headline** (750, clamp(2rem, 4.2vw, 3.25rem), 1.02, width 112%): every story heading, balanced, max 16ch, its last phrase marked.
- **Title** (800, clamp(1.8rem, 3.4vw, 2.6rem), width 115%): the project title in a README. Smaller titles keep the 800 at 115% (1.875rem for the bus story, 1.5rem for the badge name).
- **Figure** (800, clamp(2.6rem, 5vw, 3.6rem), tabular, width 118%): results on the badge story; the Work stat runs larger (clamp(3rem, 7vw, 5rem), 120%, yellow); profile facts at 1.875rem.
- **Body** (400, 1.0625rem, 1.7, max 62ch): long prose. Lead lines step up to 1.25 to 1.5rem at snug leading.
- **Label** (700, 0.875rem): definition labels, tooltip names (800, 0.85rem), "Now reading" and "On repeat" headings.
- **Screen** (mono, 0.85rem): project folder names, titlebar path (0.8rem), README and "## Stack" labels, stack chips.

### Named Rules
**The Stretch Means Heading Rule.** Width above 100% is for display, headings, titles and figures only. Body, captions, buttons and tags stay at normal width.

**The Screen Owns Mono Rule.** Monospace appears only where a real object would print or display it: the code window, the stackmat timer, the bus's LED sign, plate counts and recipe numbers. Numbers elsewhere are Archivo with tabular figures.

## Layout

A 4rem sticky header sits over a full-bleed stage (100svh minus 4rem, at least 560px) that the canvas fills. The intro card is placed at clamp(1rem, 4vw, 4rem) from the left and clamp(1rem, 6vh, 4rem) from the top, rotated -1 degree, clamp(20rem, 30vw, 27rem) wide. The camera's view offset shifts the room right by min(22% of the width, half the card's right edge) so the desk is never behind the card. The hint sits bottom right at the same inset.

Camera: perspective, fov 34 on wide stages and 44 when the stage is taller than wide. Home is a three-quarter view from (6.1, 4.4, 6.6) at (0.05, 1.1, -0.6); on tall stages (5.6, 4.6, 6.9) at (-0.7, 0.75, -0.6). Orbit is a limited look-around: no pan, rotate speed 0.5, damping 0.08, azimuth from 0.5 rad left to 0.32 rad right of home, polar 0.75 to 1.3 rad, distance 5 to 13. Pixel ratio caps at 1.75.

Below 768px the intro card leaves the canvas and stacks above it in flow (1rem margin, no rotation); the room below is 78svh tall and the hint centres.

A story is a full-screen panel scrolling on its own with contained overscroll while the page is locked. Content is one article, max 72rem, 1.25rem gutters (2.5rem from 640px; the Work window uses 1rem and 2rem), 5rem top (6rem from 1024px), 4rem bottom. Profile and badge stories split at 1024px (5:6 for the portrait, 20rem and the rest for the badge) with the image column sticky at 6rem. The code window splits at 768px into a 16rem tab column and the README. The Contact note centres vertically in a full-height, 64rem column.

## Elevation & Depth

Depth in the room is real light: a spot lamp (lamp-warm, intensity 22, range 6, angle 0.95, penumbra 0.7) casting 1024px PCF soft shadows onto the desk, a warm point fill (#ffd9a8) over the room, a hemisphere and a moon directional light. Every mesh casts and receives shadows. Turning the lamp off eases its level toward zero at 12% per frame: the spot goes to 0, the fill from 6 to 1.5, the bulb's glow out.

In the HTML, a shadow means "an object": the intro card, the portrait, the ID badge, album prints and the book cover lift; story panels, the header and anything printed are flat.

### Shadow Vocabulary
- **Paper object** (`box-shadow: 0 1px 1px rgb(25 12 4 / .3), 0 12px 24px -10px rgb(20 9 2 / .7)`): intro card, portrait, ID badge.
- **Print on the album** (`box-shadow: 0 2px 2px rgb(0 0 0 / .3), 0 20px 30px -14px rgb(0 0 0 / .8)`): prints on the dark page; the book cover uses `0 14px 24px -10px rgb(0 0 0 / .8)`.
- **Code window** (`box-shadow: 0 0 0 1px #2a2e36, 0 30px 60px -30px rgb(0 0 0 / .8)`): a 1px ring and a deep drop.
- **Tooltip** (`box-shadow: 0 10px 24px -8px rgb(0 0 0 / .6)`).
- **Story scrim** (`rgb(20 10 4 / .5)`).
- **Hover glow** (emissive hover-glow at 0.28 on every material of the object): the only per-object light.

### Named Rules
**The Real Light Rule.** In the room, depth comes from the lights and shadow maps, never from painted gradients or outlines on meshes.

**The Objects Lift Rule.** In HTML, only things that are objects (a card, a photo, a badge, a print) cast shadows. Panels and print are flat.

## Shapes

Paper is nearly square: 2px prints, 3px for the intro card and portrait. Chips are 4px (code chips, hobby tags), controls 6px (buttons, tooltip, code tabs, results grid). The ID badge is 10px with a pill-shaped clip slot; the code window is 12px. The close pill is fully round. Objects sit slightly turned: the intro card -1 degree, the badge -2, prints -2.5 to 1.8. A zooming story animates from 6px corners on the object's outline to square at full screen. In the room, every object is built from boxes, cylinders, spheres, capsules, tori and cones; no imported models.

## Components

### Buttons
Printed controls on paper: solid and plain.
- **Shape:** gently rounded (6px), at least 2.75rem tall, 0.55rem icon gap, 700 at 0.95rem.
- **Primary:** ink fill, paper text; Résumé (PDF).
- **Quiet:** transparent with a 1.5px inset ink ring at 22%; email, GitHub, LinkedIn; icon-only variants tighten to 0.625rem.
- **Hover / Focus:** fine pointers only; primary darkens to #333, quiet's ring goes full ink, both rise 1px. Press scales to 97%. Focus is the global 2px yellow outline at 3px offset.

### Navigation
A sticky deep-walnut bar with a white-15% hairline. Name left in wood text; from 768px five story names right in soft wood text, each opening its story, with a 2px yellow underline drawing in from the left on hover (300ms). Below 768px a yellow Résumé button replaces them.

### Intro card (signature)
Paper, 3px corners, the paper-object shadow, -1 degree. Display name, intro at 1rem to 1.125rem snug, the marked ask in 600, then Résumé primary and three quiet actions. While the camera flies it fades and slides 12px left (300ms ease-out-quart) and stops taking pointer input.

### Room object (signature)
Every hotspot is a group of meshes that each own their materials. On hover (mouse and pen only) all of them glow hover-glow at 0.28, the cursor becomes a pointer, and a paper tooltip follows 16px below-right of the pointer, name in 800 and hint in soft ink, fading in 150ms. A click is a press and release within 6px; a drag orbits. The lamp toggles light; the résumé opens the PDF in a new tab; everything else flies. The flight lerps camera and target on a cubic ease-in-out for 850ms to a point along the current view direction at max(1.1, 2.6 times the object's size) from it; the story then zooms out of the object's projected screen box (at least 24px). Closing flies home in 900ms, restoring the orbit limits. Reduced motion skips both flights. Every object is also a visually hidden button in a "Things in the room" list that appears on focus.

### Story panel (signature)
A modal dialog. Open: the panel starts laid over the origin's outline with 6px corners and transforms to full screen in 520ms on cubic-bezier(0.32, 0.72, 0, 1); the scrim fades in 420ms; content rises 14px and fades in 280ms after 240ms. Close: content fades in 120ms, the panel shrinks back over 400ms (60ms delay), the scrim fades over 380ms. A close caught mid-open reverses. Reduced motion crossfades (180ms in, 150ms out). Escape, the close pill and browser Back all close; each story owns a #hash. When an object targets part of a story, that part gets a 4px yellow ring that fades over 1.8s once the zoom lands.

Tones: every story is set on the surface of the object it came from (see Story surfaces). **highlight** for the note, **screen** for the laptop, **album** (deep walnut) for the Life contents page. On dark surfaces the close pill inverts to paper with ink and heading accents turn yellow instead of highlighted.

### Back to the room
A pill (999px, 2.75rem, 700 at 0.875rem) with a close icon, in a zero-height sticky bar at the panel's top right. It never floats, so it can't narrow the page beside it.

### Code window
The laptop's story: a 12px screen-window panel with a three-dot titlebar showing ~/projects/name in mono, a tab column of project folders (mono name, small period), and the README: a mono "README.md" label, the title, a yellow stat figure beside its label, description in screen-text, impact in muted grey, and a "## Stack" row of 4px mono chips. The selected tab is #2a2f38 with white text and a 2px yellow inset edge; arrow keys move between tabs.

### Story surfaces
Each story page is set on its object's surface, with one moment that moves once the zoom lands. Elements arrive in order (`.enter`: rise 18px and fade, 620ms, 420ms plus 70ms per step); reduced motion shows everything at rest.
- **About, sage wall:** the room's plaster (#a3ad9c) above dark green panelling with a cream rail. The portrait hangs in a walnut frame with a cream mat under a brass picture light; facts are white gallery labels; the stack is chips on the panelling.
- **Experience, cork board:** speckled cork. The ID badge hangs from a blue lanyard; the headline and summary are a pinned paper; each result is a ruled index card with a colored push pin, slightly tilted.
- **Running, track:** terracotta track with faint lane curves. A race bib whose number is 42.195; the course is a straight lane where a runner dot travels to a checkered finish as the distance counts up.
- **Lifting, gym floor:** black rubber with colored flecks and a large outlined total behind the heading. Each lift is a barbell loaded with real plates per side (45 blue, 35 yellow, 25 green) on a wood platform line; plates slide on one by one.
- **Baking, granite counter:** the headline on a taped, ruled index card over a taped hero photo; favorites as tilted "Recipe No." cards; the rest as prints in a masonry column.
- **Reading, library:** green wall with a warm lamp glow; a bookcase where the current book stands face-out with a red bookmark ribbon and every other book is a designed spine (cloth texture, rounded shading, gilt bands, a per-book ornament) that lifts on hover; three plaques list the books.
- **Cubing, competition mat:** near-black with a faint grid; a CSS 3D cube turning slowly (fixed size, never squeezed) and a playable stackmat timer that compares your time to the 12.8 PB.
- **Driving for UTS, road:** asphalt with a double yellow line (hidden on narrow screens); an amber dot-matrix LED destination sign as the heading, the photo in a bus-window frame, the quote as a speech bubble, facts on bus-stop signs.
- **Road trips, map:** topographic contour paper; photos as postcards with perforated stamps and a postmark, joined by a dashed route that draws itself.

### Album page
The Life contents page on deep walnut: one tile per hobby page (art, title, one line), each swapping the open story in place, and an on-repeat row with a CSS vinyl record.

### Giant note
The Contact story: the whole panel is highlighter yellow, a Display Note line, the email as a huge text link, and Résumé, LinkedIn and GitHub actions.

### Fallback desk
When WebGL is unavailable, the flat walnut desk (seen from above, drag-and-throw objects, a soft-light lamp pool) replaces the room and opens the same stories from its objects.

## Do's and Don'ts

### Do:
- **Do** add new content as a new object in the room, built from simple shapes in the room palette, with a label and hint, and give it a story in its own material or a focus target inside an existing one.
- **Do** keep the lamp the only warm key light and the rest of the room cool.
- **Do** fly the camera in (850ms) before a story opens and back home (900ms) after it closes, and skip both flights under reduced motion.
- **Do** mark one key phrase per story heading: a yellow band on light tones, yellow ink on dark ones, an ink underline on the yellow note.
- **Do** gate hover, glow and tooltips behind fine pointers; touch taps straight through to the flight.
- **Do** keep every room object reachable as a keyboard button.

### Don't:
- **Don't** add a second accent, or carry room material colours into the HTML.
- **Don't** let the orbit pan or swing behind the cut-away walls; keep it within the home limits.
- **Don't** use monospace outside screen surfaces, or stretched Archivo for body copy.
- **Don't** shadow story panels, the header or printed text.
- **Don't** lay the site out as a hero over a grid of cards, or let a hobby exist only as a list item; each one also lives as an object in the room.
- **Don't** import detailed models or textures that break the simple-shapes look; photos appear only as framed prints and textures.
