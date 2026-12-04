/* eslint-disable @next/next/no-img-element -- ImageResponse (Satori) requiere <img> nativo con data URI */
import fs from 'node:fs';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { SITE_ASSETS } from '@/content/constants';

export const runtime = 'nodejs';
export const size = {
  width: 180,
  height: 180,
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
 * Icono de acceso directo para dispositivos Apple/móviles con el isotipo oficial R2M.
 */
export default function AppleIcon() {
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
          borderRadius: '36px',
          padding: '18px',
        }}
      >
        <img
          src={logoDataUri}
          alt="R2M"
          width={144}
          height={52}
          style={{ objectFit: 'contain' }}
        />
      </div>
    ),
    {
      ...size,
    },
  );
}
