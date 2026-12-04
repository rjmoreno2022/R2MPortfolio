# ADR-002: Fuente Única de Verdad Tipada con Zod y Soporte Bilingüe Nativo (`ES` / `EN`)

- **Estado:** Aceptado
- **Fecha:** 2026-12-03

## Contexto
Con certificación de inglés **C1 (Wall Street English)** y experiencia bancaria senior, el perfil apunta tanto a cargos de liderazgo/arquitectura en habla hispana como a posiciones remotas internacionales en inglés. Además, mantener textos incrustados dentro de componentes JSX provoca desincronización al actualizar el CV.

## Decisión
1. Soportar dos idiomas de primera clase mediante rutas estáticas `/es` y `/en` con metadatos `hreflang` independientes.
2. Extraer el 100% del contenido profesional a `src/content/profile.es.ts` y `src/content/profile.en.ts`, validados mediante un contrato **Zod** (`src/content/schema.ts`) y pruebas unitarias automatizadas en **Vitest** que garanticen paridad estructural 1:1 entre ambos idiomas.

## Consecuencias
- Actualizar un cargo, agregar un nuevo proyecto o ajustar un enlace requiere editar únicamente `src/content/`.
- El pipeline de CI impide desplegar traducciones incompletas o enlaces rotos a activos en `public/`.
