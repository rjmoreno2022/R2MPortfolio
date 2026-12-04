export const SUPPORTED_LOCALES = ['es', 'en'] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'es';

/**
 * Verifica si un segmento de ruta corresponde a un idioma soportado.
 */
export function isValidLocale(value: string): value is Locale {
  return (SUPPORTED_LOCALES as readonly string[]).includes(value);
}

/**
 * Determina el idioma preferido a partir de la cabecera Accept-Language.
 * Si el idioma principal comienza por "en", retorna 'en'; de lo contrario, 'es'.
 */
export function resolvePreferredLocale(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) {
    return DEFAULT_LOCALE;
  }

  const primaryLanguage = acceptLanguage.split(',')[0]?.trim().toLowerCase() ?? '';
  if (primaryLanguage.startsWith('en')) {
    return 'en';
  }

  return DEFAULT_LOCALE;
}

/**
 * Retorna el idioma alterno disponible para conmutación rápida ES <-> EN.
 */
export function getAlternateLocale(locale: Locale): Locale {
  return locale === 'es' ? 'en' : 'es';
}
