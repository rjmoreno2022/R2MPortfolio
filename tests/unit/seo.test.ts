import { describe, expect, it } from 'vitest';
import robots from '@/app/robots';
import sitemap from '@/app/sitemap';
import { getProfileContent } from '@/content';
import { buildLocaleMetadata, buildProfileJsonLd, getSiteUrl } from '@/lib/seo';

describe('SEO metadata, JSON-LD, sitemap, and robots', () => {
  it('resolves canonical site URL cleanly without trailing slash', () => {
    expect(getSiteUrl()).not.toMatch(/\/$/);
  });

  it('builds localized metadata with hreflang alternates', () => {
    const metaEs = buildLocaleMetadata(getProfileContent('es'));
    expect(metaEs.alternates?.canonical).toBe('/es');
    expect(metaEs.alternates?.languages).toEqual({
      es: '/es',
      en: '/en',
      'x-default': '/es',
    });

    const metaEn = buildLocaleMetadata(getProfileContent('en'));
    expect(metaEn.alternates?.canonical).toBe('/en');
    expect(metaEn.openGraph?.locale).toBe('en_US');
  });

  it('builds Schema.org ProfilePage + Person JSON-LD graph', () => {
    const jsonLd = buildProfileJsonLd(getProfileContent('en'));
    expect(jsonLd['@context']).toBe('https://schema.org');
    const graph = jsonLd['@graph'] as Array<Record<string, unknown>>;
    expect(graph).toHaveLength(2);
    expect(graph[0]?.['@type']).toBe('ProfilePage');
    expect(graph[1]?.['@type']).toBe('Person');
    expect(graph[1]?.['name']).toBe('Rafael Alejandro Jiménez Moreno');
    expect(graph[1]?.['knowsLanguage']).toEqual(['es', 'en']);
  });

  it('generates sitemap entries for /es and /en and permissive robots.txt', () => {
    const entries = sitemap();
    expect(entries).toHaveLength(2);
    expect(entries.map((entry) => entry.url)).toEqual([
      `${getSiteUrl()}/es`,
      `${getSiteUrl()}/en`,
    ]);

    const robotsConfig = robots();
    expect(robotsConfig.sitemap).toBe(`${getSiteUrl()}/sitemap.xml`);
  });
});
