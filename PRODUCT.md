# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Recruiters and software engineers screening candidates for Summer 2027 software engineering internships. They arrive from a résumé, LinkedIn, or an application link, skim for under a minute, and decide whether Paul is worth a phone screen. Success is that they open the résumé PDF or send an email.

## Product Purpose

The personal portfolio of Paul Lee, a UVA computer science student (Class of 2028, 3.92 GPA). It shows shipped work, internship results, and a bit of personality so a screener remembers him among similar candidates.

## Positioning

Concrete, measured engineering results at student scale: agents built and evaluated at Lockheed Martin (Zeta Associates), a test-first nutrition pipeline with 210 backend tests, and apps that serve the UVA community. A memorable human detail no other candidate has: he holds a CDL and drives transit buses for University Transit Service.

## Operating Context

Read on laptops during recruiting review and on phones from LinkedIn. Usually read once, quickly, alongside a résumé.

## Capabilities and Constraints

- Single-page React 19 + TypeScript + Vite + Tailwind v4 site; no UI or animation libraries.
- All editable content lives in `src/content.ts`; the layout must keep rendering from that data so Paul can update it without touching components.
- Résumé at `public/Paul-Lee-Resume.pdf`; images in `public/images/`.

## Brand Commitments

Name: Paul Lee. Voice: plain, specific, first person, no hype. The bus/transit theme and the dark mode toggle are not binding and may be removed.

## Evidence on Hand

Everything in `src/content.ts` (projects, roles with metrics, education, facts, stack, personal photos, reading, song). Photos: `public/images/paullee.jpg` (hero), `paul-portrait.jpg` (in UTS bus), `baking.jpg`, `lake.jpg`, `caving.jpg`, `mistborn-cover.jpg`. No project screenshots, testimonials, or repo links per project exist; do not invent them.

## Product Principles

1. Skimmable in 30 seconds: role sought, strongest results, and contact are obvious without scrolling far.
2. Prove with numbers already on hand; never inflate or invent claims.
3. Personality through real details (photos, the bus job), not decoration or gimmicks.
4. Must not look templated or AI-generated, and must not look plain or corporate.

## Accessibility & Inclusion

WCAG AA contrast, keyboard navigable, reduced-motion respected.
