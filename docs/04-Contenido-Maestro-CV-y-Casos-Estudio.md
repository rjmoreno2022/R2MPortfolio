# 04 — Contenido Maestro Verificado (ES / EN), CV Estructurado y Casos de Estudio

> **REGLA DE INTEGRIDAD DE DATOS (OBLIGATORIA PARA AGENTES DE IA):**  
> Todo el texto profesional, fechas, cargos, instituciones, certificaciones, tecnologías y proyectos que aparezcan en el sitio web **DEBEN provenir exclusivamente de este documento**. Está **TERMINANTEMENTE PROHIBIDO** inventar empresas, porcentajes de rendimiento ficticios, premios inexistentes o tecnologías no respaldadas aquí.

---

## 1. Datos de Identidad y Enlaces Oficiales

| Campo | Valor Verificado | Notas para Implementación |
| :--- | :--- | :--- |
| **Nombre Completo** | `Rafael Alejandro Jiménez Moreno` | Usar completo en `H1`, metadatos SEO, JSON-LD y encabezado del modal ejecutivo. |
| **Marca Personal** | `R2M` | Logo oficial en `/brand/r2m-logo.png`. |
| **Rol Principal (ES)** | `Ingeniero en Informática · Coordinador de Sistemas & Full Stack .NET Developer` | |
| **Rol Principal (EN)** | `Computer Engineer · Systems Coordinator & Senior .NET Full Stack Developer` | |
| **Correo Electrónico** | `rjmoreno2022@gmail.com` | Incluir acción "Copiar al portapapeles" + `mailto:rjmoreno2022@gmail.com`. |
| **Teléfono / WhatsApp** | `+58 424-1951742` (`584241951742`) | Enlace `https://wa.me/584241951742?text=...` codificado con `encodeURIComponent`. |
| **Ubicación** | `Caracas, Venezuela` | Aclarar disponibilidad: *Remoto Internacional / Híbrido / Consultoría*. |
| **GitHub** | `https://github.com/Rjmoreno2022` | Handle visible: `@Rjmoreno2022`. |
| **LinkedIn** | Búsqueda/Perfil: `Rafael Alejandro Jiménez Moreno` (`https://www.linkedin.com/in/rafael-alejandro-jimenez-moreno` — configurable en constante única `SITE_LINKS.linkedin` en `src/content/` para ajuste rápido de slug exacto). | Centralizar URL en una sola constante para fácil actualización si el slug varía. |
| **CV PDF Oficial (ES)** | `/cv/Rafael-Jimenez-CV-ES.pdf` | Nombre sugerido de descarga: `Rafael-Alejandro-Jimenez-Moreno-CV.pdf`. |

---

## 2. Copywriting Ejecutivo Bilingüe (`ES` y `EN`)

### 2.1 Sección Hero & Resumen Ejecutivo

#### Versión Español (`ES`)
- **Badge Superior:** `Coordinador de Sistemas en Banca · Disponible para Retos Senior & Remotos`
- **Titular Principal (`H1`):** `Rafael Alejandro Jiménez Moreno`
- **Subtítulo de Posicionamiento:** `Ingeniero en Informática & Full Stack Software Developer especializado en ecosistema .NET, modernización de sistemas críticos y arquitectura empresarial.`
- **Extracto Ejecutivo (Hero):**
  > Con **6 años de experiencia en el sector bancario** (actualmente **Coordinador de Sistemas en el Venezolano de Crédito**), transformo sistemas empresariales heredados en plataformas web modernas, mantenibles y seguras. Lideré la migración de aplicaciones críticas de escritorio (`.NET Framework 3.5`) hacia **Blazor sobre .NET 8**, estandaricé flujos **Git / Git Flow** a nivel departamental y diseño soluciones modernas bajo **Clean Architecture, DDD, .NET 10 y TypeScript**.
- **Pitch para Vista Rápida de Reclutador (60s):**
  > Ingeniero en Informática (UCAB) cursando Maestría en Sistemas de Información (UCAB), con inglés certificado **C1** y más de 6 años desarrollando, integrando y liderando software transaccional bancario en C# / .NET, APIs REST/SOAP y bases de datos Oracle (PL/SQL), SQL Server e Informix, complementado con dominio práctico de arquitecturas modernas (`.NET 10`, Clean Architecture, Docker, Next.js y React Native).

#### Versión Inglés (`EN` — Nivel Ejecutivo C1)
- **Top Badge:** `Banking Systems Coordinator · Open to Senior Engineering & Remote Opportunities`
- **Main Headline (`H1`):** `Rafael Alejandro Jiménez Moreno`
- **Positioning Subtitle:** `Computer Engineer & Senior .NET Full Stack Developer specializing in mission-critical system modernization and enterprise software architecture.`
- **Executive Summary (Hero):**
  > Backed by **6+ years of experience in the banking sector**—currently serving as **Systems Coordinator at Venezolano de Crédito**—I bridge mission-critical legacy platforms and modern software engineering. I spearheaded the migration of core desktop applications (`.NET Framework 3.5`) to **Blazor on .NET 8**, established **Git & Git Flow** engineering standards across the department, and build resilient systems using **Clean Architecture, DDD, .NET 10, and TypeScript**.
- **Recruiter 60-Second Quick Pitch:**
  > Computer Engineer (UCAB) and M.Sc. in Information Systems candidate (UCAB) with **C1 Certified English** and 6+ years building, integrating, and leading transactional banking software in C# / .NET, REST/SOAP APIs, Oracle (PL/SQL), SQL Server, and Informix—paired with hands-on modern architecture across `.NET 10`, Clean Architecture, PostgreSQL/`pgvector`, Docker, Next.js, and Expo.

---

## 3. Experiencia Profesional Verificada (Trayectoria y Ascenso)

### Organización: **Venezolano de Crédito** *(Sector Bancario · Caracas, Venezuela · Octubre 2020 – Actualidad)*

#### Rol 1 (Actual — Promoción Interna): **Coordinador de Sistemas** | *Systems Coordinator*
- **Periodo:** `06/2026 – Actualidad` (`June 2026 – Present`)
- **Resumen (ES):** Promovido para liderar operativamente una célula de desarrollo bancario, combinando criterio arquitectónico con gestión técnica cercana.
- **Logros Clave (ES):**
  - Coordinación operativa directa de un equipo de **2 desarrolladores**, gestionando la planificación técnica, priorización y asignación de entregables bajo lineamientos de la gerencia.
  - Ejecución continua de **revisiones de código (*code reviews*)**, aseguramiento de estándares de calidad y acompañamiento técnico (*mentoring*) para reducir defectos antes del paso a producción.
- **Key Achievements (EN):**
  - Operational leadership of a **2-developer engineering team**, driving sprint planning, task allocation, and technical execution aligned with IT management goals.
  - Continuous **code reviews**, architectural guidance, and hands-on technical mentorship to uphold maintainability and release reliability in banking environments.

#### Rol 2: **Especialista de Sistemas** | *Systems Specialist (.NET Full Stack Engineer)*
- **Periodo:** `10/2020 – 06/2026` *(Nota: en el CV PDF figura `10/2020 – Presente` reflejando continuidad en la institución; en la interfaz web se conecta visualmente como la base técnica continua que condujo al ascenso a Coordinador en `06/2026`).*
- ** Pilares y Logros Verificados (ES / EN):**
  1. **Modernización Tecnológica / *Legacy Modernization*:**
     - **ES:** Liderazgo técnico en la migración de aplicaciones bancarias críticas (**sistemas de Tesorería y Créditos**) desde entornos de escritorio en `.NET Framework 3.5` hacia plataformas web modernas con **Blazor sobre .NET 8**, utilizadas diariamente por **~20 usuarios internos** en la operativa financiera.
     - **EN:** Led the end-to-end migration of core banking desktop applications (**Treasury and Credit systems**) from `.NET Framework 3.5` to modern web platforms built with **Blazor on .NET 8**, empowering **~20 daily internal operators** in core workflows.
  2. **Desarrollo Backend e Integración Bancaria / *Backend & Enterprise Integration*:**
     - **ES:** Diseño, construcción y mantenimiento de soluciones empresariales en **C# (`.NET Framework` y `.NET 8`)**, integrando procesos centrales mediante servicios y **APIs REST y SOAP**.
     - **EN:** Engineered and maintained enterprise backend services in **C# (`.NET Framework` & `.NET 8`)**, orchestrating core banking workflows through **RESTful APIs and SOAP web services**.
  3. **Estandarización e Ingeniería de Releases / *Engineering Standards & Git Flow*:**
     - **ES:** Diseño e implementación desde cero de flujos de control de versiones con **Git y Git Flow** como estándar oficial del departamento, elevando la trazabilidad de *releases* y disminuyendo incidentes de integración.
     - **EN:** Designed and instituted **Git and Git Flow** branching and release workflows across the department, establishing release traceability and significantly reducing integration conflicts.
  4. **Ingeniería de Bases de Datos Transaccionales / *Relational Database Engineering*:**
     - **ES:** Modelado de esquemas relacionales y programación avanzada de paquetes, *triggers* y procedimientos almacenados en **PL/SQL (Oracle)** y **T-SQL (SQL Server)**, además de mantenimiento de rutinas en **Informix**.
     - **EN:** Designed relational schemas and authored complex packages and stored procedures in **Oracle (PL/SQL)** and **SQL Server**, alongside core banking routines in **Informix**.
  5. **Infraestructura y Despliegue On-Premise / *IIS & Windows Server Administration*:**
     - **ES:** Configuración, endurecimiento operativo y administración de servidores **IIS sobre Windows Server** para el despliegue seguro de portales internos y servicios web transaccionales.
     - **EN:** Configured and administered **IIS web servers on Windows Server** environments for reliable deployment of transactional portals and enterprise web services.
  6. **Continuidad Operativa y Resolución Crítica / *Incident Response & Production Support*:**
     - **ES:** Diagnóstico profundo de incidencias en producción, despliegue de mejoras evolutivas y ejecución controlada de *hotfixes* de emergencia.
     - **EN:** Led root-cause diagnostics for production incidents, delivering continuous improvements and critical emergency hotfixes under strict banking SLAs.

---

## 4. Caso de Estudio Empresarial (NDA-Safe): Modernización Bancaria `.NET 3.5` ➔ `Blazor .NET 8`

> **Aviso obligatorio en UI:** *"Caso de estudio arquitectónico presentado a nivel conceptual respetando estrictamente los acuerdos de confidencialidad y seguridad de la información bancaria."*

- **El Reto Operativo:** Los módulos internos de **Tesorería y Créditos** operaban sobre clientes de escritorio en `.NET Framework 3.5`. Cada cambio funcional exigía redistribución compleja en estaciones de trabajo, existía acoplamiento fuerte con lógica de interfaz heredada y la ausencia de un flujo unificado de ramas generaba fricción al coordinar cambios simultáneos.
- **La Solución Arquitectónica Liderada por Rafael:**
  1. **Transición a Web Empresarial con Blazor (`.NET 8`):** Reingeniería de la capa de presentación hacia una arquitectura web centralizada en C#, eliminando instalaciones cliente y facilitando actualizaciones inmediatas en **IIS**.
  2. **Desacoplamiento vía Servicios (`REST` / `SOAP`):** Encapsulamiento de reglas transaccionales y comunicación segura con motores **Oracle, SQL Server e Informix**.
  3. **Gobierno de Código con `Git + Git Flow`:** Introducción de ramas `main`, `develop`, `feature/*`, `release/*` y `hotfix/*`, institucionalizando la trazabilidad de cambios y preparando el terreno para revisiones de código estructuradas.
- **Impacto Real:** Plataforma en operación diaria para **~20 especialistas bancarios internos** de Tesorería y Créditos, menor tiempo de entrega de *hotfixes* y mejoras, y adopción departamental de buenas prácticas modernas de ingeniería de software.

---

## 5. Proyectos de Ingeniería Destacados (Portafolio Verificable)

Estos proyectos residen en el ecosistema de desarrollo real de Rafael (`GitHub: Rjmoreno2022`) y demuestran dominio de tecnologías *bleeding-edge* complementarias a su carrera bancaria:

### Proyecto 1: **TalentPulse AI** — *Cloud-Native Job Tracker & AI Career Copilot*
- **Categoría:** `.NET 10 · Cloud-Native · Enterprise AI · Clean Architecture`
- **Repositorio:** `https://github.com/Rjmoreno2022` *(enlazar repo específico si es público o perfil `@Rjmoreno2022`)*
- **Problema:** Los profesionales tecnológicos gestionan postulaciones de forma dispersa y adaptan su CV a ciegas sin trazabilidad ni retroalimentación estructurada frente a las vacantes.
- **Solución e Ingeniería Aplicada:**
  - Plataforma construida en **.NET 10 (`C# 13`)** orquestada con **.NET Aspire** (`AppHost` + `ServiceDefaults`).
  - **Clean Architecture + DDD + CQRS (`MediatR`)** con invariantes estrictas de dominio: máquina de estados auditable para postulaciones, historial *append-only* inmutable y control de concurrencia optimista (`xmin` en PostgreSQL).
  - **Persistencia Híbrida Relacional + Vectorial:** **PostgreSQL 16 + `pgvector`** con EF Core 10 para búsqueda semántica por similitud coseno de CVs extraídos localmente con `PdfPig`.
  - **Procesamiento Asíncrono Resiliente e IA Empresarial:** Trabajos durables e idempotentes con **Hangfire**, abstracción `Microsoft.Extensions.AI` (`IChatClient` / `IEmbeddingGenerator`) con salidas JSON Schema estructuradas, defensa contra *Prompt Injection*, modo `Mock` determinista para CI/CD sin costo, notificaciones en tiempo real vía **Redis Pub/Sub → SignalR** y observabilidad **FinOps con OpenTelemetry** + pruebas de integración reales con **Testcontainers**.
- **Stack Tags:** `.NET 10`, `C# 13`, `.NET Aspire`, `Blazor Server`, `MudBlazor`, `PostgreSQL 16 + pgvector`, `Hangfire`, `Redis`, `SignalR`, `Microsoft.Extensions.AI`, `OpenTelemetry`, `Testcontainers`.

### Proyecto 2: **FinTrack** — *Plataforma de Finanzas Personales Bimonetaria con DDD*
- **Categoría:** `.NET 10 · Domain-Driven Design · Financial Engineering · CI/CD`
- **Problema:** En economías multimoneda (USD / VES / USDT), las apps tradicionales de finanzas fallan al registrar tasas históricas reales, distorsionando reportes patrimoniales pasados cuando fluctúa el tipo de cambio.
- **Solución e Ingeniería Aplicada:**
  - Aplicación empresarial en **.NET 10 + Blazor Server + MudBlazor** estructurada bajo **Clean Architecture y DDD** (*Entities*, *Value Objects* inmutables como `Money`, *Aggregate Roots*, *Domain Events* y patrón `Result<T>`).
  - Soporte transaccional multimoneda (**USD / VES / USDT**) con sincronización de tasas oficiales (BCV) e inmutabilidad histórica de saldos, gestión de presupuestos, metas de ahorro, deudas y suscripciones.
  - Motor profesional de reportería financiera exportable a **PDF (`QuestPDF`)** y **Excel (`ClosedXML`)**.
  - Calidad verificada con **más de 150 pruebas automatizadas** (`xUnit`, `FluentAssertions`, `Moq`), contenedorización multi-stage en **Docker** y pipeline **CI/CD en GitHub Actions** contra **SQL Server 2022**.
- **Stack Tags:** `.NET 10`, `Blazor Server`, `MudBlazor`, `Clean Architecture`, `DDD`, `CQRS (MediatR)`, `EF Core 10`, `SQL Server 2022`, `QuestPDF`, `ClosedXML`, `xUnit (150+ tests)`, `Docker`, `GitHub Actions`.

### Proyecto 3: **DeliLocal** — *Plataforma Omnicanal (Web + Móvil + API) de Pedidos en Tiempo Real*
- **Categoría:** `Full Stack TypeScript · Monorepo · Real-Time WebSockets · Mobile`
- **Repositorio:** `https://github.com/rjmoreno2022/DeliLocal`
- **Problema:** Los comercios gastronómicos locales pierden trazabilidad gestionando pedidos por mensajería informal, lidiando simultáneamente con conversión diaria USD/VES y confirmación manual de pagos locales (Pago Móvil, Zelle, efectivo).
- **Solución e Ingeniería Aplicada:**
  - **Monorepo profesional con Turborepo** compartiendo contratos, esquemas **Zod**, máquina de estados de pedidos y utilidades monetarias exactas (`Decimal`) en un paquete común `@delilocal/shared`.
  - **Backend API en NestJS 10 + Prisma 5 + PostgreSQL 16** con autenticación JWT + Refresh Tokens, validación estricta en servidor (cálculo de precios garantizado en backend y *snapshots* históricos inmutables por pedido).
  - **Omnicanalidad en Tiempo Real:** Tienda y panel administrativo Kanban en **Next.js 14 (App Router + Tailwind + shadcn/ui)** + aplicación móvil nativa en **React Native (Expo SDK 51)** sincronizadas al instante mediante **Socket.IO WebSockets** y notificaciones *push*.
- **Stack Tags:** `TypeScript 5`, `Turborepo`, `NestJS 10`, `Next.js 14`, `React Native (Expo)`, `PostgreSQL 16`, `Prisma ORM`, `Socket.IO`, `Tailwind CSS`, `Zod`, `Vitest`.

### Proyecto 4 *(Mención Secundaria / Evolución Full Stack)*: **Travelink**
- **Resumen:** Aplicación web Full Stack desarrollada con **React.js** en el frontend y **Python (Flask + SQLAlchemy)** sobre **PostgreSQL** en el backend, consolidando fundamentos de APIs RESTful y despliegue en la nube durante su especialización intensiva en *4Geeks Academy*.

---

## 6. Matriz Verificada de Habilidades por Dominio

1. **Backend, Ecosistema .NET & Arquitectura de Software:**
   - `C#` · `.NET (.NET Framework 3.5–4.8, .NET 8, .NET 10)` · `ASP.NET Core` · `Clean Architecture` · `Domain-Driven Design (DDD)` · `CQRS & MediatR` · `APIs REST & Servicios SOAP` · `Node.js & NestJS` · `Python (Flask)` · `Microsoft.Extensions.AI` · `Hangfire`.
2. **Frontend Web & Experiencias Interactivas / Móvil:**
   - `Blazor (Server & Web)` · `MudBlazor` · `React` · `Next.js (App Router)` · `TypeScript` · `JavaScript (ES6+)` · `HTML5 & CSS3` · `Tailwind CSS` · `Bootstrap` · `React Native (Expo)`.
3. **Bases de Datos, Modelado & Persistencia de Alto Rendimiento:**
   - `Oracle Database (PL/SQL, Paquetes y Procedimientos Almacenados)` · `SQL Server (T-SQL)` · `PostgreSQL 16 + pgvector` · `Informix` · `Entity Framework Core` · `Prisma ORM` · `Redis (Caché & Pub/Sub)`.
4. **DevOps, Infraestructura, Calidad & Desarrollo Asistido por IA:**
   - `Git & Git Flow` · `IIS (Internet Information Services) & Windows Server` · `Docker & Docker Compose` · `.NET Aspire` · `GitHub Actions (CI/CD)` · `OpenTelemetry & Serilog` · `xUnit / Vitest / Testcontainers` · `Google Antigravity & AI-Augmented Engineering`.

---

## 7. Educación e Idiomas Verificados

### Educación Formal y Especialización
1. **Maestría en Sistemas de Información** *(M.Sc. in Information Systems)*
   - **Institución:** Universidad Católica Andrés Bello (UCAB) — Caracas, Venezuela
   - **Periodo:** `2024 – Presente` *(En curso)*
2. **Ingeniero en Informática** *(B.Sc. in Computer Engineering)*
   - **Institución:** Universidad Católica Andrés Bello (UCAB) — Caracas, Venezuela
   - **Periodo:** `2016 – 2023`
3. **Full Stack Software Developer** *(Certificación Intensiva)*
   - **Institución:** 4Geeks Academy — Caracas, Venezuela
   - **Periodo:** `2023`

### Idiomas
- **Español:** Nativo (`Native Speaker`).
- **Inglés:** **Certificado C1 — Wall Street English** · Competencia Conversacional Profesional (**B2+**).
