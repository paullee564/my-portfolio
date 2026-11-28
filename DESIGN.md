---
name: Paul Lee Portfolio
description: Paul's walnut desk seen from above under a brass lamp; every object is real content you can pick up and throw, and clicking one zooms it into its full-screen story.
colors:
  wood: "#4a2f1f"
  wood-deep: "#2b1b12"
  wood-text: "#f3e9dc"
  wood-text-soft: "#d2bea6"
  paper: "#f7f6f2"
  card: "#fcfcfa"
  ink: "#171717"
  ink-soft: "#56544f"
  ink-label: "#1f5a41"
  rule: "#dcdad3"
  highlight: "#ffe14d"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(3.5rem, 8cqw, 7rem)"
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
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.33
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 110"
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
    fontSize: "clamp(0.62rem, 0.9cqw, 0.78rem)"
    fontWeight: 400
    lineHeight: 1.55
rounded:
  sticky: "1px"
  paper: "2px"
  sheet: "3px"
  control: "6px"
  laptop: "10px"
  pill: "999px"
spacing:
  item-pad: "0.7rem"
  sheet-pad: "2.6cqw"
  desk-gap: "1.25rem 1rem"
  story-gutter: "2.5rem"
  story-gutter-sm: "1.25rem"
  story-top: "7rem"
  story-top-sm: "6rem"
  story-bottom: "5rem"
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
  story-close:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "0 1rem"
    height: "2.75rem"
  resume-sheet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sheet}"
    padding: "{spacing.sheet-pad}"
  polaroid:
    backgroundColor: "{colors.card}"
    rounded: "{rounded.paper}"
    padding: "0.7rem 0.7rem 0"
  sticky-note:
    backgroundColor: "{colors.highlight}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sticky}"
    padding: "1.1rem 1.1rem 1.3rem"
  badge:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "1rem"
  laptop:
    backgroundColor: "#c7cad0"
    rounded: "{rounded.laptop}"
  story-panel-paper:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  story-panel-card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
  story-panel-highlight:
    backgroundColor: "{colors.highlight}"
    textColor: "{colors.ink}"
---

# Design System: Paul Lee Portfolio

## Overview

**Creative North Star: "The Desk Under the Lamp"**

The whole site is one desk seen from directly overhead: dark walnut with long stretched grain, darker toward its edges, lit by a warm pool from a brass desk lamp in the top-right corner. Everything that carries content is a real flat object lying on it: the résumé sheet, polaroids, a laptop opened flat with the project list on its screen, a clip-on internship badge, a paperback, a highlighter-yellow sticky note. Around them sit the things that make it a real desk: a coffee mug with a ring stain, a potted plant, a pencil, a small Rubik's cube. Nothing scrolls below the desk.

Objects lie at slight angles the way things land, cast soft shadows onto the wood, and can be picked up with a mouse or pen and thrown. Clicking a content object zooms it: its outline grows, straightens and fills the screen in that object's own material, and the story is read there. Back to desk shrinks it home onto the object. The lamp is a switch; turning it off dims the whole desk.

The palette is wood under paper: two warm wood tones for ground and chrome, cool white paper and card, near-black ink, and one accent, highlighter yellow, used the way a marker is. Type is one variable family, Archivo, pushed wide and heavy for the name and headings and left at normal width for reading; monospace appears only on the laptop's screen. The build refuses the hero-plus-card-grid page, cream paper, and the previous Rubik's-cube world (the cube on the desk is a toy, not a system).

**Key Characteristics:**
- Walnut ground: a stretched fractal-noise grain over a warm vertical gradient with a dark radial vignette.
- A lamp-light overlay (soft-light radial pool) that follows the lamp when it is dragged, and a dark overlay that fades in when the lamp is switched off.
- One accent: highlighter yellow as marker strokes, the sticky note, the Contact story, focus rings, selection and the nav underline.
- Archivo variable: 125% width and 800 for the name, 112% for story headings, normal width for body.
- Soft two-layer shadows under paper objects; drop-shadow filters under illustrated props; a deeper shadow and 103.5% scale while held.
- Click-to-zoom stories: 520ms open on a steep-start curve, 400ms close, reversible mid-flight, linkable by #hash.
- Physical drag on mouse and pen from 768px: 1:1 tracking, friction glide, spring back inside the desk. Touch never drags.

## Colors

Warm walnut for the ground and chrome, cool white paper and card for content, near-black ink, one yellow marker.

### Primary
- **Highlighter Yellow** (highlight): the only accent. A marker stroke behind key words (the 58% to 92% band of the line), the sticky-note paper, the whole Contact story panel, text selection, every focus ring, the nav-link underline, and the mobile header's résumé button. Inside the yellow Contact panel the marker stroke turns into a 0.12em ink underline, since yellow cannot mark yellow.

### Secondary
- **Walnut** (wood): the desk itself and the html ground behind it.
- **Deep Walnut** (wood-deep): the sticky header bar, the scrollbar track, and the badge's clip slot.
- **Label Green** (ink-label): the one colored ink on paper; group labels, result numbers and tag lines inside stories. It echoes the lamp's green enamel shade.

### Neutral
- **Paper** (paper): the résumé sheet and the Work story panel.
- **Card Stock** (card): a hair brighter than paper; polaroid frames, the badge, and the About, Experience and Life story panels.
- **Ink** (ink): headings and text on paper, the primary button and the Back to desk pill.
- **Soft Ink** (ink-soft): secondary prose, metadata, captions.
- **Pencil Rule** (rule): hairline dividers inside stories and on the badge.
- **Wood Text** (wood-text) and **Soft Wood Text** (wood-text-soft): text printed directly on the wood (header name and nav, footer, desk hint).

Illustrated props carry fixed material colors that are not palette tokens: laptop aluminium (#c7cad0 body, #cfd2d7 deck) and black glass (#1b1d21 bezel, #0f1115 display), lamp brass (#b8925a arm) with a green enamel shade (#1f3a30), a cream mug (#e9e4dc) of coffee (#3a2214), plant greens (#2f6b3c, #468a4c, #3a7a44), a yellow pencil (#f2c230), and the cube's sticker colors on #111 plastic.

### Named Rules
**The One Marker Rule.** Yellow is the only accent and it behaves like a highlighter: a stroke behind words, a sticky note, a focus ring, the Contact panel. No yellow text, no yellow borders, no second accent.

**The Wood and Paper Rule.** Content sits on paper or card; ground and chrome are wood. Text on wood uses only wood-text or wood-text-soft; text on paper uses ink, ink-soft or ink-label.

**The Props Are Not Palette Rule.** Prop material colors live only inside their illustrations. They never become UI fills, text colors or story tones.

## Typography

**Display Font:** Archivo (variable, width 62 to 125, weight 400 to 900), with system-ui fallback
**Body Font:** Archivo, normal width
**Label/Mono Font:** ui-monospace stack, only on the laptop screen

**Character:** One grotesque stretched to do two jobs: wide and black for the name and headings, so they read like a printed letterhead; plain and open for reading.

### Hierarchy
- **Display** (800, clamp(3.5rem, 8cqw, 7rem), 0.88, width 125%): the name on the résumé sheet only, sized off the desk's container width.
- **Headline** (750, clamp(2rem, 4.2vw, 3.25rem), 1.02, width 112%): story headings, balanced, max 16ch, the key phrase marked in yellow; sticky beside the content on wide screens.
- **Title** (700, 1.5rem, width 110%): project and role titles inside stories; 1.125rem bold for secondary roles. Object titles (sticky note, badge) use 800 at 112% to 120% width.
- **Body** (400, 1.0625rem, 1.7, max 62ch, soft ink): long prose. Fact lists drop to 0.95rem at 1.5 to 1.75.
- **Label** (700, 0.875rem, label green): definition-list labels inside stories; 600 weight for nav and metadata.
- **Screen** (mono, clamp(0.62rem, 0.9cqw, 0.78rem), 1.55): the laptop's file list only.

### Named Rules
**The Stretch Means Heading Rule.** Width above 100% is reserved for the name, headings and object titles. Body copy, captions and buttons stay at normal width.

**The Screen Owns Mono Rule.** Monospace appears only on the laptop's display. Numbers elsewhere use Archivo with tabular figures.

## Layout

The page is one centered column (max 80rem; 1rem gutters, 2rem from 640px) holding a 4rem sticky header, the desk, and a one-line footer on the wood.

From 768px the desk surface is a fixed-height field (clamp(700px, 100svh minus 8.5rem, 860px)). Each object is absolutely placed by percentage left, top and width of the desk, with its own rotation; props may hang off the edges (the lamp at -6% top, the plant at -2% left). The desk is a size container, so the name and the laptop screen scale with it (cqw). Below 768px the content objects fall into a two-column grid (1.25rem by 1rem gaps); the résumé and laptop span both columns, rotation drops to 45%, drag offsets are discarded, and the props, lamp and light overlays are hidden.

A story is a full-screen panel. Its content is one article (max 72rem; 1.25rem gutters, 2.5rem from 640px; 6rem top, 7rem from 1024px; 5rem bottom). From 1024px it splits 5:7, the headline left and sticky at 7rem, the content right. The panel scrolls on its own with contained overscroll while the page behind is locked.

## Elevation & Depth

Depth is physical. A shadow means "this lies on the desk." Paper and plastic objects carry one soft two-layer shadow tinted to the walnut's brown-black. Illustrated props (mug, plant, pencil) cast a drop-shadow filter that follows their shape instead of their box. Picking anything up lifts it: the shadow deepens and spreads and the object scales to 103.5%, and only a picked-up object rises to the top of the pile (a click leaves the stack order as it was). The lamp sits above everything, including its own light. Light is a layer too: a warm soft-light pool over the desk, and a 55% dark wash when the lamp is off. The header and story panels are flat; nothing printed on paper has a shadow.

### Shadow Vocabulary
- **Lying on the desk** (`box-shadow: 0 1px 1px rgb(25 12 4 / .3), 0 12px 24px -10px rgb(20 9 2 / .7)`): every paper, card and plastic object.
- **Held** (`box-shadow: 0 2px 2px rgb(25 12 4 / .3), 0 30px 44px -14px rgb(20 9 2 / .75)`): an object while it is dragged.
- **Prop** (`filter: drop-shadow(0 6px 8px rgb(20 9 2 / .55))`): SVG props.
- **Lamp light** (`radial-gradient(38% 50% at 84% 20%, rgb(255 222 170 / .6), rgb(255 196 128 / .26) 45%, transparent 75%)`, soft-light blend): the pool under the lamp.
- **Lamp off** (`rgb(8 4 2 / .55)` wash): the dimmed desk.
- **Book spine** (`linear-gradient(90deg, rgb(0 0 0 / .35), rgb(255 255 255 / .12) 60%, transparent)` over the left 7%).
- **Story scrim** (`rgb(20 10 4 / .5)`): the desk behind an opening or closing story.

### Named Rules
**The On-The-Desk Rule.** Only things lying on the desk cast shadows. If it is printed on paper, part of the chrome, or a story panel, it is flat.

**The Light Is a Layer Rule.** Lighting is an overlay over the whole desk, never a per-object glow.

## Shapes

Paper has nearly square corners: 1px for the sticky note, 2px for polaroids, 3px for the résumé sheet, and a book cut at 2px on the spine and 4px on the fore edge. Plastic and controls are rounder at 6px: the badge, the toy cube, and buttons. The laptop is 10px with a 3px display. The badge's clip slot and the Back to desk control are full pills. Photos inside stories use 7px corners, book thumbnails 3px. Every desk object is rotated (about -10 to 8 degrees; the plant at 20, the cube at 16). A zooming story animates from 6px corners on the object to square at full screen.

## Components

### Buttons
Printed controls on paper: solid and plain.
- **Shape:** gently rounded (6px), at least 2.75rem tall, 0.55rem icon gap, 700 at 0.95rem.
- **Primary:** ink fill, paper text; the résumé PDF.
- **Quiet:** transparent with a 1.5px inset ink outline at 22%; email, GitHub, LinkedIn. Icon-only variants tighten to 0.625rem side padding.
- **Hover / Focus:** on fine pointers only, primary darkens to #333 and quiet's outline goes full ink, both rising 1px. Press scales to 97%. Focus is the global 2px yellow outline at 3px offset.
- **On the wood:** the mobile header's résumé button is yellow with ink text.

### Text links
Ink with a 2px underline at 35% ink, offset 0.22em; on hover the underline goes full ink.

### Navigation
A sticky deep-walnut bar, 4rem tall, hairline bottom border at white 15%. Name on the left in wood text; from 768px the five story names on the right in soft wood text (600, 0.875rem), each opening its story zoomed out of the matching object. Hover brightens the text and draws a 2px yellow underline in from the left (300ms, ease-out-quart). Below 768px the links give way to the yellow Résumé button.

### Desk object (signature)
Any object on the desk. From 768px: absolutely placed, rotated, grab cursor, no text selection, no native image drag. A drag starts after 5px and tracks the pointer 1:1. On release, velocity comes from the last 80ms of samples and the object glides with friction (velocity multiplied by 0.0025 per second) while a soft spring (60 per second per pixel of overflow) pulls anything thrown past an 8px inset back inside the desk; it stops under 4px/s. A click without a drag opens the object's story; a drag that ends over a link does not follow it. Touch never drags. Reduced motion zeroes the release velocity. Hover on fine pointers scales to 101.5% (200ms).

### Story panel (signature)
A modal dialog whose panel grows out of the clicked object. Open: the panel starts laid exactly over the object (its position, size, rotation, 6px corners) and transforms to full screen in 520ms on cubic-bezier(0.32, 0.72, 0, 1); the scrim fades in over 420ms; the content rises 14px and fades in over 280ms after a 240ms delay; the object is hidden while its story is out. Close: the content fades in 120ms, then the panel shrinks back onto the object in 400ms (60ms delay) on the same curve while the scrim fades over 380ms. A close caught mid-open reverses the running animation. Reduced motion crossfades instead (180ms in, 150ms out). Escape, the Back to desk pill and the browser Back button all close it; each story owns a #hash and opens on load from a direct link. The panel takes the tone of the object it came from: card for the photos and badge, highlight for the sticky note, paper for the laptop.

### Back to desk
An ink pill (999px, 2.75rem, 700 at 0.875rem) with a close icon, sticky at the panel's top right; darkens to #333 on hover, presses to 96%.

### Résumé sheet
Paper, 3px corners, the name in display, intro, the yellow-marked internship ask, and the primary and quiet buttons. The one object that is not a link.

### Laptop
Opened flat, screen above deck: black-glass bezel and display with a three-dot bar and a monospace file list of the projects, a hinge, a keyboard drawn as a 14 by 5 grid, and a trackpad with an inset edge. Opens Work.

### Polaroid
Card-stock frame, 0.7rem border with a deeper bottom carrying a 600, 0.9rem caption; square cropped photo.

### Sticky note
Highlighter-yellow square, 1px corners, a wide 800 "Say hi" with the email under it. Opens Contact.

### Badge
A card-stock internship badge with a deep-walnut pill slot at the top, the company in wide 800, role and dates, and a hairline-divided row of result numbers. Opens Experience.

### Lamp
A brass desk lamp seen from above with a green enamel shade. Click toggles the light (aria-pressed); the bulb dims and the off wash fades in over 400ms. Dragging it carries its light pool with it.

### Props
Mug with ring stain, potted plant, pencil and a 3 by 3 Rubik's cube on #111 plastic: draggable decoration with screen-reader labels, hidden on phones.

## Do's and Don'ts

### Do:
- **Do** add new content as a new object lying on the desk, with the lying-on-the-desk shadow, a small rotation, and its own story panel in its material.
- **Do** mark one key phrase per heading with the yellow marker stroke, and switch it to an ink underline on a yellow panel.
- **Do** keep objects physical: 1:1 drag on mouse and pen, glide and spring on release, never drag on touch, and stop dead under reduced motion.
- **Do** open and close every story with the zoom from and back to its object, and crossfade under reduced motion.
- **Do** gate hover effects behind `(hover: hover) and (pointer: fine)`.
- **Do** keep text on the wood to wood-text and soft wood-text, and colored ink on paper to label green.

### Don't:
- **Don't** add a second accent color or lift prop material colors into the UI.
- **Don't** shadow anything printed on paper, the header, or a story panel.
- **Don't** use monospace outside the laptop screen, or stretched Archivo for body copy.
- **Don't** put content below the desk or lay it out as a hero over a grid of identical cards.
- **Don't** use cream paper; paper and card stay cool white against the walnut.
- **Don't** bring back the Rubik's-cube sticker palette as section colors; the toy cube is the only place those colors appear.
