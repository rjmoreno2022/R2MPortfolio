import { NextResponse, type NextRequest } from 'next/server';
import { resolvePreferredLocale } from '@/lib/i18n';

/**
 * Redirige la ruta raíz "/" hacia "/es" o "/en" según la preferencia del navegador.
 */
export function middleware(request: NextRequest) {
  const preferredLocale = resolvePreferredLocale(
    request.headers.get('accept-language'),
  );
  const destinationUrl = new URL(`/${preferredLocale}`, request.url);
  return NextResponse.redirect(destinationUrl);
}

export const config = {
  matcher: ['/'],
};
