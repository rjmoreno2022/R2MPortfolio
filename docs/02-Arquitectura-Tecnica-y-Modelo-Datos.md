# 02 — Arquitectura Técnica, Stack Fijado y Modelo de Datos

> **Proyecto:** R2M Portfolio  
> **Paradigma:** Static-First Hybrid Architecture (SSG + Edge Delivery + Tipado Estricto de Contenido)  
> **Objetivo:** Carga instantánea (`0 ms` *cold start*), costo de hosting `$0`, máxima puntuación Lighthouse y mantenibilidad trivial.

---

## 1. Justificación Arquitectónica del Stack Elegido

Aunque el perfil principal de Rafael destaca en **.NET / Blazor**, como arquitecto de software se toma una decisión deliberada de ingeniería para un enlace público de reclutamiento:

1. **Por qué NO Blazor Server para este caso de uso específico:** Blazor Server mantiene circuitos SignalR persistentes en memoria. En planes económicos o gratuitos en la nube sufre de *cold starts* (3–8 segundos al despertar el contenedor) y desconexiones de WebSocket cuando el reclutador cambia de pestaña en el celular (LinkedIn in-app browser → navegador).
2. **Por qué NO Blazor WebAssembly puro:** Descarga inicial del runtime `.wasm` (varios MB en la primera visita móvil) y menor indexación nativa de metadatos dinámicos OpenGraph frente a generación estática HTML.
3. **Por qué Next.js 15 (App Router) + TypeScript 5 + Tailwind CSS v4 sobre Vercel ES la solución óptima:**
   - **Pre-renderizado Estático (SSG):** El HTML completo de `/es` y `/en` se sirve directamente desde nodos CDN Edge globales en `< 100 ms` TTFB.
   - **Demostración Políglota Real:** Rafael ya domina `.NET 10` (demostrado con creces en `TalentPulse AI` y `FinTrack`). Construir su portafolio web con un código fuente impecable en **Next.js + TypeScript estricto** demuestra simultáneamente su capacidad real como **Full Stack Software Developer**.
   - **OpenGraph Dinámico (`next/og`), Optimización Automática de Imágenes (`next/image` en AVIF/WebP) y JSON-LD nativo.**

---

## 2. Stack Tecnológico Fijado (No Negociable)

| Capa / Responsabilidad | Tecnología Exacta | Propósito |
| :--- | :--- | :--- |
| **Framework Web** | **Next.js 15.x** (App Router) | Generación estática (`generateStaticParams` para `es`/`en`), Server Components por defecto y `next/og`. |
| **Lenguaje** | **TypeScript 5.x** (`"strict": true`, `"noUncheckedIndexedAccess": true`) | Seguridad total de tipos en componentes, rutas e información del CV. |
| **Estilos & Tokens** | **Tailwind CSS v4** + Variables CSS semánticas | Sistema de diseño limpio, modo claro/oscuro sin FOUC y cero CSS muerto. |
| **Componentes Accesibles** | Primitivas **Radix UI** (o **shadcn/ui** selectivo: Dialog, Tabs, Tooltip, Sheet) | Accesibilidad WAI-ARIA perfecta (navegación por teclado `Tab`/`Esc`, lectores de pantalla). |
| **Animaciones & Micro-interacciones** | **Motion** (`motion/react`, antes Framer Motion) | Animaciones sutiles a 60fps con soporte obligatorio de `prefers-reduced-motion`. |
| **Iconografía** | **Lucide React** + SVGs oficiales limpios para logos de tecnologías | Consistencia visual nítida sin paquetes pesados de fuentes de iconos. |
| **Internacionalización (i18n)** | **`next-intl`** (o enrutamiento estático tipado `/[locale]` con diccionarios validados) | Rutas limpias `/es` (por defecto o autodetección suave) y `/en` con metadatos SEO independientes. |
| **Validación de Contenido y Contacto** | **Zod 3.x** | Validación en tiempo de compilación (`build-time`) del esquema de datos del CV y validación del formulario de contacto. |
| **Temas (Dark / Light)** | **`next-themes`** | Cambio instantáneo entre *Dark Executive* (predeterminado) y *Light Editorial* persistido en `localStorage`. |
| **Canal de Contacto** | **Resend** (vía Server Action con Rate Limit + Honeypot) + **Fallback directo** (`mailto:`, copiar email, WhatsApp) | Garantiza que el reclutador SIEMPRE pueda contactar incluso sin configurar claves SMTP externas en entornos locales. |
| **Calidad & Testing** | **Vitest** + **Testing Library** + **Playwright** (smoke & a11y con `@axe-core/playwright`) | Verificación automatizada de esquemas de datos, enlaces críticos, cambio de idioma y accesibilidad. |
| **Hosting & CI/CD** | **GitHub Actions** + **Vercel** | Validación automática (`lint`, `typecheck`, `test`, `build`) y despliegues *Preview/Production* en Edge CDN. |

---

## 3. Arquitectura del Repositorio Propuesta

```text
R2MPortfolio/
├── AGENTS.md                                 # Reglas operativas obligatorias para agentes de IA
├── README.md                                 # Documentación raíz del repositorio
├── continuity-log/                           # Trazabilidad entre sesiones de desarrollo
│   ├── README.md
│   ├── TEMPLATE.md
│   ├── current-state.md
│   ├── decisions/                            # ADRs (Architecture Decision Records)
│   └── sessions/                             # Bitácora cronológica YYYY-MM-DD_<tarea>.md
├── docs/                                     # Especificación maestra del proyecto (01 a 05)
├── public/                                   # Activos estáticos servidos desde la raíz CDN
│   ├── brand/
│   │   └── r2m-logo.png                      # Isotipo oficial R2M (1024x367 PNG transparente)
│   ├── images/
│   │   ├── rafael-hero-ucab.jpg              # Retrato principal cercano (957x970)
│   │   └── rafael-formal-ucab.jpg            # Retrato institucional UCAB Ingeniería (1024x768)
│   └── cv/
│       ├── Rafael-Jimenez-CV-ES.pdf          # CV oficial en español (ya incluido)
│       └── Rafael-Jimenez-CV-EN.pdf          # Espacio reservado / generado para versión en inglés
├── src/
│   ├── app/
│   │   ├── [locale]/                         # Segmento dinámico estático: 'es' | 'en'
│   │   │   ├── layout.tsx                    # Fuentes, ThemeProvider, Metadata por idioma, JSON-LD
│   │   │   ├── page.tsx                      # Composición limpia de secciones Server-First
│   │   │   └── opengraph-image.tsx           # Imagen OG dinámica de respaldo o personalizada por idioma
│   │   ├── api/                              # (Solo si aplica) Health o endpoint ligero
│   │   ├── actions/
│   │   │   └── contact.ts                    # Server Action segura con Zod + Honeypot + Resend opcional
│   │   ├── robots.ts                         # Generación nativa de /robots.txt
│   │   ├── sitemap.ts                        # Generación nativa de /sitemap.xml con alternativos hreflang
│   │   └── globals.css                       # Tailwind v4 + tokens CSS de marca R2M + estilos @media print
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx                    # Logo R2M adaptable, navegación ancla, Switch ES/EN, Tema, CTA CV
│   │   │   ├── Footer.tsx                    # Créditos de ingeniería, links rápidos y estado del sistema
│   │   │   └── RecruiterQuickModal.tsx       # Modal "Resumen Ejecutivo en 60s" + atajo Ctrl+K / Cmd+K
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx               # Propuesta de valor, retrato, métricas y CTAs inmediatos
│   │   │   ├── ImpactMetricsBar.tsx          # Indicadores verificables (6+ años banca, .NET 3.5->8/10, C1, UCAB)
│   │   │   ├── ExperienceTimeline.tsx        # Línea de tiempo agrupada (Venezolano de Crédito: ascenso interno)
│   │   │   ├── BankingCaseStudy.tsx          # Comparador interactivo Legacy vs. Modern Architecture (NDA-Safe)
│   │   │   ├── FeaturedProjects.tsx          # Showcase profundo: TalentPulse AI, FinTrack, DeliLocal (+ modal arquitectura)
│   │   │   ├── SkillsArchitectureMatrix.tsx  # Habilidades agrupadas por dominio y filtrables por perfil de vacante
│   │   │   ├── EducationAndCredentials.tsx   # UCAB Maestría + Ingeniería, 4Geeks, Inglés C1 + foto institucional
│   │   │   └── ContactSection.tsx            # Copiar email 1-clic, WhatsApp directo, LinkedIn, GitHub y formulario
│   │   └── ui/                               # Primitivas reutilizables (Badge, Button, Card, CopyButton, BrandLogo)
│   ├── content/                              # FUENTE ÚNICA DE VERDAD (Single Source of Truth)
│   │   ├── schema.ts                         # Esquemas Zod estrictos que validan todo el portafolio
│   │   ├── profile.es.ts                     # Contenido completo verificado en Español
│   │   ├── profile.en.ts                     # Contenido completo verificado en Inglés (nivel ejecutivo C1)
│   │   └── index.ts                          # Selector tipado getProfileContent(locale)
│   └── lib/
│       ├── i18n.ts                           # Constantes de locales ('es', 'en'), validación y helpers
│       ├── seo.ts                            # Constructores de Metadata OpenGraph/Twitter y Schema.org JSON-LD
│       └── utils.ts                          # Helper cn() (clsx + tailwind-merge), enlaces seguros WhatsApp/mailto
└── tests/
    ├── unit/
    │   └── content-schema.test.ts            # Garantiza paridad 1:1 entre profile.es.ts y profile.en.ts
    └── e2e/
        └── portfolio.spec.ts                 # Pruebas Playwright: carga, switch idioma, descarga CV, cero errores a11y
```

---

## 4. Modelo de Datos Tipado (`src/content/schema.ts`)

Separar estrictamente **datos** (`src/content/`) de **presentación** (`src/components/`) es una regla arquitectónica obligatoria de este proyecto. Ningún componente TSX debe tener *hardcodeados* párrafos biográficos, fechas laborales o descripciones de proyectos.

### Contrato Zod de Referencia

```typescript
import { z } from 'zod';

export const LocaleSchema = z.enum(['es', 'en']);
export type Locale = z.infer<typeof LocaleSchema>;

export const RoleFilterTagSchema = z.enum([
  'all',
  'dotnet-backend',
  'fullstack',
  'leadership-architecture',
]);

export const MetricHighlightSchema = z.object({
  id: z.string(),
  value: z.string(),          // Ej: "6+" | ".NET 8 & 10" | "C1"
  label: z.string(),          // Ej: "Años en Banca Transaccional"
  detail: z.string(),         // Micro-contexto verificable
});

export const ExperienceRoleSchema = z.object({
  id: z.string(),
  title: z.string(),          // Ej: "Coordinador de Sistemas"
  period: z.string(),         // Ej: "06/2026 – Actualidad"
  isCurrent: z.boolean(),
  promotionNote: z.string().optional(), // Ej: "Promoción interna por liderazgo técnico"
  summary: z.string(),
  achievements: z.array(
    z.object({
      category: z.string(),   // Ej: "Modernización Tecnológica"
      description: z.string(),
      tags: z.array(z.string()),
    })
  ),
});

export const CompanyExperienceSchema = z.object({
  company: z.string(),        // "Venezolano de Crédito"
  industry: z.string(),       // "Sector Bancario y Financiero"
  location: z.string(),       // "Caracas, Venezuela"
  totalTenure: z.string(),    // "2020 – Actualidad (6+ años)"
  roles: z.array(ExperienceRoleSchema).min(1),
});

export const BankingModernizationCaseSchema = z.object({
  title: z.string(),
  confidentialityNotice: z.string(), // Nota explícita de cumplimiento NDA bancario
  context: z.string(),
  beforeState: z.object({
    title: z.string(),
    stack: z.array(z.string()),
    painPoints: z.array(z.string()),
  }),
  afterState: z.object({
    title: z.string(),
    stack: z.array(z.string()),
    outcomes: z.array(z.string()),
  }),
  engineeringPillars: z.array(
    z.object({
      title: z.string(),
      description: z.string(),
    })
  ),
});

export const ProjectCaseStudySchema = z.object({
  slug: z.string(),           // 'talentpulse-ai' | 'fintrack' | 'delilocal'
  name: z.string(),
  tagline: z.string(),
  category: z.string(),       // Ej: "Cloud-Native .NET 10 & Enterprise AI"
  featured: z.boolean(),
  roleFilterTags: z.array(RoleFilterTagSchema),
  problem: z.string(),
  solution: z.string(),
  architectureSummary: z.string(),
  architectureDiagramAsciiOrSteps: z.array(z.string()),
  keyEngineeringHighlights: z.array(z.string()),
  techStack: z.array(z.string()),
  repoUrl: z.string().url().optional(),
  liveUrl: z.string().url().optional(),
});

export const SkillGroupSchema = z.object({
  id: z.string(),
  domain: z.string(),         // Ej: "Backend, Arquitectura & Ecosistema .NET"
  description: z.string(),
  skills: z.array(
    z.object({
      name: z.string(),
      contextNote: z.string(), // Ej: "Producción bancaria & proyectos .NET 10"
      relevantFor: z.array(RoleFilterTagSchema),
    })
  ),
});

export const EducationItemSchema = z.object({
  id: z.string(),
  degree: z.string(),
  institution: z.string(),
  period: z.string(),
  location: z.string(),
  status: z.enum(['in_progress', 'completed']),
  highlights: z.array(z.string()).optional(),
});

export const ProfileContentSchema = z.object({
  locale: LocaleSchema,
  basics: z.object({
    fullName: z.literal('Rafael Alejandro Jiménez Moreno'),
    shortBrandName: z.literal('R2M'),
    headline: z.string(),
    subheadline: z.string(),
    currentRoleBadge: z.string(),
    availabilityBadge: z.string(),
    location: z.string(),
    workModes: z.array(z.string()), // Remoto Internacional, Híbrido, Consultoría
    email: z.literal('rjmoreno2022@gmail.com'),
    phoneDisplay: z.string(),
    whatsappE164: z.literal('584241951742'),
    githubUrl: z.string().url(),
    linkedinUrl: z.string().url(),
    cvPdfPath: z.string(),
  }),
  recruiterQuickBrief: z.object({
    title: z.string(),
    elevatorPitch: z.string(),
    idealRoles: z.array(z.string()),
    keyDifferentiators: z.array(z.string()),
  }),
  metrics: z.array(MetricHighlightSchema).length(4),
  experience: z.array(CompanyExperienceSchema),
  bankingCaseStudy: BankingModernizationCaseSchema,
  projects: z.array(ProjectCaseStudySchema).min(3),
  skillGroups: z.array(SkillGroupSchema).min(4),
  education: z.array(EducationItemSchema),
  languages: z.array(
    z.object({
      language: z.string(),
      levelBadge: z.string(),
      detail: z.string(),
    })
  ),
});

export type ProfileContent = z.infer<typeof ProfileContentSchema>;
```

> **Regla de Oro de Testing Unitario:** Un test unitario en `tests/unit/content-schema.test.ts` debe validar en cada `npm test` que tanto `profile.es.ts` como `profile.en.ts` cumplen `ProfileContentSchema.parse(...)` y que ambos idiomas tienen exactamente los mismos `slug`s de proyectos y la misma cantidad de elementos. Así es imposible desplegar una traducción rota o incompleta.

---

## 5. Estrategia de Internacionalización (i18n) y Enrutamiento

1. **Rutas Estáticas Pre-generadas:**
   - `/es` → Versión completa en Español (audiencia LATAM / España / Banca local).
   - `/en` → Versión completa en Inglés Ejecutivo C1 (audiencia EE. UU. / Europa / Reclutadores globales).
   - `/` (Raíz) → Redirección ligera o *middleware* limpio hacia `/es` por defecto (o detección de `Accept-Language: en*` → `/en` sin romper caché ni indexación de bots).
2. **Cambio de Idioma Sin Perder Contexto:**
   - Al pulsar `ES | EN` en la barra de navegación, el usuario cambia de `/es` a `/en` conservando la posición de lectura o ancla (`#projects`, `#experience`, `#contact`).
3. **Etiquetas `hreflang` en `<head>`:**
   - Configurar `alternates.languages` en `generateMetadata` de Next.js (`es-VE` / `es`, `en`, `x-default`) para que Google muestre automáticamente el idioma correcto según quién busque *"Rafael Alejandro Jiménez Moreno"*.

---

## 6. SEO Técnico, OpenGraph y Datos Estructurados (JSON-LD)

Cuando alguien busque el nombre completo de Rafael en Google o pegue el enlace en LinkedIn/WhatsApp:

1. **JSON-LD (`application/ld+json`) en el Layout:**
   Incluir un grafo `ProfilePage` + `Person` con:
   - `name`: `"Rafael Alejandro Jiménez Moreno"`
   - `jobTitle`: `"Systems Coordinator & Senior .NET Full Stack Software Developer"`
   - `worksFor`: `{ "@type": "Organization", "name": "Venezolano de Crédito" }`
   - `alumniOf`: `["Universidad Católica Andrés Bello", "4Geeks Academy"]`
   - `knowsAbout`: `[".NET", "C#", "Blazor", "Clean Architecture", "Domain-Driven Design", "SQL Server", "Oracle PL/SQL", "Next.js", "TypeScript"]`
   - `knowsLanguage`: `["es", "en"]`
   - `sameAs`: enlaces a GitHub y LinkedIn.
2. **Imagen OpenGraph (`opengraph-image.tsx`):**
   Generada con `ImageResponse` (`1200x630px`) usando el fondo oscuro ejecutivo de marca `R2M`, el logo `R2M`, foto circular de Rafael, título profesional y chips de tecnologías clave (`.NET 8/10 · Blazor · Clean Architecture · Banking Systems · English C1`).

---

## 7. Seguridad, Privacidad y Resiliencia

Aunque sea un portafolio estático/híbrido, debe reflejar estándares de ingeniería bancaria:

1. **Cabeceras HTTP de Seguridad (`next.config.ts`):**
   - `X-Content-Type-Options: nosniff`
   - `Referrer-Policy: strict-origin-when-cross-origin`
   - `X-Frame-Options: DENY`
   - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
2. **Protección Anti-Spam y Anti-Scraping de Contacto:**
   - Si se habilita formulario de contacto vía Server Action: campo *honeypot* oculto (`company_website`), validación estricta de longitudes con Zod, sanitización de salida y límite de tasa básico por IP.
   - Si no hay `RESEND_API_KEY` configurada en el entorno (`process.env.RESEND_API_KEY`), el sistema **degrada con elegancia** (jamás lanza error 500): muestra los canales directos de 1 clic (*Copiar correo*, *Abrir cliente de correo pre-llenado* y *Enviar WhatsApp profesional*) o desactiva limpiamente el envío servidor.
3. **Cumplimiento Estricto de Confidencialidad Bancaria (NDA):**
   - **JAMÁS** incluir capturas internas de sistemas del banco, nombres de tablas privadas, IPs internas, URLs de intranet ni datos sensibles del Venezolano de Crédito. Los diagramas del caso bancario deben ser diagramas arquitectónicos conceptuales creados con componentes UI/SVG limpios.
