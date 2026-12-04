'use client';

import { useActionState } from 'react';
import {
  CheckCircle2,
  Download,
  Github,
  Info,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { submitContactForm } from '@/app/actions/contact';
import { CopyButton } from '@/components/ui/CopyButton';
import type { ProfileContent } from '@/content/schema';
import { INITIAL_CONTACT_STATE } from '@/lib/contact-schema';
import {
  CV_DOWNLOAD_FILENAME,
  buildMailtoUrl,
  cn,
} from '@/lib/utils';

interface ContactSectionProps {
  profile: ProfileContent;
}

const CONTACT_COPY = {
  es: {
    eyebrow: 'Contacto Directo Sin Fricción',
    heading: '¿Conversamos sobre cómo aportar valor a tu equipo o arquitectura?',
    subtitle:
      'Disponible para posiciones Senior .NET / Full Stack, liderazgo técnico, arquitectura empresarial o consultoría remota.',
    emailCardTitle: 'Correo Electrónico Directo',
    copyEmail: 'Copiar correo',
    copiedEmail: '¡Correo copiado!',
    sendEmail: 'Enviar email',
    linksTitle: 'Perfiles & CV Oficial',
    downloadCv: 'Descargar CV (PDF)',
    formTitle: 'Envía un mensaje directo',
    formSubtitle:
      'Validación segura e instantánea; si prefieres, también puedes abrir tu cliente de correo con 1 clic.',
    nameLabel: 'Nombre completo *',
    namePlaceholder: 'Ej. Laura Mendoza',
    companyLabel: 'Empresa o Rol (opcional)',
    companyPlaceholder: 'Ej. Tech Recruiter / Engineering Manager',
    emailLabel: 'Correo electrónico *',
    emailPlaceholder: 'nombre@empresa.com',
    messageLabel: 'Mensaje *',
    messagePlaceholder:
      'Cuéntame brevemente sobre el rol, proyecto o reto técnico...',
    submitButton: 'Enviar mensaje',
    submittingButton: 'Enviando...',
    openMailClient: 'Abrir en cliente de correo',
  },
  en: {
    eyebrow: 'Frictionless Direct Contact',
    heading: "Let's discuss how I can add value to your team or architecture",
    subtitle:
      'Open to Senior .NET / Full Stack roles, technical leadership, enterprise software architecture, and international remote consulting.',
    emailCardTitle: 'Direct Email',
    copyEmail: 'Copy email',
    copiedEmail: 'Email copied!',
    sendEmail: 'Send email',
    linksTitle: 'Profiles & Official CV',
    downloadCv: 'Download CV (PDF)',
    formTitle: 'Send a direct message',
    formSubtitle:
      'Validated securely; if automated server delivery is unavailable, your message opens pre-filled in 1 click.',
    nameLabel: 'Full name *',
    namePlaceholder: 'e.g. Sarah Jenkins',
    companyLabel: 'Company or Role (optional)',
    companyPlaceholder: 'e.g. Senior Tech Recruiter / VP of Engineering',
    emailLabel: 'Email address *',
    emailPlaceholder: 'name@company.com',
    messageLabel: 'Message *',
    messagePlaceholder:
      'Briefly share details about the role, project, or engineering challenge...',
    submitButton: 'Send message',
    submittingButton: 'Sending...',
    openMailClient: 'Open in email client',
  },
} as const;

/**
 * Centro de contacto de 1 clic (copiar correo, mailto, LinkedIn, GitHub, CV)
 * combinado con formulario ligero validado por Zod con degradación elegante sin errores 500.
 */
export function ContactSection({ profile }: ContactSectionProps) {
  const [state, formAction, isPending] = useActionState(
    submitContactForm,
    INITIAL_CONTACT_STATE,
  );

  const copy = CONTACT_COPY[profile.locale];
  const { basics } = profile;

  const directMailtoUrl = buildMailtoUrl(basics.email);
  const githubHandle = `@${basics.githubUrl.split('/').filter(Boolean).pop() ?? 'GitHub'}`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-border-subtle py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl space-y-2.5">
          <p className="font-mono text-xs font-medium tracking-wider text-brand-indigo uppercase dark:text-brand-violet">
            {copy.eyebrow}
          </p>
          <h2
            id="contact-heading"
            className="text-2xl font-bold tracking-tight text-text-primary sm:text-3xl"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {copy.heading}
          </h2>
          <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
            {copy.subtitle}
          </p>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Canales directos de 1 clic */}
          <div className="space-y-4 lg:col-span-5">
            <article className="rounded-3xl border border-border-subtle bg-surface p-5 sm:p-6">
              <div className="flex items-center gap-2.5">
                <Mail
                  className="h-5 w-5 text-brand-indigo dark:text-brand-violet"
                  aria-hidden="true"
                />
                <h3
                  className="text-base font-bold text-text-primary"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {copy.emailCardTitle}
                </h3>
              </div>
              <p className="mt-2 font-mono text-sm font-medium break-all text-text-primary">
                {basics.email}
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <CopyButton
                  value={basics.email}
                  label={copy.copyEmail}
                  copiedLabel={copy.copiedEmail}
                />
                <a
                  href={directMailtoUrl}
                  className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-border-subtle bg-surface-elevated px-3.5 py-2 text-sm font-medium text-text-primary transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-indigo"
                >
                  <Mail className="h-4 w-4 text-text-secondary" aria-hidden="true" />
                  <span>{copy.sendEmail}</span>
                </a>
              </div>
            </article>

            <article className="rounded-3xl border border-border-subtle bg-surface p-5 sm:p-6">
              <h3
                className="text-base font-bold text-text-primary"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {copy.linksTitle}
              </h3>
              <div className="mt-4 flex flex-col gap-2.5">
                <a
                  href={basics.cvPdfPath}
                  download={CV_DOWNLOAD_FILENAME}
                  className="bg-brand-gradient inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-indigo"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{copy.downloadCv}</span>
                </a>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={basics.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-border-subtle bg-surface-elevated px-3 py-2 text-xs font-semibold text-text-primary transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-indigo"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>

                  <a
                    href={basics.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-border-subtle bg-surface-elevated px-3 py-2 font-mono text-xs font-semibold text-text-primary transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-indigo"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span className="truncate">{githubHandle}</span>
                  </a>
                </div>
              </div>
            </article>
          </div>

          {/* Formulario ligero protegido (oculto en impresión) */}
          <div className="lg:col-span-7 print:hidden">
            <form
              action={formAction}
              noValidate
              className="rounded-3xl border border-border-subtle bg-surface p-5 shadow-xs sm:p-7"
            >
              <input type="hidden" name="locale" value={profile.locale} />

              {/* Campo honeypot invisible para bots */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="company_website">Website</label>
                <input
                  id="company_website"
                  name="company_website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div className="border-b border-border-subtle pb-4">
                <h3
                  className="text-lg font-bold text-text-primary sm:text-xl"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {copy.formTitle}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-text-secondary sm:text-sm">
                  {copy.formSubtitle}
                </p>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-text-primary sm:text-sm"
                  >
                    {copy.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={100}
                    placeholder={copy.namePlaceholder}
                    aria-invalid={Boolean(state.fieldErrors?.name)}
                    aria-describedby={
                      state.fieldErrors?.name ? 'contact-name-error' : undefined
                    }
                    className={cn(
                      'mt-1.5 w-full rounded-xl border bg-canvas px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted',
                      'focus:border-brand-indigo focus:outline-none',
                      state.fieldErrors?.name
                        ? 'border-red-500'
                        : 'border-border-subtle',
                    )}
                  />
                  {state.fieldErrors?.name && (
                    <p
                      id="contact-name-error"
                      className="mt-1 text-xs text-red-500"
                    >
                      {state.fieldErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-company"
                    className="block text-xs font-semibold text-text-primary sm:text-sm"
                  >
                    {copy.companyLabel}
                  </label>
                  <input
                    id="contact-company"
                    name="companyOrRole"
                    type="text"
                    maxLength={120}
                    placeholder={copy.companyPlaceholder}
                    aria-invalid={Boolean(state.fieldErrors?.companyOrRole)}
                    aria-describedby={
                      state.fieldErrors?.companyOrRole
                        ? 'contact-company-error'
                        : undefined
                    }
                    className="mt-1.5 w-full rounded-xl border border-border-subtle bg-canvas px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-brand-indigo focus:outline-none"
                  />
                  {state.fieldErrors?.companyOrRole && (
                    <p
                      id="contact-company-error"
                      className="mt-1 text-xs text-red-500"
                    >
                      {state.fieldErrors.companyOrRole}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-semibold text-text-primary sm:text-sm"
                >
                  {copy.emailLabel}
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  maxLength={150}
                  placeholder={copy.emailPlaceholder}
                  aria-invalid={Boolean(state.fieldErrors?.email)}
                  aria-describedby={
                    state.fieldErrors?.email ? 'contact-email-error' : undefined
                  }
                  className={cn(
                    'mt-1.5 w-full rounded-xl border bg-canvas px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted',
                    'focus:border-brand-indigo focus:outline-none',
                    state.fieldErrors?.email
                      ? 'border-red-500'
                      : 'border-border-subtle',
                  )}
                />
                {state.fieldErrors?.email && (
                  <p
                    id="contact-email-error"
                    className="mt-1 text-xs text-red-500"
                  >
                    {state.fieldErrors.email}
                  </p>
                )}
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-text-primary sm:text-sm"
                >
                  {copy.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  minLength={10}
                  maxLength={2000}
                  placeholder={copy.messagePlaceholder}
                  aria-invalid={Boolean(state.fieldErrors?.message)}
                  aria-describedby={
                    state.fieldErrors?.message
                      ? 'contact-message-error'
                      : undefined
                  }
                  className={cn(
                    'mt-1.5 w-full rounded-xl border bg-canvas px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted',
                    'focus:border-brand-indigo focus:outline-none',
                    state.fieldErrors?.message
                      ? 'border-red-500'
                      : 'border-border-subtle',
                  )}
                />
                {state.fieldErrors?.message && (
                  <p
                    id="contact-message-error"
                    className="mt-1 text-xs text-red-500"
                  >
                    {state.fieldErrors.message}
                  </p>
                )}
              </div>

              <div aria-live="polite" className="mt-4">
                {state.status === 'sent' && state.message && (
                  <div className="flex items-start gap-2.5 rounded-xl border border-status-available/40 bg-status-available/10 p-3.5 text-sm text-text-primary">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-status-available"
                      aria-hidden="true"
                    />
                    <span>{state.message}</span>
                  </div>
                )}

                {state.status === 'fallback' && state.message && (
                  <div className="space-y-3 rounded-xl border border-brand-indigo/30 bg-surface-elevated p-4 text-sm text-text-primary">
                    <div className="flex items-start gap-2.5">
                      <Info
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-indigo dark:text-brand-violet"
                        aria-hidden="true"
                      />
                      <span>{state.message}</span>
                    </div>
                    <div className="flex flex-wrap gap-2.5">
                      {state.mailtoUrl && (
                        <a
                          href={state.mailtoUrl}
                          className="bg-brand-gradient inline-flex min-h-10 items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold text-white"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{copy.openMailClient}</span>
                        </a>
                      )}
                    </div>
                  </div>
                )}

                {(state.status === 'validation_error' ||
                  state.status === 'rate_limited') &&
                  state.message && (
                    <p className="rounded-xl border border-red-500/35 bg-red-500/10 p-3 text-xs font-medium text-red-500 sm:text-sm">
                      {state.message}
                    </p>
                  )}
              </div>

              <div className="mt-5 flex justify-end">
                <button
                  type="submit"
                  disabled={isPending}
                  className="bg-brand-gradient inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold text-white shadow-md transition-opacity hover:opacity-95 disabled:opacity-60 sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-indigo"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {isPending ? copy.submittingButton : copy.submitButton}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
