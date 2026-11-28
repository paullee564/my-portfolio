---
version: 1
slug: "src-app-tsx"
primary_target: "src/App.tsx"
related_targets: ["src/sections","src/components"]
---

# Surface: portfolio home (single page)

Mode: Experience. Audience: recruiters and SWE screeners for Summer 2027 internships; success is opening the résumé or emailing. Constraint: renders from src/content.ts.

User pins (2026-11-27): then "a 3d style desk setup" built with Three.js, "better expanded to a room" that "better incorporates running, baking and other hobbies", and story formats that are less "uninteresting". Earlier pins: replacing the cube, chose "The desk: a top-down view of your desk, covered in real objects you can pick up and drag; clicking an object opens its story." Then: "a desk full of objects and the user can click on one and it expands to the whole screen and there's an animation per zoom in and out", and "a normal desk with like little details and maybe a lamp or laptop" instead of the blueprint mat.

## Direction contract

THESIS: Paul's room at night, in real 3D. Every object in it is a door to a story: the laptop is the work, the badge is the internship, the shoes, dumbbells, donuts, book, cube and model bus are the life. Each story opens in the language of its object. Refuses the hero-plus-card-grid page and a flat list of hobbies.

OWN-WORLD: A cut-away corner room built from simple Three.js shapes: slate-blue walls, oak floor, rust rug, walnut desk under a brass lamp with a green shade that really lights the scene (click to switch off), a night window, bookshelf, cork board, framed photos, plant, side table. Warm lamp against cool moonlight. HTML on top uses paper, ink and one highlighter yellow; Archivo, expanded for display.

STORY: Visitor reads the intro card (name, the 2027 ask, Résumé), looks around the room, hovers to see what things are, clicks one: the camera flies to it and its story zooms open; closing flies back out.

FIRST VIEWPORT: Intro card top-left over the room (paper, "Paul Lee" huge, intro, highlighted ask, Résumé primary); the room rendered right of it in a three-quarter view: shelf and cork board on the left wall, desk with lit laptop, framed photos and window on the back wall, donut table, rug with dumbbells, shoes by the wall. Hint bottom-right.

FORM: The room, seed: none (pinned) — "i like the three.js idea ... better expanded to a room". Signature interactions: hover glow plus a label; click flies the camera in (850ms ease-in-out) then the story zooms out of the object's on-screen outline; close zooms back and flies home (900ms); lamp toggles the lights; limited orbit drag. Stories: laptop opens a code window with project tabs and READMEs; badge opens the ID badge beside a results readout; photos and hobby objects open a dark album page with prints and hobby tags that flash when targeted; sticky opens a giant note; snow photo opens a profile. No WebGL: the flat walnut desk stands in.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
