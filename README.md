# boulouma.com

Personal site of Amin Boulouma — writing and project notes on AI, software development, and design.

Static site built with [Astro](https://astro.build) and React islands, styled with Tailwind CSS v4 and shadcn/ui components. Deployed to Cloudflare Pages.

## Stack

| Layer | Choice |
| --- | --- |
| Generator | Astro 7 (static output) |
| Interactivity | React 19 islands (theme toggle, mobile nav, table of contents) |
| Styling | Tailwind CSS v4 with CSS-variable theme tokens |
| Components | shadcn/ui (Button, Badge, Card, Separator, Sheet, Collapsible) |
| Content | Astro content collections — Markdown and MDX with Zod schemas |
| Type | Instrument Serif, Geist Sans, Geist Mono (self-hosted via Fontsource) |
| OG images | `astro-og-canvas`, generated at build time |
| Tests | Vitest (unit tests for `src/lib`) |

## Commands

```bash
pnpm install       # install dependencies
pnpm dev           # local dev server
pnpm build         # production build to dist/
pnpm preview       # preview the production build
pnpm check         # astro check (types + templates)
pnpm test          # vitest run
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

## Deploy

Cloudflare Pages, connected to this repository:

- Build command: `pnpm build`
- Output directory: `dist`
- Node version: pinned by `.node-version`

`public/_headers` sets immutable caching for `/_astro/*` and baseline security headers.

## Docs

- [GLOSSARY.md](./GLOSSARY.md) — content vocabulary
- [docs/adr/0001-astro-islands-over-next-export.md](./docs/adr/0001-astro-islands-over-next-export.md) — why Astro rather than Next static export
