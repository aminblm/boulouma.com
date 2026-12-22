# boulouma.com

Personal site of Amin Boulouma — writing and project notes on AI, software development, and design.

Static site built with [Astro](https://astro.build) and React islands, styled with Tailwind CSS v4 and shadcn/ui components. Deployed to Cloudflare Workers as static assets.

## Stack

| Layer | Choice |
| --- | --- |
| Generator | Astro 7 (static output) |
| Interactivity | React 19 islands (theme toggle, mobile nav, command palette, table of contents) |
| Styling | Tailwind CSS v4 with CSS-variable theme tokens |
| Components | shadcn/ui (Button, Badge, Card, Dialog, Separator, Sheet, Collapsible) |
| Content | Astro content collections — Markdown and MDX with Zod schemas |
| Type | Instrument Serif, Geist Sans, Geist Mono (self-hosted via Fontsource) |
| OG images | `astro-og-canvas`, generated at build time |
| Tests | Vitest (unit tests for `src/lib`) |

## Commands

```bash
npm install        # install dependencies
npm run dev        # local dev server (http://localhost:4321)
npm run build      # production build to dist/
npm run preview    # preview the production build
npm run check      # astro check (types + templates)
npm test           # vitest run
```

## Structure

```
src/
├── content/
│   ├── writing/      # Posts (Markdown / MDX)
│   └── projects/     # Projects (MDX)
├── components/
│   ├── ui/           # shadcn/ui primitives
│   ├── islands/      # React islands (hydrated on the client)
│   ├── mdx/          # Callout, Steps, Figure — available in MDX posts
│   └── *.astro       # Header, Footer, PostCard, ProjectCard
├── layouts/          # BaseLayout, PostLayout, ProjectLayout
├── lib/              # Pure helpers (i18n, reading time, posts, tags, format)
├── pages/            # Routes
├── styles/global.css # Tailwind entry + theme tokens + prose styles
└── content.config.ts # Collection schemas
```

## Design

Dark-first, mono chrome, violet→cyan spectrum. Body prose stays in a legible sans; UI, headings and metadata are monospace. Violet means model, cyan means tooling/data, lime means an agent is alive, amber and rose are warnings and errors.

Overengineered on purpose, but only where it earns its keep: `⌘K`/`/` command palette (fuzzy search, recents, in-page sections), `?` shortcut sheet, `g h/w/p/a` route sequences, `t` theme toggle, shared-element view transitions, cursor spotlight on cards, scroll-driven reveals where the browser supports them, reading progress, and a language tab on code blocks. Every animation is disabled under `prefers-reduced-motion`.

## Content

Add a post by creating a file in `src/content/writing/`. The filename becomes the URL slug.

```mdx
---
title: "Post title"
subtitle: "Optional deck"
description: "One-sentence summary used for cards, meta tags, and feeds."
publishedAt: 2026-12-20
tags: ["AI", "Tooling"]
draft: false
featured: false
lang: en
---

Body starts at `##` — the title is rendered from frontmatter.
```

MDX posts can use `<Callout type="note|warn|tip">`, `<Steps>`, and `<Figure>` without importing them.

Projects live in `src/content/projects/` and use the schema in `src/content.config.ts`.

The resume lives at `/resume`, rendered from `src/data/cv.ts` plus the projects collection.

## Deploy

Cloudflare Workers (static assets) connected to this repository:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Output directory: `dist` (declared in `wrangler.jsonc` under `assets.directory`)
- Node version: pinned by `.node-version` (Node 24 LTS). Astro 7 requires Node >= 22.23.4.

`wrangler.jsonc` deliberately declares assets only: the site is fully static, so no Worker script or Astro Cloudflare adapter is involved. Without that file, `wrangler deploy` auto-configures the Workers adapter, which prerenders routes inside a sandbox where build-time file reads (the OG image fonts) fail.

`public/_headers` sets immutable caching for `/_astro/*` and baseline security headers.

## Docs

- [GLOSSARY.md](./GLOSSARY.md) — content vocabulary
- [docs/adr/0001-astro-islands-over-next-export.md](./docs/adr/0001-astro-islands-over-next-export.md) — why Astro rather than Next static export
- [docs/adr/0002-agent-terminal-identity.md](./docs/adr/0002-agent-terminal-identity.md) — the spectrum palette, mono chrome, and dark-first identity
