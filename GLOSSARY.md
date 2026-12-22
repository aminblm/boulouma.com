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

**Resume**:
The single document at `/resume` collecting Amin's professional history: summary, current **Projects**, **Experience**, **Education**, **Skills**, publications, awards, and references. One canonical copy; About links to it instead of repeating it.
_Avoid_: CV, curriculum vitae

**Experience**:
One role held at one company for one period, with a title, location, and the claims made about it. An Experience is not a **Project**: a Project is something built, an Experience is the job that built it.
_Avoid_: Job, position, work item

**Education**:
One degree or diploma, its institution, location, and date.
_Avoid_: School, study

**Skill**:
A named capability, grouped under a discipline (for example `FastAPI` under web technologies). Skills are listed, not ranked.
_Avoid_: Technology, tool (when the item is a practice like TDD)
