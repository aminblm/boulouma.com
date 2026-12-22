export interface TaggedEntry {
  data: {
    tags: string[];
  };
}

export interface TagCount {
  tag: string;
  slug: string;
  count: number;
}

/** URL-safe form of a display tag: `Machine Learning` -> `machine-learning`. */
export function tagSlug(tag: string): string {
  return tag
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/[\s_]+/g, '-');
}

/**
 * Every tag in use, with its post count, ordered by popularity then alphabetically.
 *
 * Display casing comes from the first entry that used the tag, so frontmatter
 * can keep writing `AI` while the URL stays `/writing/tag/ai`.
 */
export function collectTags(entries: TaggedEntry[]): TagCount[] {
  const bySlug = new Map<string, TagCount>();

  for (const entry of entries) {
    for (const tag of entry.data.tags) {
      const slug = tagSlug(tag);
      const existing = bySlug.get(slug);

      if (existing) {
        existing.count += 1;
      } else {
        bySlug.set(slug, { tag, slug, count: 1 });
      }
    }
  }

  return [...bySlug.values()].sort(
    (a, b) => b.count - a.count || a.tag.localeCompare(b.tag),
  );
}
