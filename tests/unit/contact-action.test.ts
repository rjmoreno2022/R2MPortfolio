import { beforeEach, describe, expect, it } from 'vitest';
import {
  resetContactRateLimitForTests,
  submitContactForm,
} from '@/app/actions/contact';
import {
  ContactFormSchema,
  INITIAL_CONTACT_STATE,
  sanitizeSingleLine,
} from '@/lib/contact-schema';

function buildFormData(values: Record<string, string>): FormData {
  const formData = new FormData();
  for (const [key, value] of Object.entries(values)) {
    formData.set(key, value);
  }
  return formData;
}

describe('contact validation & resilient server action', () => {
  beforeEach(async () => {
    await resetContactRateLimitForTests();
    delete process.env.RESEND_API_KEY;
  });

  it('sanitizes control characters and newlines from single-line fields', () => {
    expect(sanitizeSingleLine("Rafael\r\nBcc: attacker@evil.com\t")).toBe(
      'Rafael Bcc: attacker@evil.com',
    );
  });

  it('validates valid payloads with ContactFormSchema', () => {
    const parsed = ContactFormSchema.safeParse({
      locale: 'es',
      name: 'Laura Mendoza',
      companyOrRole: 'Tech Recruiter',
      email: 'laura@example.com',
      message: 'Hola Rafael, nos gustaría coordinar una entrevista técnica.',
      company_website: '',
    });
    expect(parsed.success).toBe(true);
  });

  it('returns localized validation errors for invalid inputs in ES and EN', async () => {
    const invalidEs = await submitContactForm(
      INITIAL_CONTACT_STATE,
      buildFormData({
        locale: 'es',
        name: 'A',
        email: 'correo-invalido',
        message: 'Corto',
      }),
    );

    expect(invalidEs.status).toBe('validation_error');
    expect(invalidEs.fieldErrors?.name).toBeDefined();
    expect(invalidEs.fieldErrors?.email).toBeDefined();
    expect(invalidEs.fieldErrors?.message).toBeDefined();

    const invalidEn = await submitContactForm(
      INITIAL_CONTACT_STATE,
      buildFormData({
        locale: 'en',
        name: 'A',
        email: 'invalid-email',
        message: 'Short',
      }),
    );

    expect(invalidEn.status).toBe('validation_error');
    expect(invalidEn.fieldErrors?.name).toContain('at least 2');
    expect(invalidEn.fieldErrors?.email).toContain('valid email');
  });

  it('silently accepts honeypot spam submissions without sending email', async () => {
    const result = await submitContactForm(
      INITIAL_CONTACT_STATE,
      buildFormData({
        locale: 'en',
        name: 'Bot User',
        email: 'bot@example.com',
        message: 'Automated spam message content over ten characters',
        company_website: 'https://spam.example',
      }),
    );

    expect(result.status).toBe('sent');
  });

  it('gracefully degrades to prefilled mailto fallback when RESEND_API_KEY is absent', async () => {
    const result = await submitContactForm(
      INITIAL_CONTACT_STATE,
      buildFormData({
        locale: 'es',
        name: 'Carlos Pérez',
        companyOrRole: 'VP Engineering',
        email: 'carlos@example.com',
        message: 'Queremos conversar sobre una posición Senior .NET remota.',
        company_website: '',
      }),
    );

    expect(result.status).toBe('fallback');
    expect(result.mailtoUrl).toContain('mailto:rjmoreno2022@gmail.com');
    expect(result.mailtoUrl).toContain('Carlos');
  });
});
