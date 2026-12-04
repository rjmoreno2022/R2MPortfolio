import { z } from 'zod';
import { LocaleSchema } from '@/content/schema';

export const ContactFormSchema = z.object({
  locale: LocaleSchema,
  name: z.string().trim().min(2).max(100),
  companyOrRole: z.string().trim().max(120).optional().default(''),
  email: z.string().trim().email().max(150),
  message: z.string().trim().min(10).max(2000),
  // Campo honeypot anti-spam: debe permanecer vacío en envíos legítimos
  company_website: z.string().max(200).optional().default(''),
});

export type ContactFormInput = z.infer<typeof ContactFormSchema>;

export interface ContactFieldErrors {
  name?: string;
  companyOrRole?: string;
  email?: string;
  message?: string;
}

export interface ContactActionState {
  status: 'idle' | 'sent' | 'fallback' | 'validation_error' | 'rate_limited';
  message?: string;
  fieldErrors?: ContactFieldErrors;
  mailtoUrl?: string;
}

export const INITIAL_CONTACT_STATE: ContactActionState = {
  status: 'idle',
};

/**
 * Elimina saltos de línea y caracteres de control para prevenir inyección de cabeceras.
 */
export function sanitizeSingleLine(value: string): string {
  return value.replace(/[\r\n\t]+/g, ' ').trim();
}
