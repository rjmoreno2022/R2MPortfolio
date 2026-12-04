import { notFound } from 'next/navigation';
import { ExecutiveShell } from '@/components/layout/ExecutiveShell';
import { Footer } from '@/components/layout/Footer';
import { BankingCaseStudy } from '@/components/sections/BankingCaseStudy';
import { ContactSection } from '@/components/sections/ContactSection';
import { EducationAndCredentials } from '@/components/sections/EducationAndCredentials';
import { ExperienceTimeline } from '@/components/sections/ExperienceTimeline';
import { FeaturedProjects } from '@/components/sections/FeaturedProjects';
import { HeroSection } from '@/components/sections/HeroSection';
import { ImpactMetricsBar } from '@/components/sections/ImpactMetricsBar';
import { SkillsArchitectureMatrix } from '@/components/sections/SkillsArchitectureMatrix';
import { getProfileContent } from '@/content';
import { isValidLocale } from '@/lib/i18n';

interface LocalePageProps {
  params: Promise<{ locale: string }>;
}

export default async function LocaleHomePage({ params }: LocalePageProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const profile = getProfileContent(locale);
  const skipToContentLabel =
    locale === 'es'
      ? 'Saltar al contenido principal'
      : 'Skip to main content';

  return (
    <div className="min-h-screen bg-canvas text-text-primary">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-text-primary focus:ring-2 focus:ring-brand-indigo print:hidden"
      >
        {skipToContentLabel}
      </a>

      <ExecutiveShell profile={profile} />

      <main id="main-content">
        <HeroSection profile={profile} />
        <ImpactMetricsBar metrics={profile.metrics} locale={locale} />
        <ExperienceTimeline experience={profile.experience} locale={locale} />
        <BankingCaseStudy caseStudy={profile.bankingCaseStudy} locale={locale} />
        <FeaturedProjects
          projects={profile.projects}
          roleFilters={profile.ui.roleFilters}
          locale={locale}
        />
        <SkillsArchitectureMatrix
          skillGroups={profile.skillGroups}
          roleFilters={profile.ui.roleFilters}
          locale={locale}
        />
        <EducationAndCredentials
          education={profile.education}
          languages={profile.languages}
          formalImagePath={profile.basics.formalImagePath}
          fullName={profile.basics.fullName}
          locale={locale}
        />
        <ContactSection profile={profile} />
      </main>

      <Footer profile={profile} />
    </div>
  );
}
