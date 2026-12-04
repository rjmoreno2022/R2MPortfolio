import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('R2M Portfolio E2E & Accessibility', () => {
  test('renders /es with security headers, H1, JSON-LD, and switches to /en', async ({
    page,
  }) => {
    const response = await page.goto('/es');
    expect(response?.status()).toBe(200);

    const headers = response?.headers() ?? {};
    expect(headers['x-content-type-options']).toBe('nosniff');
    expect(headers['x-frame-options']).toBe('DENY');
    expect(headers['referrer-policy']).toBe('strict-origin-when-cross-origin');
    expect(headers['permissions-policy']).toContain('camera=()');

    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Rafael Alejandro Jiménez Moreno',
    );

    const jsonLdContent = await page
      .locator('script[type="application/ld+json"]')
      .textContent();
    expect(jsonLdContent).toContain('ProfilePage');
    expect(jsonLdContent).toContain('Person');
    expect(jsonLdContent).toContain('Venezolano de Crédito');

    // Conmutación de idioma ES -> EN
    await page.getByRole('link', { name: 'Switch language to English' }).click();
    await expect(page).toHaveURL(/\/en$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Rafael Alejandro Jiménez Moreno',
    );
  });

  test('opens and closes RecruiterQuickModal via button and Ctrl+K shortcut', async ({
    page,
  }) => {
    await page.goto('/es');

    await page.getByRole('button', { name: /Resumen 60s/i }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText('Resumen Ejecutivo en 60 Segundos');

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();

    // Atajo de teclado Ctrl+K
    await page.keyboard.press('Control+k');
    await expect(dialog).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  });

  test('interacts with BankingCaseStudy tabs and FeaturedProjects architecture modal', async ({
    page,
  }) => {
    await page.goto('/en');

    // Pestañas del caso de estudio bancario
    const beforeTab = page.getByRole('tab', { name: /Legacy State/i });
    await beforeTab.click();
    await expect(beforeTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('#banking-case')).toContainText(
      '.NET Framework 3.5 Desktop',
    );

    // Modal de arquitectura de proyecto
    await page
      .getByRole('button', { name: 'Inspect Architecture' })
      .first()
      .click();
    const projectDialog = page.getByRole('dialog');
    await expect(projectDialog).toBeVisible();
    await expect(projectDialog).toContainText('Architecture Overview');
    await page.keyboard.press('Escape');
    await expect(projectDialog).toBeHidden();
  });

  test('serves CV PDF, sitemap.xml, robots.txt, and OpenGraph image with 200 OK', async ({
    request,
  }) => {
    const cvResponse = await request.get('/cv/Rafael-Jimenez-CV-ES.pdf');
    expect(cvResponse.status()).toBe(200);
    expect(cvResponse.headers()['content-type']).toContain('application/pdf');

    const sitemapResponse = await request.get('/sitemap.xml');
    expect(sitemapResponse.status()).toBe(200);
    const sitemapBody = await sitemapResponse.text();
    expect(sitemapBody).toContain('/es');
    expect(sitemapBody).toContain('/en');

    const robotsResponse = await request.get('/robots.txt');
    expect(robotsResponse.status()).toBe(200);
    expect(await robotsResponse.text()).toContain('Sitemap:');

    const ogResponse = await request.get('/es/opengraph-image');
    expect(ogResponse.status()).toBe(200);
    expect(ogResponse.headers()['content-type']).toContain('image/png');

    const iconResponse = await request.get('/icon');
    expect(iconResponse.status()).toBe(200);
    expect(iconResponse.headers()['content-type']).toContain('image/png');
  });

  test('has zero horizontal overflow on 375px mobile viewport', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/es');

    const hasOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });
    expect(hasOverflow).toBe(false);
  });

  test('passes Axe WCAG AA audit with 0 critical/serious violations in dark and light modes', async ({
    page,
  }) => {
    for (const locale of ['es', 'en'] as const) {
      await page.goto(`/${locale}`);
      await expect(page.locator('html')).toHaveClass(/dark/);
      await page.waitForFunction(() => {
        const lastFadeContainer = document
          .querySelector('#profile a[href*="github.com"]')
          ?.closest('div[style]');
        return lastFadeContainer
          ? Number.parseFloat(getComputedStyle(lastFadeContainer).opacity) === 1
          : false;
      });

      const darkResults = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();

      const darkBlocking = darkResults.violations.filter(
        (v) => v.impact === 'critical' || v.impact === 'serious',
      );
      expect(
        darkBlocking,
        `Dark mode Axe violations (${locale}): ${JSON.stringify(darkBlocking, null, 2)}`,
      ).toEqual([]);

      // Cambiar a tema claro y auditar
      const toggleLabel =
        locale === 'es' ? 'Cambiar a tema claro' : 'Switch to light theme';
      await page.getByRole('button', { name: toggleLabel }).click();
      await expect(page.locator('html')).not.toHaveClass(/dark/);

      const lightResults = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();

      const lightBlocking = lightResults.violations.filter(
        (v) => v.impact === 'critical' || v.impact === 'serious',
      );
      expect(
        lightBlocking,
        `Light mode Axe violations (${locale}): ${JSON.stringify(lightBlocking, null, 2)}`,
      ).toEqual([]);

      // Restaurar tema oscuro por defecto antes de auditar el siguiente idioma
      await page.evaluate(() => window.localStorage.removeItem('theme'));
    }
  });
});
