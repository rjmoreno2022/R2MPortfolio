'use client';

import * as Tabs from '@radix-ui/react-tabs';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Database,
  GitBranch,
  Globe,
  Layers,
  Monitor,
  Server,
  ShieldCheck,
  Users,
} from 'lucide-react';
import type { BankingModernizationCase, Locale } from '@/content/schema';

interface BankingCaseStudyProps {
  caseStudy: BankingModernizationCase;
  locale: Locale;
}

const CASE_COPY = {
  es: {
    eyebrow: 'Caso de Estudio Empresarial · NDA-Safe',
    pillarsTab: 'Pilares e Impacto',
    pillarsHeading: 'Pilares Arquitectónicos de la Modernización',
    legacyDiagramTitle: 'Flujo Conceptual Legacy (Desacoplamiento Limitado)',
    modernDiagramTitle: 'Flujo Conceptual Modernizado (Web Centralizada)',
    legacyFlowSteps: [
      'Estaciones de Trabajo',
      'Cliente Desktop .NET 3.5',
      'Reglas Acopladas',
    ],
    modernFlowSteps: [
      'Especialistas Internos',
      'Blazor .NET 8 (IIS)',
      'APIs REST & SOAP',
      'Motores Transaccionales',
    ],
    painPointsTitle: 'Fricciones Operativas Resueltas',
    outcomesTitle: 'Impacto Operativo Verificado',
    stackTitle: 'Componentes & Stack',
    comparisonTitle: 'Resumen Comparativo Antes vs. Después',
    beforeLabel: 'Antes',
    afterLabel: 'Después',
  },
  en: {
    eyebrow: 'Enterprise Case Study · NDA-Safe',
    pillarsTab: 'Pillars & Impact',
    pillarsHeading: 'Core Modernization Engineering Pillars',
    legacyDiagramTitle: 'Conceptual Legacy Flow (Workstation Coupling)',
    modernDiagramTitle: 'Conceptual Modernized Flow (Centralized Web)',
    legacyFlowSteps: [
      'Workstations',
      '.NET 3.5 Desktop Client',
      'Coupled Business Logic',
    ],
    modernFlowSteps: [
      'Internal Specialists',
      'Blazor .NET 8 (IIS)',
      'REST & SOAP APIs',
      'Transactional Engines',
    ],
    painPointsTitle: 'Operational Pain Points Resolved',
    outcomesTitle: 'Verified Operational Outcomes',
    stackTitle: 'Components & Stack',
    comparisonTitle: 'Before vs. After Executive Comparison',
    beforeLabel: 'Before',
    afterLabel: 'After',
  },
} as const;

/**
 * Caso de estudio conceptual bancario (.NET Framework 3.5 -> Blazor .NET 8)
 * con selector accesible por teclado y cumplimiento estricto de confidencialidad NDA.
 */
export function BankingCaseStudy({ caseStudy, locale }: BankingCaseStudyProps) {
  const copy = CASE_COPY[locale];

  const legacyIcons = [Users, Monitor, AlertTriangle] as const;
  const modernIcons = [Users, Globe, Server, Database] as const;

  return (
    <section
      id="banking-case"
      aria-labelledby="banking-case-heading"
      className="border-t border-border-subtle py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl space-y-3">
          <p className="font-mono text-xs font-medium tracking-wider text-brand-indigo uppercase dark:text-brand-violet">
            {copy.eyebrow}
          </p>
          <h2
            id="banking-case-heading"
            className="text-2xl font-bold tracking-tight text-text-primary sm:text-3xl"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {caseStudy.title}
          </h2>
          <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
            {caseStudy.context}
          </p>
        </div>

        {/* Aviso obligatorio de cumplimiento NDA bancario */}
        <div
          role="note"
          className="mt-6 flex items-start gap-3 rounded-2xl border border-brand-indigo/25 bg-surface-elevated/80 p-4 text-xs leading-relaxed text-text-secondary sm:text-sm"
        >
          <ShieldCheck
            className="mt-0.5 h-5 w-5 shrink-0 text-brand-indigo dark:text-brand-violet"
            aria-hidden="true"
          />
          <p>{caseStudy.confidentialityNotice}</p>
        </div>

        <Tabs.Root defaultValue="after" className="mt-8">
          <Tabs.List
            aria-label={caseStudy.title}
            className="flex flex-wrap gap-2 rounded-2xl border border-border-subtle bg-surface p-2"
          >
            <Tabs.Trigger
              value="before"
              className="inline-flex min-h-10 flex-1 items-center justify-center rounded-xl px-4 py-2 text-xs font-semibold text-text-secondary transition-colors hover:bg-surface-elevated hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-indigo data-[state=active]:bg-surface-elevated data-[state=active]:text-text-primary data-[state=active]:ring-1 data-[state=active]:ring-border-subtle sm:text-sm"
            >
              {caseStudy.beforeState.title}
            </Tabs.Trigger>

            <Tabs.Trigger
              value="after"
              className="inline-flex min-h-10 flex-1 items-center justify-center rounded-xl px-4 py-2 text-xs font-semibold text-text-secondary transition-colors hover:bg-surface-elevated hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-indigo data-[state=active]:bg-brand-gradient data-[state=active]:text-white data-[state=active]:shadow-sm sm:text-sm"
            >
              {caseStudy.afterState.title}
            </Tabs.Trigger>

            <Tabs.Trigger
              value="pillars"
              className="inline-flex min-h-10 flex-1 items-center justify-center rounded-xl px-4 py-2 text-xs font-semibold text-text-secondary transition-colors hover:bg-surface-elevated hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-indigo data-[state=active]:bg-surface-elevated data-[state=active]:text-text-primary data-[state=active]:ring-1 data-[state=active]:ring-border-subtle sm:text-sm"
            >
              {copy.pillarsTab}
            </Tabs.Trigger>
          </Tabs.List>

          {/* Pestaña 1: Estado Legacy (Antes) */}
          <Tabs.Content
            value="before"
            className="mt-5 rounded-3xl border border-border-subtle bg-surface p-5 focus:outline-none sm:p-7"
          >
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3
                  className="text-lg font-bold text-text-primary sm:text-xl"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {caseStudy.beforeState.title}
                </h3>
                <span className="rounded-md border border-border-subtle bg-surface-elevated px-2.5 py-1 font-mono text-xs text-text-muted">
                  {copy.legacyDiagramTitle}
                </span>
              </div>

              {/* Diagrama conceptual limpio sin datos sensibles */}
              <div className="grid grid-cols-1 gap-3 rounded-2xl border border-border-subtle bg-canvas/50 p-4 md:grid-cols-3">
                {copy.legacyFlowSteps.map((step, idx) => {
                  const Icon = legacyIcons[idx] ?? Monitor;
                  return (
                    <div
                      key={step}
                      className="flex items-center justify-between gap-2 rounded-xl border border-border-subtle bg-surface p-3.5"
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon
                          className="h-4 w-4 shrink-0 text-text-muted"
                          aria-hidden="true"
                        />
                        <span className="font-mono text-xs font-medium text-text-primary">
                          {step}
                        </span>
                      </div>
                      {idx < copy.legacyFlowSteps.length - 1 && (
                        <ArrowRight
                          className="hidden h-4 w-4 shrink-0 text-text-muted md:block"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <h4 className="font-mono text-xs font-medium tracking-wider text-text-muted uppercase">
                    {copy.stackTitle}
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {caseStudy.beforeState.stack.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-border-subtle bg-surface-elevated px-3 py-1.5 font-mono text-xs text-text-secondary"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-medium tracking-wider text-text-muted uppercase">
                    {copy.painPointsTitle}
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {caseStudy.beforeState.painPoints.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-text-secondary"
                      >
                        <AlertTriangle
                          className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Tabs.Content>

          {/* Pestaña 2: Arquitectura Modernizada (Después) */}
          <Tabs.Content
            value="after"
            className="mt-5 rounded-3xl border border-brand-indigo/30 bg-surface p-5 focus:outline-none sm:p-7"
          >
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3
                  className="text-lg font-bold text-text-primary sm:text-xl"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {caseStudy.afterState.title}
                </h3>
                <span className="inline-flex items-center gap-1.5 rounded-md border border-border-subtle bg-surface-elevated px-2.5 py-1 font-mono text-xs text-brand-indigo dark:text-brand-violet">
                  <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                  {copy.modernDiagramTitle}
                </span>
              </div>

              {/* Diagrama conceptual modernizado */}
              <div className="grid grid-cols-1 gap-3 rounded-2xl border border-border-subtle bg-canvas/50 p-4 sm:grid-cols-2 lg:grid-cols-4">
                {copy.modernFlowSteps.map((step, idx) => {
                  const Icon = modernIcons[idx] ?? Server;
                  return (
                    <div
                      key={step}
                      className="flex items-center justify-between gap-2 rounded-xl border border-brand-indigo/20 bg-surface p-3.5"
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon
                          className="h-4 w-4 shrink-0 text-brand-indigo dark:text-brand-violet"
                          aria-hidden="true"
                        />
                        <span className="font-mono text-xs font-medium text-text-primary">
                          {step}
                        </span>
                      </div>
                      {idx < copy.modernFlowSteps.length - 1 && (
                        <ArrowRight
                          className="hidden h-4 w-4 shrink-0 text-brand-violet lg:block"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <h4 className="font-mono text-xs font-medium tracking-wider text-text-muted uppercase">
                    {copy.stackTitle}
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {caseStudy.afterState.stack.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-brand-indigo/25 bg-surface-elevated px-3 py-1.5 font-mono text-xs font-medium text-text-primary"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-medium tracking-wider text-text-muted uppercase">
                    {copy.outcomesTitle}
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {caseStudy.afterState.outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-text-secondary"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-status-available"
                          aria-hidden="true"
                        />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Tabs.Content>

          {/* Pestaña 3: Pilares e Impacto de Ingeniería */}
          <Tabs.Content
            value="pillars"
            className="mt-5 rounded-3xl border border-border-subtle bg-surface p-5 focus:outline-none sm:p-7"
          >
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <Layers
                  className="h-5 w-5 text-brand-indigo dark:text-brand-violet"
                  aria-hidden="true"
                />
                <h3
                  className="text-lg font-bold text-text-primary sm:text-xl"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {copy.pillarsHeading}
                </h3>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {caseStudy.engineeringPillars.map((pillar, index) => (
                  <article
                    key={pillar.title}
                    className="rounded-2xl border border-border-subtle bg-surface-elevated/70 p-5"
                  >
                    <span className="font-mono text-xs font-semibold text-brand-indigo dark:text-brand-violet">
                      0{index + 1}
                    </span>
                    <h4
                      className="mt-2 text-base font-bold text-text-primary"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {pillar.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                      {pillar.description}
                    </p>
                  </article>
                ))}
              </div>

              <div className="rounded-2xl border border-border-subtle bg-canvas/50 p-5">
                <h4 className="font-mono text-xs font-medium tracking-wider text-text-muted uppercase">
                  {copy.comparisonTitle}
                </h4>
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  <div className="rounded-xl border border-border-subtle bg-surface p-4">
                    <p className="font-mono text-xs font-semibold text-text-muted uppercase">
                      {copy.beforeLabel} — {caseStudy.beforeState.title}
                    </p>
                    <ul className="mt-2.5 space-y-2">
                      {caseStudy.beforeState.painPoints.map((item) => (
                        <li
                          key={item}
                          className="text-xs leading-relaxed text-text-secondary sm:text-sm"
                        >
                          • {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-brand-indigo/30 bg-surface p-4">
                    <p className="font-mono text-xs font-semibold text-brand-indigo uppercase dark:text-brand-violet">
                      {copy.afterLabel} — {caseStudy.afterState.title}
                    </p>
                    <ul className="mt-2.5 space-y-2">
                      {caseStudy.afterState.outcomes.map((item) => (
                        <li
                          key={item}
                          className="text-xs leading-relaxed text-text-primary sm:text-sm"
                        >
                          ✓ {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </Tabs.Content>
        </Tabs.Root>
      </div>
    </section>
  );
}
