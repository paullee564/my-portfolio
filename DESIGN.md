---
name: Paul Lee Portfolio
description: A solved Rubik's cube you can turn, set on black plastic; six flat sticker colors, one per section.
colors:
  plastic: "#121212"
  plastic-raised: "#1c1c1c"
  plastic-line: "#2a2a2a"
  plastic-gap: "#070707"
  body: "#f2f2ee"
  body-soft: "#b3b3ad"
  sticker-ink: "#141414"
  sticker-ink-light: "#ffffff"
  sticker-white: "#f2f2ee"
  sticker-yellow: "#ffd500"
  sticker-blue: "#0b5bc9"
  sticker-orange: "#ff5f14"
  sticker-green: "#00a865"
  sticker-red: "#d0233f"
  blue-on-body: "#6aa2f2"
  orange-on-body: "#ff7a3d"
  green-on-body: "#2fd08e"
  red-on-body: "#ff5c74"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(4rem, 12vw, 8rem)"
    fontWeight: 800
    lineHeight: 0.88
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 125"
  headline:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4.6vw, 3.5rem)"
    fontWeight: 750
    lineHeight: 1
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 112"
  title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.33
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 110"
  lead:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.375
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
rounded:
  swatch: "3px"
  sticker: "clamp(3px, 0.8vw, 6px)"
  caption: "4px"
  control: "6px"
  action: "7px"
  face: "clamp(8px, 1.6vw, 12px)"
spacing:
  gap: "clamp(4px, 1vw, 7px)"
  gutter: "16px"
  gutter-wide: "32px"
  section: "64px"
  section-wide: "80px"
  container: "80rem"
components:
  button-primary:
    backgroundColor: "{colors.sticker-orange}"
    textColor: "{colors.sticker-ink}"
    rounded: "{rounded.action}"
    padding: "0 1.15rem"
    height: "3rem"
  button-primary-hover:
    backgroundColor: "{colors.orange-on-body}"
  button-quiet:
    backgroundColor: "{colors.plastic-raised}"
    textColor: "{colors.body}"
    rounded: "{rounded.action}"
    padding: "0 1.15rem"
    height: "3rem"
  side-button:
    backgroundColor: "{colors.plastic}"
    textColor: "{colors.body-soft}"
    rounded: "{rounded.control}"
    padding: "0 0.7rem"
    height: "2.25rem"
  side-button-active:
    backgroundColor: "{colors.plastic-raised}"
    textColor: "{colors.body}"
  nav-link:
    textColor: "{colors.body-soft}"
    typography: "{typography.label}"
    padding: "0.5rem 0.75rem"
  cut-caption:
    rounded: "{rounded.caption}"
    padding: "0.35rem 0.6rem"
  face:
    backgroundColor: "{colors.plastic-gap}"
    rounded: "{rounded.face}"
    padding: "{spacing.gap}"
---

# Design System: Paul Lee Portfolio

## Overview

**Creative North Star: "The Solved Cube"**

The site is a Rubik's cube held up against black plastic. The page ground is the cube's body; every surface that carries content is a flat sticker in one of six cube colors, separated by the near-black plastic gap. A visitor turns the cube in the hero to preview six ideas, one per face, then reads the full detail in plain sections below, each wearing its face's color as its only accent.

Density is low and type is loud. One grotesk family carries everything, with the width axis doing the work other systems hand to a second typeface: expanded and heavy for the name and the cube's big type, normal width for reading. Color is never decorative; it is a key. Each section owns one face, and that color appears in its swatch, its heading's last words, its labels and tags, and nowhere else.

The world is flat on purpose. Stickers have small, squarish corners and no depth beyond the 3D cube itself. Photos and big type that span several stickers are cut by the plastic gaps drawn over them, so the grid of nine is never broken.

**Key Characteristics:**
- Near-black plastic ground; six flat sticker colors, one per section.
- One family (Archivo), hierarchy by width axis and weight.
- A 3×3 sticker grid with plastic gaps cut through anything that spans it.
- Small squarish radii; nothing reaches pill shape.
- No gradients, glows, or elevation shadows; the only real depth is the rotating CSS 3D cube.

## Colors

Six saturated cube stickers on a neutral black-plastic body, each sticker paired with a lifted "on-body" variant for text on black.

### Primary
- **Cube Orange** (sticker-orange): the single action color. Fills the résumé button and the "looking for" swatch in the hero; owns the Experience face. Text on it is sticker ink.

### Secondary (the six faces)
- **Sticker White** (sticker-white): the front face, "Hi". Same value as body text.
- **Sticker Yellow** (sticker-yellow): the About face. Also the text-selection color.
- **Sticker Blue** (sticker-blue): the Work face; white ink on the sticker; text on black uses **Sky Blue** (blue-on-body).
- **Sticker Green** (sticker-green): the Life face; text on black uses **Mint** (green-on-body).
- **Sticker Red** (sticker-red): the Contact face; white ink on the sticker; text on black uses **Coral Red** (red-on-body).
- **Lifted Orange** (orange-on-body): Experience accents on black, and the primary button's hover.

### Neutral
- **Black Plastic** (plastic): page ground, header, mobile nav.
- **Raised Plastic** (plastic-raised): quiet buttons and the pressed side button.
- **Plastic Seam** (plastic-line): every hairline: section rules, header and nav borders, 1px inset outline on quiet controls.
- **Gap Black** (plastic-gap): the gap between stickers inside a face, and the face's own frame.
- **Sticker Paper** (body): primary text on black and the focus ring.
- **Worn Paper** (body-soft): secondary text, nav links at rest, captions, meta.
- **Sticker Ink** (sticker-ink): text on white, yellow, orange, and green stickers.

### Named Rules
**The One Face, One Color Rule.** Every section is assigned exactly one face color (About yellow, Work blue, Experience orange, Life green, Contact red; the hero is white). Within that section the color appears only as its swatch, the heading's emphasized words, list labels, tags, and stat numerals. A section never borrows another face's color.

**The Two Values Per Hue Rule.** A face color has a sticker value (fills) and an on-body value (text on black). Sticker blue and sticker red are fill colors only; never set text on black in them. Use the on-body variant.

## Typography

**Display Font:** Archivo (with system-ui, sans-serif), loaded from Google Fonts with the full width axis (62–125) and weights 400–900.
**Body Font:** Archivo, same family.

**Character:** One grotesk stretched and squeezed. Expanded heavy cuts read as stamped onto plastic; the normal-width body reads quietly beneath.

### Hierarchy
- **Display** (800, width 125, clamp 4–8rem, line-height 0.88): the name in the hero only, set title case on two lines.
- **Poster** (800, width 125, sized to the sticker row): the cube's big type. A line of big type is 0.78 of one sticker row and its line-height is one row plus one gap, so each line owns one row of stickers and only vertical gaps cross it. Mid-size poster lines are 0.21 of a row.
- **Headline** (750, width 112, clamp 2–3.5rem, line-height 1, max 18ch, balanced): section headings, sticky beside the content on wide screens; the last words take the face's on-body color.
- **Title** (700, width 110, 1.5rem): project and role names.
- **Stat** (800, width 118, 1.875rem, tabular numerals, face on-body color): result numbers in Experience.
- **Lead** (400, 1.25rem rising to 1.5rem, max 34ch): the hero intro line.
- **Body** (400, 1.0625rem, line-height 1.7, max 62ch, soft color, strong runs in full body color): reading prose.
- **Label** (700, 0.875rem, face on-body color, sentence case): definition-list terms such as "Reading" or "On repeat".

### Named Rules
**The Width Is the Voice Rule.** Hierarchy comes from Archivo's width axis and weight, never a second family. Expanded (110–125) for anything announced; normal width for anything read.

**The Row-Locked Type Rule.** Type painted across a cube face is sized to sticker rows so plastic gaps never slice through a letter horizontally. Small type on a face stays inside a single sticker's width.

## Layout

A single centered column, max 80rem, with 16px side gutters rising to 32px from 640px. The hero is text-then-cube on a stack and splits into text beside a 32rem cube column from 1280px. Below it, five sections, each separated by a plastic-seam rule with 64px (80px from 640px) vertical padding; from 1024px each section is a 5:7 grid with its heading sticky on the left.

The cube is sized `min(25rem, 100vw − 9rem)`; below 640px its perspective deepens and sticker labels hide. Navigation moves from header links (768px and up) to a bottom tab bar on phones that stays hidden while the hero cube is on screen. Lists inside sections use plastic-seam dividers and generous 32px item padding rather than cards.

## Elevation & Depth

The system is flat. No surface casts an elevation shadow and nothing uses gradients or glows. Depth exists in exactly one place: the hero cube, a real CSS 3D object with perspective that turns on drag and snaps to the nearest face.

`box-shadow` appears only as a drawing tool, never as depth:
- **Gap spread** (`0 0 0 var(--gap) #070707`): paints the plastic gap around transparent cut lines laid over a photo or a big-type block, so the 3×3 grid reads through it.
- **Seam outline** (`inset 0 0 0 1px` plastic-line): a 1px hairline on quiet buttons and the pressed side button, standing in for a border.

### Named Rules
**The Flat Sticker Rule.** Stickers are flat color. Hover darkens a sticker by mixing 14% black into its color; it never lifts, glows, or gains a shadow.

## Shapes

Squarish with small corners, like real stickers. A face is rounded 8–12px; stickers and cut blocks 3–6px, both scaling with the viewport; swatches 3px; the caption tag 4px; side buttons 6px; actions 7px. Nothing is pill-shaped.

The recurring silhouette is the 3×3 grid: the cube faces, the header's mini solved-face mark, and the 12px square swatch that keys every nav link, side button, and section. Anything larger than one sticker is a cut block: one image or color field with the gap grid drawn over it.

## Components

### Buttons
Solid and sticker-cut: small radius, heavy label, no lift.
- **Shape:** gently squared (7px), 3rem tall, icon plus label at 0.95rem/700.
- **Primary:** cube orange fill with sticker ink. One per view: the résumé. Hover shifts to lifted orange over 200ms.
- **Quiet:** raised plastic with a 1px seam outline and paper text; email, GitHub, LinkedIn. Icon-only quiet buttons narrow their padding and carry an aria-label. Hover raises the fill one step (#262626).
- **Focus:** a 2px paper outline offset 3px, site-wide.

### Side Buttons (cube controls)
- **Style:** 2.25rem tall, 6px radius, 0.85rem/600, a face swatch then the side's name; transparent at rest in worn paper.
- **State:** hover and pressed both fill with raised plastic and full paper text; pressed adds the seam outline and `aria-pressed`.

### Navigation
- **Header:** sticky black-plastic bar, 64px, seam rule beneath; the mini solved face plus name on the left. Links are 0.875rem/600 in worn paper; hover brightens to paper while a 2px underline in that section's sticker color scales in from the left (300ms, ease-turn).
- **Mobile:** a five-column bottom bar, swatch above label at 0.72rem/600, sliding away (350ms, ease-turn) while the hero is visible. The résumé appears as a compact primary button in the header.

### Cards / Containers
There are no cards. Content below the hero sits directly on black plastic, organized by seam rules and the section grid.

### The Cube (signature component)
Six faces of 3×3 stickers on a gap-black frame, each face carrying one idea: a photo cut across all nine stickers with a small sticker-colored caption tag, or poster type locked to sticker rows with one small line inside a single sticker. Faces that link show an arrow in the top-right sticker that nudges up-right on hover; photo faces zoom 3% over 600ms. Turning uses `cubic-bezier(.16, 1, .3, 1)` over 750ms; dragging disables the transition; only the facing side is interactive. Reduced motion removes all transitions.

## Do's and Don'ts

### Do:
- **Do** give every new section one face color and use its on-body variant for text accents on black.
- **Do** build anything that spans stickers as a cut block, with the plastic gap drawn over it.
- **Do** lock big type on a face to sticker rows (0.78 × row size, line-height row + gap).
- **Do** set hierarchy with Archivo's width axis: 125 for display and poster, 112 for headings, 110 for titles, normal for body.
- **Do** keep the single primary action in cube orange with sticker ink.
- **Do** use ease-turn (`cubic-bezier(.16, 1, .3, 1)`) for movement and 200–250ms ease for color changes, and honor reduced motion.

### Don't:
- **Don't** add gradients, glows, bezels, meters, or elevation shadows; box-shadow is only for painting gaps and 1px seams.
- **Don't** round anything into a pill; corners stop at 12px on a face and 7px on a control.
- **Don't** set text on black in sticker blue or sticker red.
- **Don't** introduce a second typeface or a seventh accent color.
- **Don't** wrap section content in cards; use seam rules and the section grid.
