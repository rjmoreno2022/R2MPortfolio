# ADR-001: Selección de Next.js 15 (Static-First SSG) + TypeScript Estricto sobre Blazor para el Portafolio Público

- **Estado:** Aceptado
- **Fecha:** 2026-12-03

## Contexto
Rafael cuenta con sólida experiencia tanto en `.NET / Blazor` como en el ecosistema moderno `TypeScript / Next.js`. El objetivo de **R2M Portfolio** es actuar como un enlace público de altísima conversión abierto por reclutadores y gerentes desde navegadores móviles (LinkedIn, WhatsApp, clientes de correo) y escritorio en todo el mundo.

## Decisión
Construir el proyecto con **Next.js 15 (App Router, generación estática SSG para `/es` y `/en`)**, **TypeScript 5 estricto**, **Tailwind CSS v4** y despliegue en **Vercel Edge CDN**, sin base de datos requerida en tiempo de lectura.

## Consecuencias Positivas
1. **Cero *Cold Start* (`< 100 ms` TTFB):** A diferencia de contenedores gratuitos dormidos o circuitos SignalR de Blazor Server en redes móviles inestables, el HTML estático responde de forma instantánea.
2. **SEO y Previsualización Social Superior:** Generación nativa de `sitemap.xml`, `JSON-LD` y tarjetas OpenGraph (`next/og`) para previsualizaciones impecables al compartir el enlace.
3. **Evidencia Políglota Verificable:** Mientras `TalentPulse AI` y `FinTrack` demuestran maestría profunda en `.NET 10`, Clean Architecture y Blazor, el código fuente de este portafolio demuestra dominio profesional de React/Next.js y TypeScript estricto.
4. **Costo Operativo `$0` y Disponibilidad `99.99%`:** Sin bases de datos que se pausen por inactividad.
