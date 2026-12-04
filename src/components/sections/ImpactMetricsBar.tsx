import type { Locale, MetricHighlight } from '@/content/schema';

interface ImpactMetricsBarProps {
  metrics: MetricHighlight[];
  locale: Locale;
}

/**
 * Banda de evidencia cuantitativa verificable inmediatamente debajo del Hero.
 */
export function ImpactMetricsBar({ metrics, locale }: ImpactMetricsBarProps) {
  const sectionLabel =
    locale === 'es'
      ? 'Indicadores clave de trayectoria e ingeniería'
      : 'Key career and engineering indicators';

  return (
    <section aria-label={sectionLabel} className="py-8 sm:py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric) => (
            <article
              key={metric.id}
              className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface p-5 transition-colors hover:bg-surface-elevated"
            >
              <div>
                <p
                  className="font-mono text-2xl font-bold tracking-tight text-brand-indigo dark:text-brand-violet"
                >
                  {metric.value}
                </p>
                <h2
                  className="mt-2 text-sm font-semibold text-text-primary"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {metric.label}
                </h2>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-text-secondary">
                {metric.detail}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
