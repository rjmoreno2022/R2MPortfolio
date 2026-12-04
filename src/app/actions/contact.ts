'use server';

import { headers } from 'next/headers';
import { SITE_LINKS } from '@/content/constants';
import type { Locale } from '@/content/schema';
import {
  ContactFormSchema,
  sanitizeSingleLine,
  type ContactActionState,
  type ContactFieldErrors,
} from '@/lib/contact-schema';
import { buildMailtoUrl } from '@/lib/utils';

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

const ACTION_MESSAGES = {
  es: {
    invalidName: 'Ingresa tu nombre completo (mínimo 2 caracteres).',
    invalidCompany: 'Máximo 120 caracteres para empresa o rol.',
    invalidEmail: 'Ingresa un correo electrónico válido.',
    invalidMessage: 'Escribe un mensaje de al menos 10 caracteres.',
    validationSummary: 'Por favor revisa los campos marcados antes de enviar.',
    rateLimited:
      'Has alcanzado el límite temporal de envíos. Por favor usa el enlace directo de correo electrónico.',
    sentSuccess:
      '¡Mensaje enviado correctamente! Rafael responderá a tu correo a la brevedad.',
    fallbackNotice:
      'El envío automático del servidor no está configurado en este entorno. Preparamos tu mensaje para enviarlo en 1 clic desde tu cliente de correo.',
  },
  en: {
    invalidName: 'Please enter your full name (at least 2 characters).',
    invalidCompany: 'Company or role must be 120 characters or fewer.',
    invalidEmail: 'Please enter a valid email address.',
    invalidMessage: 'Please write a message of at least 10 characters.',
    validationSummary: 'Please review the highlighted fields before submitting.',
    rateLimited:
      'Temporary submission limit reached. Please use the direct email link.',
    sentSuccess:
      'Message sent successfully! Rafael will reply to your email shortly.',
    fallbackNotice:
      'Automated server email delivery is not configured in this environment. Your message is pre-filled below to send in 1 click via your email client.',
  },
} as const;

async function resolveClientKey(): Promise<string> {
  try {
    const requestHeaders = await headers();
    const forwardedFor = requestHeaders.get('x-forwarded-for');
    if (forwardedFor) {
      return forwardedFor.split(',')[0]?.trim() || 'unknown';
    }
    return requestHeaders.get('x-real-ip') ?? 'local';
  } catch {
    return 'local';
  }
}

function isRateLimited(clientKey: string, now: number): boolean {
  const existing = rateLimitStore.get(clientKey);
  if (!existing || now > existing.resetAt) {
    rateLimitStore.set(clientKey, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
    return false;
  }

  if (existing.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  existing.count += 1;
  return false;
}

/**
 * Reinicia el almacén en memoria de rate limit (uso exclusivo en tests unitarios).
 */
export async function resetContactRateLimitForTests(): Promise<void> {
  rateLimitStore.clear();
}

/**
 * Server Action resiliente para el formulario de contacto:
 * valida con Zod, protege con honeypot + rate limit, intenta envío con Resend
 * si hay clave configurada y degrada limpiamente a mailto sin lanzar error 500.
 */
export async function submitContactForm(
  _prevState: ContactActionState,
  formData: FormData,
): Promise<ContactActionState> {
  const rawLocale = formData.get('locale');
  const locale: Locale = rawLocale === 'en' ? 'en' : 'es';
  const copy = ACTION_MESSAGES[locale];

  const parsed = ContactFormSchema.safeParse({
    locale,
    name: typeof formData.get('name') === 'string' ? formData.get('name') : '',
    companyOrRole:
      typeof formData.get('companyOrRole') === 'string'
        ? formData.get('companyOrRole')
        : '',
    email: typeof formData.get('email') === 'string' ? formData.get('email') : '',
    message:
      typeof formData.get('message') === 'string' ? formData.get('message') : '',
    company_website:
      typeof formData.get('company_website') === 'string'
        ? formData.get('company_website')
        : '',
  });

  // Protección honeypot silenciosa para bots
  if (parsed.success && parsed.data.company_website.trim().length > 0) {
    return {
      status: 'sent',
      message: copy.sentSuccess,
    };
  }

  if (!parsed.success) {
    const fieldErrors: ContactFieldErrors = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (field === 'name' && !fieldErrors.name) {
        fieldErrors.name = copy.invalidName;
      } else if (field === 'companyOrRole' && !fieldErrors.companyOrRole) {
        fieldErrors.companyOrRole = copy.invalidCompany;
      } else if (field === 'email' && !fieldErrors.email) {
        fieldErrors.email = copy.invalidEmail;
      } else if (field === 'message' && !fieldErrors.message) {
        fieldErrors.message = copy.invalidMessage;
      }
    }

    return {
      status: 'validation_error',
      message: copy.validationSummary,
      fieldErrors,
    };
  }

  const clientKey = await resolveClientKey();
  if (isRateLimited(clientKey, Date.now())) {
    return {
      status: 'rate_limited',
      message: copy.rateLimited,
    };
  }

  const cleanName = sanitizeSingleLine(parsed.data.name);
  const cleanCompanyOrRole = sanitizeSingleLine(parsed.data.companyOrRole);
  const cleanEmail = sanitizeSingleLine(parsed.data.email);
  const cleanMessage = parsed.data.message.trim();

  const destinationEmail =
    process.env.CONTACT_DESTINATION_EMAIL?.trim() || SITE_LINKS.email;

  const subjectPrefix =
    locale === 'es' ? 'Contacto R2M Portfolio' : 'R2M Portfolio Inquiry';
  const subject = cleanCompanyOrRole
    ? `${subjectPrefix}: ${cleanName} (${cleanCompanyOrRole})`
    : `${subjectPrefix}: ${cleanName}`;

  const formattedBody = [
    `${locale === 'es' ? 'Nombre' : 'Name'}: ${cleanName}`,
    cleanCompanyOrRole
      ? `${locale === 'es' ? 'Empresa / Rol' : 'Company / Role'}: ${cleanCompanyOrRole}`
      : '',
    `${locale === 'es' ? 'Correo' : 'Email'}: ${cleanEmail}`,
    '',
    cleanMessage,
  ]
    .filter(Boolean)
    .join('\n');

  const fallbackMailtoUrl = buildMailtoUrl(
    destinationEmail,
    subject,
    formattedBody,
  );

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  if (!resendApiKey) {
    return {
      status: 'fallback',
      message: copy.fallbackNotice,
      mailtoUrl: fallbackMailtoUrl,
    };
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'R2M Portfolio <onboarding@resend.dev>',
        to: [destinationEmail],
        reply_to: cleanEmail,
        subject,
        text: formattedBody,
      }),
    });

    if (response.ok) {
      return {
        status: 'sent',
        message: copy.sentSuccess,
      };
    }
  } catch {
    // Degradación controlada ante fallos de red o proveedor externo
  }

  return {
    status: 'fallback',
    message: copy.fallbackNotice,
    mailtoUrl: fallbackMailtoUrl,
  };
}
