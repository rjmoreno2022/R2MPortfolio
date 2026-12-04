import { describe, expect, it } from 'vitest';
import { getProfileContent } from '@/content';
import {
  buildMailtoUrl,
  formatRecruiterSummaryText,
} from '@/lib/utils';

describe('safe contact & recruiter summary utilities', () => {
  it('builds mailto URLs with optional encoded subject and body', () => {
    expect(buildMailtoUrl('rjmoreno2022@gmail.com')).toBe(
      'mailto:rjmoreno2022@gmail.com',
    );
    expect(
      buildMailtoUrl('rjmoreno2022@gmail.com', 'Senior .NET Role', 'Hello Rafael'),
    ).toBe(
      'mailto:rjmoreno2022@gmail.com?subject=Senior+.NET+Role&body=Hello+Rafael',
    );
  });

  it('formats a complete ATS-ready summary in Spanish and English without WhatsApp', () => {
    const summaryEs = formatRecruiterSummaryText(getProfileContent('es'));
    expect(summaryEs).toContain('Rafael Alejandro Jiménez Moreno (R2M)');
    expect(summaryEs).toContain('Resumen Ejecutivo:');
    expect(summaryEs).toContain('rjmoreno2022@gmail.com');
    expect(summaryEs).not.toContain('WhatsApp');

    const summaryEn = formatRecruiterSummaryText(getProfileContent('en'));
    expect(summaryEn).toContain('Rafael Alejandro Jiménez Moreno (R2M)');
    expect(summaryEn).toContain('Executive Summary:');
    expect(summaryEn).toContain('Target Roles:');
    expect(summaryEn).not.toContain('WhatsApp');
  });
});
