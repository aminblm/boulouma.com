export interface FuzzyMatch {
  indices: number[];
  score: number;
}

/**
 * Subsequence match, case-insensitive: every query character must appear in
 * order. Contiguous runs and earlier matches score higher.
 */
export function fuzzyMatch(text: string, query: string): FuzzyMatch | null {
  const haystack = text.toLowerCase();
  const needle = query.toLowerCase();

  if (needle.length === 0) return { indices: [], score: 0 };

  const indices: number[] = [];
  let from = 0;

  for (const char of needle) {
    const found = haystack.indexOf(char, from);
    if (found === -1) return null;
    indices.push(found);
    from = found + 1;
  }

  let score = 0;
  for (let index = 1; index < indices.length; index += 1) {
    score += indices[index] === indices[index - 1] + 1 ? 3 : 1;
  }

  // Tighter spans and earlier starts rank higher.
  score += Math.max(0, 10 - (indices[indices.length - 1] - indices[0]));
  score -= indices[0];

  return { indices, score };
}

/** Reads persisted recent-command ids, tolerating missing or corrupt data. */
export function parseRecent(value: string | null, limit = 5): string[] {
  try {
    const parsed = JSON.parse(value ?? '[]');
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is string => typeof item === 'string').slice(0, limit);
  } catch {
    return [];
  }
}
