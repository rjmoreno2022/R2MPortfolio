# ADR-003: Arquitectura UX de Revelación Progresiva en 3 Capas e Identidad Visual `R2M`

- **Estado:** Aceptado
- **Fecha:** 2026-12-03

## Contexto
Los reclutadores dedican ~6 segundos al primer escaneo, los gerentes ~60 segundos a validar trayectoria/liderazgo, y los *Tech Leads* varios minutos a inspeccionar decisiones de arquitectura. Adicionalmente, la experiencia bancaria está protegida por acuerdos de confidencialidad (NDA) y el isotipo `R2M` utiliza tonos índigo oscuros que requieren cuidado especial en modo oscuro.

## Decisión
1. Estructurar la página en **3 capas de profundidad** más un modal ejecutivo rápido (**"Vista Reclutador en 60s" / `Ctrl+K`**).
2. Presentar la experiencia en **Venezolano de Crédito** agrupada por institución para evidenciar claramente el **ascenso interno** de *Especialista de Sistemas* a *Coordinador de Sistemas*.
3. Combinar un **Caso de Estudio Bancario conceptual (seguro bajo NDA)** con fichas técnicas profundas de proyectos propios verificables (**TalentPulse AI**, **FinTrack**, **DeliLocal**).
4. Prohibir barras de porcentaje arbitrarias en habilidades; usar una **Matriz de Competencias por Dominio filtrable por rol**.
5. Encapsular `/brand/r2m-logo.png` en un componente `<BrandLogo />` que garantice contraste legible del dígito índigo `2` sobre temas oscuros, y mantener relación `4:3` (`object-top`) en `/images/rafael-formal-ucab.jpg`.
