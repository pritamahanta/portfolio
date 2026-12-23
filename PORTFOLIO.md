# Pritam Mahanta — portfolio

A minimal, sculptural portfolio built with React, TypeScript, Vite and Three.js.

## Development

Requires Node.js 22.12+ (Node 24 LTS recommended).

```sh
npm ci
npm run dev
```

Run `npm run build` for type checking and the production build; `npm run preview` serves the build locally.

## Structure

- `src/App.tsx` — page structure and navigation
- `src/styles.css` — visual identity and responsive layout
- `src/data/projects.ts` — editable project data, metrics and external links
- `src/components/ProjectGallery.tsx` — responsive editorial project gallery
- `src/data/profile.ts` — resume-backed experience and achievement data
- `src/components/Background.tsx` — experience, achievements, and about sections
- `src/components/Sculpture.tsx` — procedural WebGL sculpture and local lighting
- `src/components/HeroVisual.tsx` — lazy loading and accessibility fallback

The hero uses procedurally generated geometry; no remote models or environment maps are required. Visitors who prefer reduced motion or lack WebGL receive a still image. Animated rendering pauses outside the viewport, when the document is hidden, or when the visitor presses Pause. Sections have progressively enhanced, reduced-motion-aware entrance animations. Project statistics are the December 2026 resume snapshot and are not live counters.

The work gallery uses the published CF Performance Mirror Timings screenshot. CodeTrail uses a labeled architecture illustration; Pash uses a labeled command example, not screenshots. Experience, contest ranks and education are taken from the December 2026 resume; programming rank tiers are dated, not fetched live. The next milestone will add dedicated project case studies and a downloadable resume.
