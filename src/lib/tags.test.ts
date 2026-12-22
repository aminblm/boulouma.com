import { describe, expect, it } from 'vitest';
import { collectTags, tagSlug } from './tags';

describe('tagSlug', () => {
  it('lowercases and hyphenates', () => {
    expect(tagSlug('Machine Learning')).toBe('machine-learning');
  });

  it('keeps short tags intact', () => {
    expect(tagSlug('AI')).toBe('ai');
  });

  it('drops punctuation', () => {
    expect(tagSlug('C++ / Systems')).toBe('c-systems');
  });
});

describe('collectTags', () => {
  const entries = [
    { data: { tags: ['AI', 'Design'] } },
    { data: { tags: ['AI', 'Astro'] } },
    { data: { tags: ['AI', 'Design'] } },
  ];

  it('counts each tag once per entry', () => {
    expect(collectTags(entries)).toEqual([
      { tag: 'AI', slug: 'ai', count: 3 },
      { tag: 'Design', slug: 'design', count: 2 },
      { tag: 'Astro', slug: 'astro', count: 1 },
    ]);
  });

  it('returns nothing for untagged content', () => {
    expect(collectTags([{ data: { tags: [] } }])).toEqual([]);
  });

  it('keeps the first display casing it sees', () => {
    const result = collectTags([{ data: { tags: ['AI'] } }, { data: { tags: ['ai'] } }]);

    expect(result).toEqual([{ tag: 'AI', slug: 'ai', count: 2 }]);
  });
});
