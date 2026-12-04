import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/plus-jakarta-sans/700.css';
import '@fontsource/plus-jakarta-sans/800.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { getProfileContent } from '@/content';
import { SUPPORTED_LOCALES, isValidLocale, type Locale } from '@/lib/i18n';
import { buildLocaleMetadata, buildProfileJsonLd } from '@/lib/seo';
import '../globals.css';

export const dynamicParams = false;

/**
 * Pre-genera las rutas estáticas /es y /en en tiempo de build (SSG).
 */
export function generateStaticParams(): Array<{ locale: Locale }> {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

interface LocaleLayoutProps {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    return {};
  }

  return buildLocaleMetadata(getProfileContent(locale));
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const profile = getProfileContent(locale);
  const jsonLd = buildProfileJsonLd(profile);

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className="min-h-screen bg-canvas text-text-primary antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
