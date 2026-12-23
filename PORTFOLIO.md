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
- `src/data/projects.ts` — editable project data
- `src/components/Sculpture.tsx` — procedural WebGL sculpture and local lighting
- `src/components/HeroVisual.tsx` — lazy loading and accessibility fallback

The hero uses procedurally generated geometry; no remote models or environment maps are required. Visitors who prefer reduced motion or lack WebGL receive a still image. Project statistics are the December 2026 resume snapshot and are not live counters.

The next milestone will add dedicated project case studies, project screenshots, and a downloadable resume.
