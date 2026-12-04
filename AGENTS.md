# AGENTS.md — R2M Portfolio (Rafael Alejandro Jiménez Moreno)

> **Instrucciones obligatorias e innegociables para cualquier agente o modelo de IA que trabaje en este repositorio.**  
> Lee este archivo **COMPLETO** y revisa `continuity-log/current-state.md` antes de inicializar paquetes, generar o modificar código.  
> La especificación maestra detallada vive en `docs/` (`01` al `05`).

---

## 1. Misión del Proyecto

Construir **R2M Portfolio**: la plataforma web personal, currículum ejecutivo interactivo y portafolio de ingeniería de **Rafael Alejandro Jiménez Moreno** (*Ingeniero en Informática · Coordinador de Sistemas en Banca · Senior .NET & Full Stack Software Developer*).

El sitio debe funcionar como un **enlace único de altísima conversión para reclutadores, Hiring Managers, Tech Leads y clientes**, combinando estética ejecutiva de primer nivel (marca personal **`R2M`**), carga instantánea (`0 ms` *cold start*), experiencia bilingüe nativa (`ES` / `EN`) y rigor arquitectónico verificable.

---

## 2. Lectura Obligatoria Antes de Escribir Código

Antes de ejecutar cualquier tarea, consulta en este orden:
1. `continuity-log/current-state.md` — Fase activa y siguiente acción exacta.
2. `continuity-log/decisions/` — ADRs vigentes (`ADR-001`, `ADR-002`, `ADR-003`).
3. Documentación maestra en `docs/`:
   - `docs/01-Vision-Estrategia-Talento-y-Marca.md` — Psicología del reclutador (3 capas de lectura), auditoría del CV y objetivos SLO.
   - `docs/02-Arquitectura-Tecnica-y-Modelo-Datos.md` — Stack fijado, árbol del repositorio, esquemas Zod, i18n, SEO/JSON-LD y seguridad.
   - `docs/03-Sistema-Diseno-UI-UX-y-Secciones.md` — Paleta cromática `R2M`, tipografías, reglas críticas de imágenes/logo y diseño sección por sección.
   - `docs/04-Contenido-Maestro-CV-y-Casos-Estudio.md` — **Única fuente autorizada de datos profesionales (ES/EN)**, trayectoria bancaria y casos de estudio.
   - `docs/05-Plan-Implementacion-Testing-y-Deploy.md` — Plan paso a paso en 7 fases verticales y criterios de aceptación.

---

## 3. Stack Tecnológico Fijado — NO TE DESVÍES

| Capa | Tecnología Obligatoria |
| :--- | :--- |
| **Framework** | **Next.js 15.x** (App Router, Static-First SSG para `/es` y `/en` via `generateStaticParams`) |
| **Lenguaje** | **TypeScript 5.x** estricto (`"strict": true`, `"noUncheckedIndexedAccess": true`) |
| **Estilos** | **Tailwind CSS v4** + Variables CSS semánticas definidas en `docs/03` |
| **Primitivas Accesibles** | **Radix UI** (o `shadcn/ui` selectivo para Dialog, Tabs, Tooltip, Sheet) |
| **Animaciones** | **Motion** (`motion/react`) con respeto estricto a `prefers-reduced-motion` |
| **Iconos** | **Lucide React** + SVGs limpios |
| **Temas** | **`next-themes`** (*Dark Executive* predeterminado + *Light Editorial*, cero FOUC) |
| **Validación y Esquemas** | **Zod 3.x** (validación de `src/content/` en tests y validación de contacto) |
| **Testing** | **Vitest** (unitarios y paridad `ES`/`EN`) + **Playwright** + **`@axe-core/playwright`** (E2E y accesibilidad) |
| **Deploy Objetivo** | **Vercel** (Edge CDN) + **GitHub Actions** CI |

**PROHIBIDO:**
- Introducir bases de datos obligatorias para renderizar la web pública, CMS externos pesados, Redux, jQuery, Bootstrap, Material UI o librerías CSS-in-JS en runtime (`styled-components` / `emotion`).
- Usar `any` en TypeScript o desactivar reglas de ESLint/TypeScript para ocultar errores.
- Sobrescribir o borrar `AGENTS.md`, `docs/`, `continuity-log/` o los archivos reales en `public/` al inicializar `package.json` / Next.js.

---

## 4. Reglas Innegociables de Integridad de Datos y Confidencialidad (NDA)

1. **Cero Alucinación Biográfica:** Está **TERMINANTEMENTE PROHIBIDO** inventar empleos, empresas, fechas, premios, certificaciones o métricas porcentuales ficticias (*"aumenté las ventas un 300%"*). Todo dato profesional debe salir exactamente de `docs/04-Contenido-Maestro-CV-y-Casos-Estudio.md`.
2. **Separación Estricta Contenido vs. UI:** Ningún componente en `src/components/` debe tener textos profesionales o listas de experiencia *hardcodeadas*. Todo el contenido vive en `src/content/profile.es.ts` y `src/content/profile.en.ts` validado contra `src/content/schema.ts`.
3. **Paridad Bilingüe 1:1 (`ES` y `EN`):** Cada cambio en `profile.es.ts` debe reflejarse con calidad ejecutiva **C1** en `profile.en.ts` y estar cubierto por `tests/unit/content-schema.test.ts`.
4. **Claridad en la Progresión Bancaria:** En la sección de experiencia, agrupar los roles bajo **Venezolano de Crédito** para mostrar inequívocamente el ascenso interno: `Especialista de Sistemas (10/2020 – 06/2026)` ➔ **Promoción interna** ➔ `Coordinador de Sistemas (06/2026 – Actualidad)`.
5. **Cumplimiento NDA Bancario:** El caso de estudio de modernización (`.NET Framework 3.5` ➔ `Blazor .NET 8`) debe presentarse a nivel arquitectónico conceptual con su aviso explícito de confidencialidad corporativa; jamás simular capturas privadas ni nombres internos sensibles del banco.
6. **Prohibidas las Barras de Habilidad con Porcentajes Falsos:** Nunca renderizar *"C# 95%"* o *"SQL 90%"*. Implementar la **Matriz de Competencias por Dominio de Ingeniería** filtrable por rol objetivo según `docs/03`.

---

## 5. Reglas Críticas de Activos Visuales (`public/`) y Diseño `R2M`

Los archivos oficiales ya están depositados en `public/`. Úsalos respetando obligatoriamente:

1. **Logo `/brand/r2m-logo.png` (`1024 × 367 px`, PNG transparente):**
   - Contiene cintas en violeta (`#7020B8` / `#8020C0`) y un dígito central `2` en índigo oscuro (`#281880` / `#3820A0`).
   - **Regla de Contraste en Modo Oscuro:** Sobre fondos oscuros (`#090910`), el `#281880` pierde legibilidad si se coloca crudo. El componente `<BrandLogo />` **DEBE** presentar una cápsula luminosa sutil (`bg-white/95` con bordes redondeados finos) o tratamiento óptico equivalente en modo oscuro para que `R`, `2` y `M` tengan contraste nítido en ambos temas.
2. **Foto Hero `/images/rafael-hero-ucab.jpg` (`957 × 970 px`, ~1:1):**
   - Usar en `HeroSection` con `next/image`, `priority`, bordes elegantes y sin recortar el rostro.
3. **Foto Institucional `/images/rafael-formal-ucab.jpg` (`1024 × 768 px`, 4:3):**
   - Usar en `EducationAndCredentials` manteniendo proporción **`aspect-[4/3]` con `object-cover object-top`**. **PROHIBIDO** recortarla en formato cuadrado centrado (`1:1`), ya que mutilaría el emblema de la *Facultad de Ingeniería de la UCAB* ubicado arriba a la derecha o la figura de Rafael a la izquierda.
4. **CV Oficial `/cv/Rafael-Jimenez-CV-ES.pdf`:**
   - Siempre accesible a **1 clic** desde la `Navbar`, el `HeroSection`, el `RecruiterQuickModal` (`Ctrl+K` / `Cmd+K`) y `ContactSection`.

---

## 6. Estándares de UX, Accesibilidad, Rendimiento y Seguridad

- **Server Components por defecto:** Usar `'use client'` únicamente en hojas interactivas mínimas (interruptor de tema/idioma, filtros de proyectos/stack, modal `Ctrl+K`, botón copiar email, pestañas del caso bancario y formulario).
- **Accesibilidad WCAG AA (`>= 95` en Lighthouse):** Navegación completa por teclado (`Tab`, `Shift+Tab`, `Escape`), etiquetas `aria-label` descriptivas en botones de icono, jerarquía semántica única (`H1` → `H2` → `H3`) y contraste verificado en modo claro y oscuro.
- **Resiliencia en Contacto:** `src/app/actions/contact.ts` debe validar con Zod e incluir campo *honeypot* anti-spam. Si `RESEND_API_KEY` está vacía o ausente, **nunca lanzar error 500**: degradar limpiamente guiando al envío instantáneo vía cliente de correo pre-llenado, copiado 1-clic de `rjmoreno2022@gmail.com` o WhatsApp directo (`+58 424-1951742`).
- **Código y Convenciones:**
  - Identificadores de código, archivos, tipos y commits en **inglés** limpio (`HeroSection.tsx`, `BankingCaseStudy.tsx`).
  - Comentarios explicativos de arquitectura en **español** claro.
  - Commits siguiendo **Conventional Commits**: `feat(hero): ...`, `feat(content): ...`, `test(a11y): ...`.

---

## 7. Flujo de Trabajo por Fases y Cierre Obligatorio (`Continuity Log`)

1. **Trabaja UNA FASE A LA VEZ** siguiendo las 7 fases definidas en `docs/05-Plan-Implementacion-Testing-y-Deploy.md`. No generes código a medias de fases posteriores sin completar y verificar la fase actual.
2. **Prohibido dejar código incompleto:** Cero `TODO`s huérfanos, cero textos *Lorem Ipsum*, cero enlaces muertos (`href="#"`).
3. **Verificación obligatoria antes de cerrar cualquier tarea o sesión:**
   Ejecutar y comprobar el resultado real en terminal de:
   ```bash
   npm run lint
   npm run typecheck
   npm run test
   npm run build
   ```
   *(Y `npm run test:e2e` a partir de la Fase 7).*
4. **Actualización obligatoria de `continuity-log/` en CADA sesión:**
   - Actualizar `continuity-log/current-state.md` reflejando la fase completada, estado de las pruebas y próxima acción exacta.
   - Crear un archivo de bitácora en `continuity-log/sessions/YYYY-MM-DD_<fase-o-tarea>.md` siguiendo la estructura de `continuity-log/TEMPLATE.md`.
