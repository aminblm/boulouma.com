import { describe, expect, it } from 'vitest';
import { readingTime } from './reading-time';

function words(count: number): string {
  return Array.from({ length: count }, () => 'word').join(' ');
}

describe('readingTime', () => {
  it('rounds 440 words up to two minutes', () => {
    expect(readingTime(words(440))).toBe(2);
  });

  it('never reports less than one minute', () => {
    expect(readingTime('')).toBe(1);
    expect(readingTime('Three small words.')).toBe(1);
  });

  it('ignores fenced code blocks', () => {
    const body = `${words(220)}\n\n\`\`\`ts\n${words(2000)}\n\`\`\`\n`;
    expect(readingTime(body)).toBe(1);
  });

  it('counts link text but not the URL', () => {
    expect(readingTime('[one two three](https://example.com/some/long/path)')).toBe(1);
  });
});
