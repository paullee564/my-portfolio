---
version: 1
slug: "src-app-tsx"
primary_target: "src/App.tsx"
related_targets: ["src/sections","src/components"]
---

# Surface: portfolio home (single page)

Mode: Experience. Audience: recruiters and SWE screeners for Summer 2027 internships; success is opening the résumé or emailing. Constraint: renders from src/content.ts.

User pin (mid-build, quoted): "a rubik's cube theme where it lets the user rotate and each side has different information". Then chose "Cube hero + page": the rotating cube is the hero; full skimmable sections stay below.

## Direction contract

THESIS: Paul as a solved cube you can turn. Six faces, nine stickers each, each face previews one section; the detail reads below. Refuses the category's hero-plus-card-grid page and the old transit costume.

OWN-WORLD: Near-black plastic body as page ground and sticker gaps. Six flat sticker colors, one per face: white, yellow, blue, orange, green, red. Squarish stickers with small radius; no shadows, gradients, glows, pills, bezels, or meters. Photos cut across stickers by plastic gaps. One grotesk family (Archivo, expanded wide for display), tabular numerals.

STORY: Visitor sees who Paul is and the 2027 ask in one glance, turns the cube to scan proof per face (GPA, agent results, tests, projects, the bus job), then emails or opens the résumé.

FIRST VIEWPORT: Left on black: "Paul Lee" in huge expanded type (title case, deliberate), one-line intro, the internship ask, résumé (primary) plus email/GitHub/LinkedIn. Below 1280px the cube stacks under the text. Cube at a three-quarter angle: white front (snow portrait across all nine stickers, "Hi, I’m Paul"), yellow side (3.92 GPA), green top (bus photo). Each side holds one idea, big type set one line per sticker row or one photo, and links to its section; six labeled side buttons and "Drag the cube or pick a side" below.

FORM: Solved Cube, position 7 on the grounded list, seed:bd3f201285cc5c2c, extended by the user pin above. Signature interaction: drag (pointer/touch) or side buttons rotate the CSS 3D cube, which snaps to the nearest face; only the facing side is interactive (others inert); reduced motion removes the transition.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
