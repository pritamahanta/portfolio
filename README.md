# Pritam Mahanta — Portfolio

A minimal, sculptural portfolio for software engineering, backend systems, applied AI and developer tools.

Built with React, TypeScript, Vite and native Three.js. The homepage and project case studies are statically generated, with a progressively enhanced 3D sculpture.

## Run locally

Requires Node.js 22.12+ (Node 24 LTS recommended).

```bash
npm ci
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The production build generates the HTML pages, social metadata, sitemap, robots.txt and a custom 404 page, then validates the output.

## Deployment

Configured for Vercel with `dist/` as the output directory. Canonical production domain: `https://www.pritamahanta.com/`.

See [PORTFOLIO.md](PORTFOLIO.md) for project structure, content updates and deployment instructions.
