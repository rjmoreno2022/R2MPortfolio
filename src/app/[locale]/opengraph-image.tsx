/* eslint-disable @next/next/no-img-element -- ImageResponse (Satori) requiere <img> nativo con data URI y no soporta next/image */
import fs from 'node:fs';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { getProfileContent } from '@/content';
import { SUPPORTED_LOCALES, isValidLocale, type Locale } from '@/lib/i18n';

export const runtime = 'nodejs';
export const alt = 'Rafael Alejandro Jiménez Moreno — R2M Portfolio';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export function generateStaticParams(): Array<{ locale: Locale }> {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

function readPublicAssetAsDataUri(publicPath: string, mimeType: string): string {
  const absolutePath = path.join(
    process.cwd(),
    'public',
    publicPath.replace(/^\/+/, ''),
  );
  const base64 = fs.readFileSync(absolutePath).toString('base64');
  return `data:${mimeType};base64,${base64}`;
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const resolvedLocale: Locale = isValidLocale(locale) ? locale : 'es';
  const profile = getProfileContent(resolvedLocale);

  const logoDataUri = readPublicAssetAsDataUri(
    profile.basics.logoPath,
    'image/png',
  );
  const heroDataUri = readPublicAssetAsDataUri(
    profile.basics.heroImagePath,
    'image/jpeg',
  );

  const chips = [
    '.NET 8 / 10',
    'Blazor',
    'Clean Architecture',
    resolvedLocale === 'es' ? 'Banca 6+ Años' : 'Banking 6+ Years',
    resolvedLocale === 'es' ? 'Inglés C1' : 'English C1',
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '48px 56px',
          background:
            'radial-gradient(circle at 85% 15%, rgba(112, 32, 184, 0.28), transparent 45%), linear-gradient(135deg, #090910 0%, #121222 100%)',
          color: '#F4F4FA',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Cabecera: Logo R2M en cápsula legible + Badge de rol actual */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: 'rgba(255, 255, 255, 0.96)',
              borderRadius: '14px',
              padding: '10px 18px',
            }}
          >
            <img
              src={logoDataUri}
              alt="R2M"
              width={140}
              height={50}
              style={{ objectFit: 'contain' }}
            />
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              border: '1px solid rgba(128, 90, 213, 0.35)',
              backgroundColor: 'rgba(26, 26, 48, 0.85)',
              borderRadius: '999px',
              padding: '10px 20px',
              fontSize: '20px',
              color: '#D6D6EE',
            }}
          >
            <div
              style={{
                width: '10px',
                height: '10px',
                borderRadius: '999px',
                backgroundColor: '#10B981',
              }}
            />
            <span>{profile.basics.currentRoleBadge}</span>
          </div>
        </div>

        {/* Cuerpo central: Nombre + Subtítulo + Retrato circular */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '40px',
            width: '100%',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              maxWidth: '760px',
            }}
          >
            <div
              style={{
                display: 'flex',
                fontSize: '50px',
                fontWeight: 800,
                lineHeight: 1.12,
                letterSpacing: '-0.02em',
                color: '#FFFFFF',
              }}
            >
              {profile.basics.fullName}
            </div>
            <div
              style={{
                display: 'flex',
                fontSize: '25px',
                lineHeight: 1.35,
                color: '#B8B8D8',
              }}
            >
              {profile.basics.subheadline}
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              width: '230px',
              height: '230px',
              borderRadius: '999px',
              padding: '5px',
              background: 'linear-gradient(135deg, #4F35E8 0%, #8B35D9 100%)',
              flexShrink: 0,
            }}
          >
            <img
              src={heroDataUri}
              alt={profile.basics.fullName}
              width={220}
              height={220}
              style={{
                width: '220px',
                height: '220px',
                borderRadius: '999px',
                objectFit: 'cover',
              }}
            />
          </div>
        </div>

        {/* Pie: Chips tecnológicos clave */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            flexWrap: 'wrap',
          }}
        >
          {chips.map((chip) => (
            <div
              key={chip}
              style={{
                display: 'flex',
                padding: '8px 16px',
                borderRadius: '10px',
                border: '1px solid rgba(128, 90, 213, 0.35)',
                backgroundColor: 'rgba(26, 26, 48, 0.9)',
                fontSize: '18px',
                color: '#E8E8FA',
              }}
            >
              {chip}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
