# 05 — Plan de Implementación en 7 Fases, Estrategia de Testing y Despliegue

> **Regla de Oro de Ejecución para el Modelo de IA:**  
> El desarrollo se ejecuta **UNA FASE A LA VEZ**, entregando incrementos verticales compilables, verificables y probados. Ninguna fase se da por terminada si falla `npm run lint`, `npm run typecheck`, `npm run test` o `npm run build`.

---

## 1. Mapa General de las 7 Fases

| Fase | Nombre | Objetivo Principal | Entregable Verificable |
| :---: | :--- | :--- | :--- |
| **Fase 1** | **Fundación, Tokens `R2M` e Infraestructura i18n** | Inicializar Next.js 15 + TS estricto + Tailwind v4 + `next-themes` + rutas estáticas `/es` y `/en`. | App levantando sin errores, fuentes cargadas, temas Dark/Light sin FOUC y componente `<BrandLogo />` legible en ambos modos. |
| **Fase 2** | **Capa de Datos Tipada (`Zod`) y Pruebas de Integridad** | Codificar `schema.ts`, `profile.es.ts` y `profile.en.ts` con todo el contenido de `docs/04` + Vitest. | `npm run test` pasando al 100% garantizando paridad estructural exacta `ES` ↔ `EN`. |
| **Fase 3** | **Shell Ejecutivo, `Navbar`, `HeroSection` y `RecruiterQuickModal`** | Construir la Capa 1 ("Escaneo de 6 segundos"): navegación persistente, Hero con retrato, banda de métricas y modal `Ctrl+K` / "Resumen 60s". | Descarga real del CV PDF, copiado de email con *toast*, switch `ES/EN` conservando ruta y diálogo accesible con teclado. |
| **Fase 4** | **Trayectoria Bancaria y Caso de Estudio Interactivo (NDA-Safe)** | Construir `ExperienceTimeline` (ascenso en Venezolano de Crédito) y `BankingCaseStudy` (comparador Antes/Después `.NET 3.5` ➔ `Blazor .NET 8`). | Visualización clara de promoción interna y conmutador interactivo de arquitectura empresarial. |
| **Fase 5** | **Showcase de Ingeniería (`TalentPulse`, `FinTrack`, `DeliLocal`) y Matriz de Stack** | Construir `FeaturedProjects` con *Drawer/Modal* de detalle arquitectónico y `SkillsArchitectureMatrix` filtrable por perfil de vacante. | Filtros reactivos fluidos, fichas técnicas profundas con diagramas/capas y enlaces a GitHub verificados. |
| **Fase 6** | **Educación UCAB, Centro de Contacto sin Fricción y Hoja de Impresión** | Construir `EducationAndCredentials` (`rafael-formal-ucab.jpg` en `4:3`), `ContactSection` (Email, WhatsApp, LinkedIn, Server Action protegida) y `@media print`. | Contacto operativo con y sin `RESEND_API_KEY` (degradación elegante) y vista de impresión limpia. |
| **Fase 7** | **SEO Avanzado, OpenGraph Dinámico, E2E Playwright y CI/CD Vercel** | Añadir `sitemap.ts`, `robots.ts`, `JSON-LD`, `opengraph-image.tsx`, tests Playwright + Axe a11y y pipeline GitHub Actions. | Lighthouse `>= 95` en las 4 métricas, suite E2E en verde y proyecto listo para producción en Vercel. |

---

## 2. Detalle Técnico y Criterios de Aceptación por Fase

### Fase 1: Fundación, Tokens `R2M` e Infraestructura i18n
1. Inicializar proyecto Next.js 15 (App Router) en la raíz del repositorio **conservando intactas** las carpetas existentes `docs/`, `continuity-log/`, `public/` y `AGENTS.md`.
2. Configurar `tsconfig.json` con `"strict": true`, `"noUncheckedIndexedAccess": true` y alias `@/* -> ./src/*`.
3. Configurar Tailwind CSS v4 en `src/app/globals.css` con todos los tokens cromáticos `--bg-canvas`, `--bg-surface`, `--brand-indigo`, `--brand-violet`, etc., definidos en `docs/03-Sistema-Diseno-UI-UX-y-Secciones.md`.
4. Configurar tipografías Google (`Plus Jakarta Sans`, `Inter`, `JetBrains Mono`).
5. Implementar enrutamiento estático `/[locale]` (`generateStaticParams` retornando `[{ locale: 'es' }, { locale: 'en' }]`) y redirección limpia desde `/`.
6. Crear el componente `<BrandLogo />` usando `/brand/r2m-logo.png` (`1024x367`) asegurando contraste total de las letras `R2M` tanto en fondo oscuro como en fondo claro.
- **Criterio de Aceptación:** `npm run build` genera `/es` y `/en` como rutas estáticas (`○ Static`).

### Fase 2: Capa de Datos Tipada (`Zod`) y Pruebas de Integridad
1. Implementar `src/content/schema.ts` con esquemas Zod completos.
2. Poblar `src/content/profile.es.ts` y `src/content/profile.en.ts` usando **únicamente** los datos verificados de `docs/04-Contenido-Maestro-CV-y-Casos-Estudio.md`.
3. Configurar **Vitest** y crear `tests/unit/content-schema.test.ts` verificando:
   - Validez del esquema en ambos idiomas.
   - Igualdad exacta de `slug`s de proyectos, cantidad de roles laborales, grupos de habilidades e ítems educativos.
   - Existencia física en `public/` de todas las rutas de archivos referenciadas (`cvPdfPath`, imágenes, logo).
- **Criterio de Aceptación:** `npm run test` ejecuta Vitest y aprueba todos los tests de integridad documental.

### Fase 3: Shell Ejecutivo, `Navbar`, `HeroSection` y `RecruiterQuickModal`
1. Construir `Navbar.tsx` fija con efecto *glassmorphism* sutil, indicador de sección activa, switch `ES | EN`, toggle de tema `Dark | Light`, botón `Resumen 60s (⌘K)` y CTA `Descargar CV`.
2. Construir `RecruiterQuickModal.tsx` accesible con Radix Dialog, activable por clic y por atajo de teclado `Ctrl+K` / `Cmd+K`, con botón `"Copiar Resumen Ejecutivo"` para reclutadores.
3. Construir `HeroSection.tsx` con `rafael-hero-ucab.jpg` (`priority`), insignias flotantes, titular posicionado, botones de acción y enlaces directos.
4. Construir `ImpactMetricsBar.tsx` con las 4 métricas clave verificadas.
- **Criterio de Aceptación:** En móvil (`375px`) y desktop (`1440px`), un visitante identifica cargo, stack, inglés C1 y botón de descarga de CV sin hacer *scroll* excesivo ni sufrir desbordamientos horizontales.

### Fase 4: Trayectoria Bancaria y Caso de Estudio Interactivo
1. Construir `ExperienceTimeline.tsx` agrupando la carrera en **Venezolano de Crédito** para resaltar visualmente el ascenso interno de *Especialista de Sistemas* (`10/2020 – 06/2026`) a *Coordinador de Sistemas* (`06/2026 – Actualidad`).
2. Construir `BankingCaseStudy.tsx` con selector interactivo (`Estado Legacy .NET 3.5` vs. `Arquitectura Moderna Blazor .NET 8` + `Impacto e Ingeniería`) y nota visible de respeto a la confidencialidad bancaria.
- **Criterio de Aceptación:** Navegación por teclado completa en las pestañas del caso de estudio y claridad inmediata de la evolución de liderazgo.

### Fase 5: Showcase de Ingeniería y Matriz de Habilidades
1. Construir `FeaturedProjects.tsx` presentando **TalentPulse AI**, **FinTrack**, **DeliLocal** (y tarjeta compacta para **Travelink**) con filtros por especialidad.
2. Añadir vista expandible / *Modal de Arquitectura* para cada proyecto principal mostrando problema, solución, capas de arquitectura y decisiones clave de ingeniería.
3. Construir `SkillsArchitectureMatrix.tsx` dividida en 4 dominios de arquitectura con filtro interactivo según el rol buscado por el reclutador (`Todo`, `Senior .NET / Backend`, `Full Stack`, `Tech Lead / Coordinación`), **sin barras de porcentaje arbitrarias**.
- **Criterio de Aceptación:** Filtrar por rol resalta suavemente las competencias y proyectos relevantes sin saltos bruscos de layout.

### Fase 6: Educación UCAB, Contacto Directo y Modo Impresión
1. Construir `EducationAndCredentials.tsx` renderizando `/images/rafael-formal-ucab.jpg` en relación exacta `aspect-[4/3]` (`object-cover object-top`) para preservar tanto a Rafael como el emblema de la Facultad de Ingeniería UCAB, junto a las tarjetas de Maestría, Ingeniería, 4Geeks e Idiomas (`Español Nativo` + `Inglés C1 Wall Street English`).
2. Construir `ContactSection.tsx` con tarjetas de 1 clic (Copiar Email con confirmación visual, WhatsApp con mensaje localizado, LinkedIn, GitHub) + formulario ligero conectado a `src/app/actions/contact.ts` (validación Zod + *honeypot* + integración opcional con `RESEND_API_KEY` y *fallback* seguro a cliente de correo si no está configurada).
3. Configurar reglas `@media print` en `globals.css` ocultando elementos interactivos superfluos para impresión limpia.
- **Criterio de Aceptación:** El formulario maneja validaciones en español/inglés y jamás produce errores `500` si no existen claves externas configuradas.

### Fase 7: SEO Técnico, OpenGraph, Pruebas E2E + Accesibilidad y CI/CD
1. Implementar `sitemap.ts`, `robots.ts`, metadatos `hreflang` completos, `JSON-LD` (`Person` + `ProfilePage`) y `opengraph-image.tsx` (`1200x630`).
2. Configurar cabeceras HTTP de seguridad en `next.config.ts`.
3. Implementar suite **Playwright** (`tests/e2e/portfolio.spec.ts`) validando:
   - Carga exitosa de `/es` y `/en`.
   - Conmutación de idioma y apertura del modal `Resumen 60s`.
   - Presencia y respuesta `200 OK` del archivo `/cv/Rafael-Jimenez-CV-ES.pdf`.
   - Auditoría automática de accesibilidad con `@axe-core/playwright` (`0` violaciones críticas/serias en modo oscuro y claro).
4. Crear workflow `.github/workflows/ci.yml` ejecutando `npm ci`, `npm run lint`, `npm run typecheck`, `npm run test` y `npm run build`.
- **Criterio de Aceptación:** CI local completo en verde y listo para conectar el repositorio a Vercel con un clic.

---

## 3. Comandos Estándar de Verificación

El proyecto debe definir en `package.json` los siguientes scripts obligatorios:

```json
{
  "scripts": {
    "dev": "next dev --turbopack",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "typecheck": "tsc --noEmit",
    "test": "vitest run",
    "test:watch": "vitest",
    "test:e2e": "playwright test",
    "verify": "npm run lint && npm run typecheck && npm run test && npm run build"
  }
}
```

---

## 4. Variables de Entorno (`.env.example`)

```ini
# URL pública canónica del portafolio (usada en sitemap, canonical URLs y OpenGraph)
NEXT_PUBLIC_SITE_URL=https://r2m-portfolio.vercel.app

# Opcional: API Key de Resend para envío directo desde el formulario de contacto.
# Si se omite, el formulario opera en modo fallback seguro (preparación de correo directo / canales 1-clic).
RESEND_API_KEY=
CONTACT_DESTINATION_EMAIL=rjmoreno2022@gmail.com
```
