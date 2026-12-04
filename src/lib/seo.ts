import type { Metadata } from 'next';
import type { ProfileContent } from '@/content/schema';

const DEFAULT_SITE_URL = 'https://r2m-portfolio.vercel.app';

/**
 * Retorna la URL pública canónica sin barra diagonal final.
 */
export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!configured) {
    return DEFAULT_SITE_URL;
  }
  return configured.replace(/\/+$/, '');
}

/**
 * Construye los metadatos SEO, OpenGraph, Twitter Card y alternates hreflang por idioma.
 */
export function buildLocaleMetadata(profile: ProfileContent): Metadata {
  const siteUrl = getSiteUrl();
  const isSpanish = profile.locale === 'es';
  const pageTitle = `${profile.basics.fullName} | ${profile.basics.headline}`;

  return {
    metadataBase: new URL(siteUrl),
    title: pageTitle,
    description: profile.basics.subheadline,
    authors: [{ name: profile.basics.fullName, url: profile.basics.linkedinUrl }],
    creator: profile.basics.fullName,
    keywords: [
      profile.basics.fullName,
      profile.basics.shortBrandName,
      '.NET 10',
      '.NET 8',
      'C#',
      'Blazor',
      'Clean Architecture',
      'DDD',
      'Next.js',
      'TypeScript',
      'Systems Coordinator',
      'Senior .NET Developer',
    ],
    alternates: {
      canonical: `/${profile.locale}`,
      languages: {
        es: '/es',
        en: '/en',
        'x-default': '/es',
      },
    },
    openGraph: {
      type: 'profile',
      locale: isSpanish ? 'es_VE' : 'en_US',
      alternateLocale: isSpanish ? ['en_US'] : ['es_VE'],
      url: `${siteUrl}/${profile.locale}`,
      siteName: `${profile.basics.shortBrandName} Portfolio`,
      title: pageTitle,
      description: profile.basics.executiveSummary,
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: profile.basics.subheadline,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

/**
 * Genera el grafo Schema.org JSON-LD (ProfilePage + Person) derivado de ProfileContent.
 */
export function buildProfileJsonLd(profile: ProfileContent): Record<string, unknown> {
  const siteUrl = getSiteUrl();
  const canonicalUrl = `${siteUrl}/${profile.locale}`;
  const personId = `${siteUrl}/#person`;
  const company = profile.experience[0];

  const uniqueInstitutions = Array.from(
    new Set(profile.education.map((item) => item.institution)),
  );

  const knowsAbout = profile.skillGroups
    .flatMap((group) => group.skills.map((skill) => skill.name))
    .slice(0, 16);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${canonicalUrl}#profile-page`,
        url: canonicalUrl,
        inLanguage: profile.locale,
        name: `${profile.basics.fullName} — ${profile.basics.shortBrandName} Portfolio`,
        description: profile.basics.subheadline,
        mainEntity: {
          '@id': personId,
        },
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: profile.basics.fullName,
        alternateName: profile.basics.shortBrandName,
        jobTitle: profile.basics.headline,
        description: profile.basics.executiveSummary,
        url: canonicalUrl,
        image: `${siteUrl}${profile.basics.heroImagePath}`,
        email: `mailto:${profile.basics.email}`,
        address: {
          '@type': 'PostalAddress',
          addressLocality: profile.basics.location,
        },
        ...(company
          ? {
              worksFor: {
                '@type': 'Organization',
                name: company.company,
              },
            }
          : {}),
        alumniOf: uniqueInstitutions.map((institution) => ({
          '@type': 'EducationalOrganization',
          name: institution,
        })),
        knowsAbout,
        knowsLanguage: ['es', 'en'],
        sameAs: [profile.basics.githubUrl, profile.basics.linkedinUrl],
      },
    ],
  };
}
