# boulouma.com

The personal site of Amin Boulouma: long-form writing and project notes on AI, software development, and design. This glossary pins down the site's content vocabulary so templates, routes, and copy use one set of terms.

## Language

**Writing**:
The collection and section of long-form **Posts**, served at `/writing`. Named for the act rather than the format.
_Avoid_: Blog, articles section

**Post**:
A single long-form entry in **Writing** — a guide, workshop, or essay. Carries a title, description, publication date, optional subtitle, and **Tags**.
_Avoid_: Article, blog post, entry

**Project**:
A thing that was built, with its own page and case-study body. Distinct from a **Post**: a Project has a year, stack, status, and links, and is never a tagged Post.
_Avoid_: Portfolio item, work, case study

**Tag**:
A free-form label on a **Post**, used to group writing at `/writing/tag/[tag]`. Flat and non-hierarchical; display casing is preserved while the URL uses a lowercase slug.
_Avoid_: Category, topic, keyword

**Draft**:
A **Post** marked `draft: true`. Visible in local development, excluded from production builds, feeds, sitemap, and Open Graph generation.
_Avoid_: Unpublished, WIP
