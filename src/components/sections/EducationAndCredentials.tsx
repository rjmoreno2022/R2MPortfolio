import Image from 'next/image';
import {
  Award,
  CheckCircle2,
  Clock,
  GraduationCap,
  Languages,
  MapPin,
} from 'lucide-react';
import type {
  EducationItem,
  LanguageItem,
  Locale,
} from '@/content/schema';

interface EducationAndCredentialsProps {
  education: EducationItem[];
  languages: LanguageItem[];
  formalImagePath: string;
  fullName: string;
  locale: Locale;
}

const EDUCATION_COPY = {
  es: {
    eyebrow: 'Formación Académica e Idiomas',
    heading: 'Respaldo Académico e Identidad Profesional',
    subtitle:
      'Formación en la Facultad de Ingeniería de la UCAB, especialización Full Stack y competencia bilingüe certificada.',
    photoCaption:
      'Facultad de Ingeniería — Universidad Católica Andrés Bello (UCAB)',
    languagesHeading: 'Idiomas Verificados',
    statusInProgress: 'En curso',
    statusCompleted: 'Completado',
  },
  en: {
    eyebrow: 'Academic Background & Languages',
    heading: 'Academic Credentials & Global Readiness',
    subtitle:
      'Engineering and graduate education at UCAB, intensive Full Stack specialization, and C1 certified English.',
    photoCaption:
      'School of Engineering — Universidad Católica Andrés Bello (UCAB)',
    languagesHeading: 'Verified Languages',
    statusInProgress: 'In Progress',
    statusCompleted: 'Completed',
  },
} as const;

/**
 * Sección de educación e idiomas respetando estrictamente la proporción 4:3
 * (object-cover object-top) para preservar la figura y el emblema de Ingeniería UCAB.
 */
export function EducationAndCredentials({
  education,
  languages,
  formalImagePath,
  fullName,
  locale,
}: EducationAndCredentialsProps) {
  const copy = EDUCATION_COPY[locale];

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-t border-border-subtle py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl space-y-2.5">
          <p className="font-mono text-xs font-medium tracking-wider text-brand-indigo uppercase dark:text-brand-violet">
            {copy.eyebrow}
          </p>
          <h2
            id="education-heading"
            className="text-2xl font-bold tracking-tight text-text-primary sm:text-3xl"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {copy.heading}
          </h2>
          <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
            {copy.subtitle}
          </p>
        </div>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
          {/* Columna izquierda: Retrato institucional 4:3 UCAB + Tarjeta de Idiomas */}
          <div className="space-y-6 lg:col-span-5">
            <figure className="overflow-hidden rounded-3xl border border-border-subtle bg-surface p-3 shadow-xs">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-surface-elevated">
                <Image
                  src={formalImagePath}
                  alt={`${fullName} — ${copy.photoCaption}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-cover object-top"
                />
              </div>
              <figcaption className="px-2 pt-3 pb-1 font-mono text-xs text-text-muted">
                {copy.photoCaption}
              </figcaption>
            </figure>

            <div className="rounded-3xl border border-border-subtle bg-surface p-5 sm:p-6">
              <div className="flex items-center gap-2.5 border-b border-border-subtle pb-3.5">
                <Languages
                  className="h-5 w-5 text-brand-indigo dark:text-brand-violet"
                  aria-hidden="true"
                />
                <h3
                  className="text-base font-bold text-text-primary"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {copy.languagesHeading}
                </h3>
              </div>

              <div className="mt-4 space-y-3">
                {languages.map((lang) => (
                  <div
                    key={lang.id}
                    className="rounded-2xl border border-border-subtle bg-surface-elevated/60 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className="text-sm font-bold text-text-primary"
                        style={{ fontFamily: 'var(--font-heading)' }}
                      >
                        {lang.language}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-indigo/25 bg-surface px-2.5 py-0.5 font-mono text-[11px] font-medium text-brand-indigo dark:text-brand-violet">
                        <Award className="h-3 w-3" aria-hidden="true" />
                        {lang.levelBadge}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-text-secondary">
                      {lang.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Columna derecha: Credenciales académicas */}
          <div className="space-y-4 lg:col-span-7">
            {education.map((item) => {
              const isInProgress = item.status === 'in_progress';

              return (
                <article
                  key={item.id}
                  className="rounded-3xl border border-border-subtle bg-surface p-5 transition-colors hover:bg-surface-elevated/40 sm:p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-surface-elevated text-brand-indigo dark:text-brand-violet">
                        <GraduationCap className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3
                          className="text-lg font-bold text-text-primary"
                          style={{ fontFamily: 'var(--font-heading)' }}
                        >
                          {item.degree}
                        </h3>
                        <p className="mt-0.5 text-sm font-medium text-text-secondary">
                          {item.institution}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={
                          isInProgress
                            ? 'inline-flex items-center gap-1.5 rounded-full bg-status-available/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-800 dark:text-status-available'
                            : 'inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface-elevated px-2.5 py-0.5 font-mono text-[11px] font-medium text-text-secondary'
                        }
                      >
                        {isInProgress ? (
                          <Clock className="h-3 w-3" aria-hidden="true" />
                        ) : (
                          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        )}
                        {isInProgress
                          ? copy.statusInProgress
                          : copy.statusCompleted}
                      </span>

                      <span className="rounded-lg border border-border-subtle bg-surface-elevated px-2.5 py-1 font-mono text-xs text-text-muted">
                        {item.period}
                      </span>
                    </div>
                  </div>

                  <p className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs text-text-muted">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {item.location}
                  </p>

                  {item.highlights && item.highlights.length > 0 && (
                    <ul className="mt-3 space-y-1.5 border-t border-border-subtle pt-3">
                      {item.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="text-sm leading-relaxed text-text-secondary"
                        >
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
