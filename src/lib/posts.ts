export interface PostLike {
  data: {
    publishedAt: Date;
    draft?: boolean;
  };
}

/**
 * The entries that are allowed on the site, newest first.
 *
 * Drafts are dropped only in production so `astro dev` still previews them.
 */
export function selectPosts<T extends PostLike>(entries: T[], options: { isProd: boolean }): T[] {
  const visible = options.isProd ? entries.filter((entry) => entry.data.draft !== true) : entries;

  return [...visible].sort(
    (a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime(),
  );
}
