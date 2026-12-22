import { describe, expect, it } from 'vitest';

import { fuzzyMatch, parseRecent } from './palette';

describe('fuzzyMatch', () => {
  it('matches a subsequence and reports its indices', () => {
    expect(fuzzyMatch('Install OpenCode', 'ioc')?.indices).toEqual([0, 8, 12]);
  });

  it('is case-insensitive', () => {
    expect(fuzzyMatch('Command Palette', 'CMD')).not.toBeNull();
  });

  it('returns null when a character is missing', () => {
    expect(fuzzyMatch('Home', 'hmz')).toBeNull();
  });

  it('ranks a contiguous match above a scattered one', () => {
    const contiguous = fuzzyMatch('writing', 'wri')?.score ?? 0;
    const scattered = fuzzyMatch('writing', 'wtg')?.score ?? 0;

    expect(contiguous).toBeGreaterThan(scattered);
  });

  it('treats an empty query as a zero-score match', () => {
    expect(fuzzyMatch('anything', '')).toEqual({ indices: [], score: 0 });
  });
});

describe('parseRecent', () => {
  it('returns an empty list for missing data', () => {
    expect(parseRecent(null)).toEqual([]);
  });

  it('returns an empty list for corrupt JSON', () => {
    expect(parseRecent('{not json')).toEqual([]);
  });

  it('returns an empty list when the value is not an array', () => {
    expect(parseRecent('"nope"')).toEqual([]);
  });

  it('keeps only strings and caps the list', () => {
    expect(parseRecent('["a", 2, "b", "c"]', 2)).toEqual(['a', 'b']);
  });
});
