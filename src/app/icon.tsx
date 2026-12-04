/* eslint-disable @next/next/no-img-element -- ImageResponse (Satori) requiere <img> nativo con data URI */
import fs from 'node:fs';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { SITE_ASSETS } from '@/content/constants';

export const runtime = 'nodejs';
export const size = {
  width: 64,
  height: 64,
};
export const contentType = 'image/png';

function readLogoDataUri(): string {
  const logoPath = path.join(
    process.cwd(),
    'public',
    SITE_ASSETS.logoPath.replace(/^\/+/, ''),
  );
  const base64 = fs.readFileSync(logoPath).toString('base64');
  return `data:image/png;base64,${base64}`;
}

/**
 * Genera el favicon cuadrado oficial R2M sobre base clara redondeada
 * para garantizar contraste nítido en pestañas de navegador claras y oscuras.
 */
export default function Icon() {
  const logoDataUri = readLogoDataUri();

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#FFFFFF',
          borderRadius: '14px',
          border: '2px solid rgba(56, 32, 160, 0.25)',
          padding: '6px',
        }}
      >
        <img
          src={logoDataUri}
          alt="R2M"
          width={52}
          height={19}
          style={{ objectFit: 'contain' }}
        />
      </div>
    ),
    {
      ...size,
    },
  );
}
