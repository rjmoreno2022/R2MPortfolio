# 🚀 R2M Portfolio — Rafael Alejandro Jiménez Moreno

> **Plataforma Web Ejecutiva, CV Interactivo y Portafolio de Ingeniería de Software** diseñado bajo principios de **Conversión para Captación de Talento**, arquitectura **Static-First (Next.js 15 + TypeScript Estricto + Tailwind CSS v4)**, experiencia **Bilingüe (`ES` / `EN`)** e identidad visual **`R2M`**.

[![Next.js 15](https://img.shields.io/badge/Next.js-15_(App_Router)-000000?logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript 5](https://img.shields.io/badge/TypeScript-5.x_Strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Zod](https://img.shields.io/badge/Content_Schema-Zod_Validated-3E67B1?logo=zod&logoColor=white)](https://zod.dev/)
[![i18n](https://img.shields.io/badge/i18n-ES_%7C_EN_(C1)-7020B8)](#)
[![Deploy](https://img.shields.io/badge/Edge_Deploy-Vercel-000000?logo=vercel&logoColor=white)](https://vercel.com/)

---

## 🎯 Propósito del Proyecto

**R2M Portfolio** es el punto de entrada profesional de **Rafael Alejandro Jiménez Moreno** (*Ingeniero en Informática · Coordinador de Sistemas en el Venezolano de Crédito · Full Stack .NET Software Developer*).

Está diseñado desde la doble óptica de **Arquitectura de Software** y **Captación Ejecutiva de Talentos** para responder en tres niveles de profundidad a quienes abren el enlace:
1. **Escaneo de 6 Segundos (IT Recruiters):** Posicionamiento claro, inglés certificado **C1**, ubicación/modalidad remota, descarga de CV oficial en 1 clic, copiado instantáneo de correo y modal **"Vista Reclutador en 60s" (`Ctrl+K` / `⌘K`)**.
2. **Evaluación de 60 Segundos (Hiring Managers / Gerentes de TI):** Trayectoria de **6+ años en banca**, ascenso interno a **Coordinador de Sistemas**, liderazgo técnico, estandarización con `Git Flow` y formación de pregrado + Maestría en la **UCAB**.
3. **Inmersión de 5 Minutos (Tech Leads / Arquitectos):** Caso de estudio interactivo (seguro bajo NDA) de la migración bancaria de `.NET Framework 3.5` a **Blazor sobre .NET 8**, complementado con fichas arquitectónicas verificables de **TalentPulse AI** (`.NET 10` + Aspire + `pgvector` + IA), **FinTrack** (`.NET 10` + DDD + 150+ tests) y **DeliLocal** (`Turborepo` + `NestJS` + `Next.js` + `Expo` + `Socket.IO`).

---

## 🏗️ Arquitectura y Stack Tecnológico

| Capa | Tecnología | Propósito |
| :--- | :--- | :--- |
| **Framework & Rendering** | **Next.js 15** (App Router, SSG) | Páginas `/es` y `/en` pre-generadas en el Edge (`0 ms` *cold start*). |
| **Lenguaje & Contratos** | **TypeScript 5** + **Zod** | Fuente única de verdad tipada en `src/content/` sin textos *hardcodeados*. |
| **Sistema de Diseño** | **Tailwind CSS v4** + **`next-themes`** | Estética ejecutiva con paleta oficial `R2M` (`#3820A0` / `#7020B8`) en modo Oscuro y Claro. |
| **Accesibilidad & UI** | **Radix UI** + **Motion** + **Lucide** | Diálogos/pestañas WAI-ARIA accesibles por teclado y micro-interacciones fluidas. |
| **SEO & Social Cards** | **`next/og`**, **JSON-LD (`Person`)**, `sitemap.ts` | Tarjetas OpenGraph automáticas para LinkedIn/WhatsApp y datos estructurados para buscadores. |
| **Calidad & Testing** | **Vitest** + **Playwright** + **Axe a11y** | Validación de paridad `ES`/`EN`, pruebas de humo E2E y cero violaciones críticas WCAG. |

---

## 📁 Estructura del Repositorio

```text
R2MPortfolio/
├── AGENTS.md                                      # Instrucciones obligatorias para agentes de IA
├── README.md                                      # Resumen general del repositorio
├── continuity-log/                                # Estado actual, ADRs y bitácora entre sesiones de IA
│   ├── current-state.md                           # Punto de partida obligatorio en cada sesión
│   ├── TEMPLATE.md                                # Plantilla estándar de registro de sesión
│   ├── decisions/                                 # Registros de decisiones de arquitectura (ADR-001..003)
│   └── sessions/                                  # Historial cronológico de sesiones de desarrollo
├── docs/                                          # Documentación Maestra de Ingeniería y Producto
│   ├── 01-Vision-Estrategia-Talento-y-Marca.md    # Psicología del reclutador, marca R2M y auditoría de CV
│   ├── 02-Arquitectura-Tecnica-y-Modelo-Datos.md  # Stack, estructura Next.js 15, esquemas Zod, SEO y seguridad
│   ├── 03-Sistema-Diseno-UI-UX-y-Secciones.md     # Tokens de color, tipografía, reglas de activos y secciones
│   ├── 04-Contenido-Maestro-CV-y-Casos-Estudio.md # Copywriting verificado (ES/EN), caso bancario y proyectos
│   └── 05-Plan-Implementacion-Testing-y-Deploy.md # Plan de ejecución en 7 fases verticales, tests y deploy
└── public/                                        # Activos oficiales listos para producción
    ├── brand/r2m-logo.png                         # Logotipo personal R2M (1024x367 PNG transparente)
    ├── images/rafael-hero-ucab.jpg                # Retrato principal Hero (957x970)
    ├── images/rafael-formal-ucab.jpg              # Retrato institucional UCAB Ingeniería (1024x768, 4:3)
    └── cv/Rafael-Jimenez-CV-ES.pdf                # Currículum oficial en PDF listo para descarga
```

---

## 📚 Guía para Iniciar el Desarrollo con un Agente de IA

1. Abre la carpeta `C:\Develops\R2MPortfolio` como tu *workspace* activo en tu editor / agente (ej. Google Antigravity, Cursor, Claude Code).
2. Indica al modelo de IA:
   > *"Lee `AGENTS.md` y `continuity-log/current-state.md` completos, revisa la documentación en `docs/` y ejecuta la **Fase 1** del plan de implementación."*
3. Avanza fase por fase (`Fase 1` a `Fase 7`) verificando cada entrega antes de pasar a la siguiente.
