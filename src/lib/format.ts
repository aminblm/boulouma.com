/** `12 March 2026` — unambiguous for an international readership. */
export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/** `2026-03-12`, for `datetime` attributes and feed entries. */
export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}
