import { describe, expect, it } from 'vitest';
import { selectPosts } from './posts';

const post = (title: string, publishedAt: string, draft = false) => ({
  data: { title, publishedAt: new Date(publishedAt), draft },
});

describe('selectPosts', () => {
  it('orders newest first', () => {
    const older = post('older', '2025-01-01');
    const newer = post('newer', '2026-05-04');

    expect(selectPosts([older, newer], { isProd: true }).map((p) => p.data.title)).toEqual([
      'newer',
      'older',
    ]);
  });

  it('hides drafts in production', () => {
    const published = post('published', '2026-01-01');
    const draft = post('draft', '2026-06-01', true);

    expect(selectPosts([published, draft], { isProd: true })).toEqual([published]);
  });

  it('keeps drafts visible in development', () => {
    const draft = post('draft', '2026-06-01', true);

    expect(selectPosts([draft], { isProd: false })).toHaveLength(1);
  });

  it('does not mutate the array it was given', () => {
    const input = [post('a', '2025-01-01'), post('b', '2026-01-01')];
    selectPosts(input, { isProd: true });

    expect(input.map((p) => p.data.title)).toEqual(['a', 'b']);
  });
});
