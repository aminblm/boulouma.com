# Agent-terminal identity: violet/cyan spectrum, mono chrome, dark first

The site's interface is a terminal that belongs to an agent, not a magazine. Chrome, headings and metadata are set in Geist Mono; body prose stays in Geist Sans for long-form reading. The palette is a violet→cyan spectrum on near-black: violet is the model, cyan is tooling and data, lime means an agent is alive, and amber/rose stay reserved for warnings and errors. Dark is the default identity, with a paper-terminal light theme behind the toggle.

This is the third visual direction the site has had: an editorial serif look, then a phosphor-green terminal, now the spectrum. The terminal bones were right both times; what changed is the colour language and the amount of designed interaction.

## Considered Options

- **Keep phosphor green** — the classic hacker signal, but it reads as a 2010s terminal rather than an AI/agentic product, and one hue has to carry every meaning.
- **Cyan/teal only** — colder and more "data", but flattens model and tooling into the same signal.
- **Full cyberpunk** (glitch, neon, chrome) — maximum atmosphere, minimum readability on 50–70 KB guides.
- **Violet + cyan spectrum on mono chrome (chosen)** — two accents with distinct meanings, a gradient that works as a brand mark, and a palette that survives both themes without repainting components.

## Consequences

- Semantic tokens (accent, accent-2, success, warn, danger) are the only colours components may use; the raw palette lives in `global.css` and is mirrored only where CSS variables cannot reach (the canvas OG images and the static favicon).
- The signature gradient appears on markers, hairlines, hover glow and generated images, so the identity is consistent without decorating every surface.
- Atmosphere is CSS-only: aurora, dot grid, scanlines, grain, clip-based typing, scroll-driven reveal where supported. Every effect is disabled under `prefers-reduced-motion`.
- Interactions that hide behind JavaScript are limited to the command palette, card spotlight and reading progress; navigation, theme and copy buttons all remain usable without the palette.
