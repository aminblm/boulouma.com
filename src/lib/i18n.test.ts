import { describe, expect, it } from 'vitest';
import { DEFAULT_LOCALE, isLocale, localizedPath } from './i18n';

describe('localizedPath', () => {
  it('leaves default-locale paths at the root', () => {
    expect(localizedPath('/')).toBe('/');
    expect(localizedPath('/writing')).toBe('/writing');
    expect(localizedPath('/writing/a-post')).toBe('/writing/a-post');
  });

  it('normalises a path given without a leading slash', () => {
    expect(localizedPath('writing')).toBe('/writing');
  });

  it('prefixes non-default locales', () => {
    expect(localizedPath('/writing/a-post', 'fr')).toBe('/fr/writing/a-post');
  });

  it('keeps the root path a single trailing slash when prefixed', () => {
    expect(localizedPath('/', 'fr')).toBe('/fr/');
  });

  it('is explicit about the default locale', () => {
    expect(localizedPath('/about', DEFAULT_LOCALE)).toBe('/about');
  });
});

describe('isLocale', () => {
  it('accepts known locales and rejects everything else', () => {
    expect(isLocale('en')).toBe(true);
    expect(isLocale('fr')).toBe(true);
    expect(isLocale('de')).toBe(false);
    expect(isLocale('')).toBe(false);
  });
});
