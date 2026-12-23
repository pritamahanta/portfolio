# Pritam Mahanta — portfolio

A minimal, sculptural portfolio built with React, TypeScript, Vite and native Three.js.

## Development

Requires Node.js 22.12+ (Node 24 LTS recommended).

```sh
npm ci
npm run dev
```

Run `npm run build` for type checking, the production build and static page generation; `npm run preview` serves the build locally. Deploy only `dist/`.

## Structure

- `src/App.tsx` — page structure and navigation
- `src/styles.css` — visual identity and responsive layout
- `src/data/projects.ts` — editable project data, metrics and external links
- `src/components/ProjectGallery.tsx` — responsive editorial project gallery
- `src/data/profile.ts` — resume-backed experience and achievement data
- `src/components/Background.tsx` — experience, achievements, and about sections
- `src/data/caseStudies.ts` — project case-study content, technical flows and limitations
- `src/components/CaseStudyPage.tsx` — case-study page UI
- `public/resume/Pritam_Mahanta_Resume.pdf` — original December 2026 resume (approved for public download)
- `src/components/Sculpture.tsx` — procedural WebGL sculpture and local lighting
- `src/components/HeroVisual.tsx` — idle/viewport-gated lazy loading and accessibility fallback
- `src/prerender.tsx` and `scripts/prerender.mjs` — generate crawlable homepage and project HTML at build time
- `scripts/check-build.mjs` — verify static pages, metadata, sitemap and local assets
- `src/routes.ts` — static URL helpers, page metadata and legacy hash-link compatibility
- `vercel.json` — Vercel build and static hosting configuration

The hero uses procedurally generated geometry; no remote models or environment maps are required. Visitors who prefer reduced motion, request reduced data usage (where supported), or lack WebGL receive a still image. The 3D engine loads only when the hero is in view, the page is visible, and the browser has idle time (with a bounded timeout). Native Three.js replaces React Three Fiber and Drei; the core and renderer are independently cached lazy chunks. The still and screenshot are lossless WebP assets. Animated rendering pauses outside the viewport, when the document is hidden, or when the visitor presses Pause. Sections have progressively enhanced, reduced-motion-aware entrance animations. Project statistics are the December 2026 resume snapshot and are not live counters.

The work gallery uses the published CF Performance Mirror Timings screenshot. CodeTrail uses a labeled architecture illustration; Pash uses a labeled command example, not screenshots. Experience, contest ranks and education are taken from the December 2026 resume; programming rank tiers are dated, not fetched live. Project case studies have clean URLs such as `/projects/codetrail/`. Older hash URLs such as `#/projects/codetrail` redirect to the equivalent static page when JavaScript runs. The resume is the original PDF, including the phone number approved for public download. The homepage and all three case studies are prerendered and hydrated, with no API or server required. Each has its own title, description, canonical URL and Open Graph metadata. The site also includes a custom 404 page, social preview, sitemap and robots.txt.

## Deploy to Vercel

Production canonical domain: **https://www.pritamahanta.com/**.

1. Push the final commit to `main`.
2. In Vercel, create a project by importing `pritamahanta/portfolio` from GitHub.
3. Use the Vite framework preset, Node.js 24.x, install command `npm ci`, build command `npm run build`, and output directory `dist`. The repository's Vercel config sets the install/build commands and output directory. Do not add an SPA catch-all rewrite: the static project pages and 404 must be served individually.
4. Deploy. In project Settings → Domains, add `www.pritamahanta.com` and `pritamahanta.com`. Follow Vercel's exact DNS instructions at your registrar, and configure the apex domain to redirect to the www domain. Keep existing unrelated DNS records, especially mail records.
5. Once Vercel verifies DNS and HTTPS, open the homepage, all three case-study URLs, resume download, `/sitemap.xml`, `/robots.txt`, and a nonexistent URL. Confirm the latter returns HTTP 404.
6. Optionally verify domain ownership in Google Search Console and submit `https://www.pritamahanta.com/sitemap.xml`.

The confirmed domain is the default canonical origin; set `SITE_URL` at build time only if the production domain changes, and update the branded share image accordingly. Vercel preview builds emit noindex metadata and a restrictive robots.txt when system environment variables are enabled.

Run `npm run check:build` after building to validate the generated site. The validation also runs automatically at the end of `npm run build`.
