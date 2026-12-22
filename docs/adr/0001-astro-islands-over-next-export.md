# Astro with React islands over Next.js static export

The site is a content-first static site whose only genuinely interactive pieces are a theme toggle, a mobile navigation sheet, a table of contents, and code copy buttons. We use Astro as the generator and React only for isolated islands, rather than Next.js with `output: 'export'` or a Vite + React single-page app.

## Considered Options

- **Next.js static export** — the default home of shadcn/ui, but its server features are unavailable under static export, and the App Router still ships a React client runtime into pages that are almost entirely prose.
- **Vite + React SPA** — simplest mental model, but it ships a JavaScript bundle to render text, and SEO and social previews suffer.
- **Astro + React islands (chosen)** — zero JavaScript by default, React exactly where state is needed, Markdown/MDX content collections validated with Zod at build time, and shadcn/ui components work unmodified inside islands.

## Consequences

- Interactive UI must be written as self-contained React components under `src/components/islands/`; Astro components cannot hold client state.
- Content is validated at build time, so malformed frontmatter fails the build instead of producing a broken page.
- Output is static HTML/CSS/JS deployed to Cloudflare Pages; there is no server runtime to add later without changing the deployment model.
