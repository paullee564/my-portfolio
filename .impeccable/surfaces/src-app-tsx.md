---
version: 1
slug: "src-app-tsx"
primary_target: "src/App.tsx"
related_targets: ["src/sections","src/components"]
---

# Surface: portfolio home (single page)

Mode: Experience. Audience: recruiters and SWE screeners for Summer 2027 internships; success is opening the résumé or emailing. Constraint: renders from src/content.ts.

User pins (2026-11-27): replacing the cube, chose "The desk: a top-down view of your desk, covered in real objects you can pick up and drag; clicking an object opens its story." Then: "a desk full of objects and the user can click on one and it expands to the whole screen and there's an animation per zoom in and out", and "a normal desk with like little details and maybe a lamp or laptop" instead of the blueprint mat.

## Direction contract

THESIS: Paul's workbench seen from above. Every object on it is real content (résumé, photos, project index cards, internship badge, book, sticky note) that you can pick up and throw; the detail reads below on sheets of paper. Refuses the hero-plus-card-grid page, the cream-and-wood desk cliché, and the previous cube.

OWN-WORLD: A dark walnut desk with long stretched grain, a brass desk lamp casting a warm pool of light (click to switch off and dim the desk), a laptop opened flat showing the projects, a coffee mug with a ring, a potted plant, a pencil, a Rubik's cube. Paper, polaroids, a clip badge, a book and a highlighter-yellow sticky note lie on it with soft offset drop shadows. Cool white paper, ink black text, one accent: highlighter yellow. Archivo, expanded for display; mono only on the laptop screen.

STORY: Visitor sees the name and the 2027 ask on the résumé at once, scans the desk, clicks an object; it zooms to fill the screen with that story, and Back to desk zooms it home. The whole site is the desk; nothing scrolls below it.

FIRST VIEWPORT: The résumé sheet top-left ("Paul Lee" huge, intro, highlighted ask, Résumé (PDF) primary plus email/GitHub/LinkedIn), coffee on its corner; the laptop centre with the Say hi sticky on its deck; lamp top-right lighting the snow polaroid; bus polaroid, Mistborn, internship badge, baking polaroid and cube along the bottom; plant and pencil bottom-left.

FORM: The desk, seed: none (pinned) — "a top-down view of your desk, covered in real objects you can pick up and drag; clicking an object opens its story." Then: "a desk full of objects and the user can click on one and it expands to the whole screen and there's an animation per zoom in and out", and "a normal desk with like little details and maybe a lamp or laptop" instead of the blueprint mat. Signature interactions: (1) click zoom: the object's outline grows and un-rotates into a full-screen story in its own material (520ms, cubic-bezier(.32,.72,0,1)), text fades in as it lands; closing fades text then shrinks back onto the object (400ms); reversible mid-flight; Escape, Back and #hash links work; reduced motion crossfades. (2) mouse/pen drag tracks 1:1, release glides with friction, a spring returns anything thrown off the desk; only picked-up objects rise to the top. Touch never drags; phones show a two-column scatter.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
