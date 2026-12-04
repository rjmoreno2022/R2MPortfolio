import { describe, expect, it } from 'vitest';
import {
  DEFAULT_LOCALE,
  SUPPORTED_LOCALES,
  getAlternateLocale,
  isValidLocale,
  resolvePreferredLocale,
} from '@/lib/i18n';
import { cn } from '@/lib/utils';

describe('i18n utilities', () => {
  it('exposes es and en as supported locales with es as default', () => {
    expect(SUPPORTED_LOCALES).toEqual(['es', 'en']);
    expect(DEFAULT_LOCALE).toBe('es');
  });

  it('validates locale segments strictly', () => {
    expect(isValidLocale('es')).toBe(true);
    expect(isValidLocale('en')).toBe(true);
    expect(isValidLocale('fr')).toBe(false);
    expect(isValidLocale('')).toBe(false);
  });

  it('resolves preferred locale from Accept-Language header', () => {
    expect(resolvePreferredLocale('en-US,en;q=0.9,es;q=0.8')).toBe('en');
    expect(resolvePreferredLocale('en')).toBe('en');
    expect(resolvePreferredLocale('es-VE,es;q=0.9,en;q=0.8')).toBe('es');
    expect(resolvePreferredLocale('fr-FR,fr;q=0.9')).toBe('es');
    expect(resolvePreferredLocale(null)).toBe('es');
  });

  it('returns the alternate locale', () => {
    expect(getAlternateLocale('es')).toBe('en');
    expect(getAlternateLocale('en')).toBe('es');
  });
});

describe('cn utility', () => {
  it('merges conditional and conflicting Tailwind classes', () => {
    expect(cn('px-2 py-1', false && 'hidden', 'px-4')).toBe('py-1 px-4');
  });
});
