import { SITE_ASSETS, SITE_LINKS } from './constants';
import type { ProfileContent } from './schema';

/**
 * Fuente única de verdad en Español.
 * Todos los datos provienen exclusivamente de docs/04-Contenido-Maestro-CV-y-Casos-Estudio.md.
 */
export const profileEs: ProfileContent = {
  locale: 'es',
  basics: {
    fullName: 'Rafael Alejandro Jiménez Moreno',
    shortBrandName: 'R2M',
    headline:
      'Ingeniero en Informática · Coordinador de Sistemas & Full Stack .NET Developer',
    subheadline:
      'Ingeniero en Informática & Full Stack Software Developer especializado en ecosistema .NET, modernización de sistemas críticos y arquitectura empresarial.',
    executiveSummary:
      'Con 6 años de experiencia en el sector bancario (actualmente Coordinador de Sistemas en el Venezolano de Crédito), transformo sistemas empresariales heredados en plataformas web modernas, mantenibles y seguras. Lideré la migración de aplicaciones críticas de escritorio (.NET Framework 3.5) hacia Blazor sobre .NET 8, estandaricé flujos Git / Git Flow a nivel departamental y diseño soluciones modernas bajo Clean Architecture, DDD, .NET 10 y TypeScript.',
    currentRoleBadge: 'Coordinador de Sistemas @ Venezolano de Crédito',
    availabilityBadge:
      'Coordinador de Sistemas en Banca · Disponible para Retos Senior & Remotos',
    location: 'Caracas, Venezuela',
    workModes: ['Remoto Internacional', 'Híbrido', 'Consultoría'],
    email: SITE_LINKS.email,
    githubUrl: SITE_LINKS.github,
    linkedinUrl: SITE_LINKS.linkedin,
    logoPath: SITE_ASSETS.logoPath,
    heroImagePath: SITE_ASSETS.heroImagePath,
    formalImagePath: SITE_ASSETS.formalImagePath,
    cvPdfPath: SITE_ASSETS.cvPdfPath,
  },
  recruiterQuickBrief: {
    title: 'Resumen Ejecutivo en 60 Segundos',
    elevatorPitch:
      'Ingeniero en Informática (UCAB) cursando Maestría en Sistemas de Información (UCAB), con inglés certificado C1 y más de 6 años desarrollando, integrando y liderando software transaccional bancario en C# / .NET, APIs REST/SOAP y bases de datos Oracle (PL/SQL), SQL Server e Informix, complementado con dominio práctico de arquitecturas modernas (.NET 10, Clean Architecture, Docker, Next.js y React Native).',
    idealRoles: [
      'Senior .NET Backend / Full Stack Developer',
      'Software Engineer (.NET / TypeScript)',
      'Tech Lead / Systems Coordinator',
    ],
    keyDifferentiators: [
      '6+ años en producción bancaria continua con ascenso interno a Coordinador de Sistemas en Venezolano de Crédito.',
      'Experiencia real modernizando sistemas críticos de Tesorería y Créditos (.NET Framework 3.5 a Blazor .NET 8).',
      'Dominio comprobable de arquitecturas modernas (.NET 10, Clean Architecture, DDD, PostgreSQL/pgvector, Next.js, NestJS).',
      'Inglés Certificado C1 (Wall Street English) con fluidez conversacional profesional (B2+) y formación de posgrado en la UCAB.',
    ],
  },
  metrics: [
    {
      id: 'banking-experience',
      value: '6+ Años',
      label: 'Sector Bancario en Producción',
      detail:
        'Trayectoria continua en Venezolano de Crédito con ascenso interno a Coordinador de Sistemas.',
    },
    {
      id: 'dotnet-modernization',
      value: '.NET 3.5 ➔ 8/10',
      label: 'Modernización Legacy a Cloud-Native',
      detail:
        'Migración de aplicaciones críticas de Tesorería y Créditos hacia Blazor sobre .NET 8.',
    },
    {
      id: 'english-c1',
      value: 'C1 Inglés',
      label: 'Certificado Wall Street English',
      detail:
        'Competencia conversacional profesional B2+ y español nativo para equipos internacionales.',
    },
    {
      id: 'architecture-leadership',
      value: 'Clean Arch & DDD',
      label: 'Liderazgo Técnico & Estándares',
      detail:
        'Implementación departamental de Git Flow, code reviews y arquitectura de software moderna.',
    },
  ],
  experience: [
    {
      id: 'venezolano-de-credito',
      company: 'Venezolano de Crédito',
      industry: 'Sector Bancario y Financiero',
      location: 'Caracas, Venezuela',
      totalTenure: 'Octubre 2020 – Actualidad (6+ años)',
      roles: [
        {
          id: 'systems-coordinator',
          title: 'Coordinador de Sistemas',
          period: '06/2026 – Actualidad',
          isCurrent: true,
          promotionNote:
            'Promoción interna tras casi 6 años como Especialista de Sistemas',
          summary:
            'Promovido para liderar operativamente una célula de desarrollo bancario, combinando criterio arquitectónico con gestión técnica cercana.',
          achievements: [
            {
              category: 'Liderazgo Operativo de Equipo',
              description:
                'Coordinación operativa directa de un equipo de 2 desarrolladores, gestionando la planificación técnica, priorización y asignación de entregables bajo lineamientos de la gerencia.',
              tags: ['Liderazgo Técnico', 'Planificación', 'Gestión de Entregas'],
            },
            {
              category: 'Calidad de Código y Mentoría',
              description:
                'Ejecución continua de revisiones de código (code reviews), aseguramiento de estándares de calidad y acompañamiento técnico (mentoring) para reducir defectos antes del paso a producción.',
              tags: ['Code Reviews', 'Mentoring', 'Estándares de Calidad'],
            },
          ],
        },
        {
          id: 'systems-specialist',
          title: 'Especialista de Sistemas',
          period: '10/2020 – 06/2026',
          isCurrent: false,
          summary:
            'Base técnica continua de ingeniería de software bancario: modernización de plataformas críticas, desarrollo backend, bases de datos transaccionales, gobierno de releases e infraestructura IIS.',
          achievements: [
            {
              category: 'Modernización Tecnológica',
              description:
                'Liderazgo técnico en la migración de aplicaciones bancarias críticas (sistemas de Tesorería y Créditos) desde entornos de escritorio en .NET Framework 3.5 hacia plataformas web modernas con Blazor sobre .NET 8, utilizadas diariamente por ~20 usuarios internos en la operativa financiera.',
              tags: ['.NET Framework 3.5', 'Blazor', '.NET 8', 'Tesorería y Créditos'],
            },
            {
              category: 'Desarrollo Backend e Integración Bancaria',
              description:
                'Diseño, construcción y mantenimiento de soluciones empresariales en C# (.NET Framework y .NET 8), integrando procesos centrales mediante servicios y APIs REST y SOAP.',
              tags: ['C#', '.NET 8', 'REST APIs', 'SOAP'],
            },
            {
              category: 'Estandarización e Ingeniería de Releases',
              description:
                'Diseño e implementación desde cero de flujos de control de versiones con Git y Git Flow como estándar oficial del departamento, elevando la trazabilidad de releases y disminuyendo incidentes de integración.',
              tags: ['Git', 'Git Flow', 'Release Engineering'],
            },
            {
              category: 'Ingeniería de Bases de Datos Transaccionales',
              description:
                'Modelado de esquemas relacionales y programación avanzada de paquetes, triggers y procedimientos almacenados en PL/SQL (Oracle) y T-SQL (SQL Server), además de mantenimiento de rutinas en Informix.',
              tags: ['Oracle PL/SQL', 'SQL Server T-SQL', 'Informix'],
            },
            {
              category: 'Infraestructura y Despliegue On-Premise',
              description:
                'Configuración, endurecimiento operativo y administración de servidores IIS sobre Windows Server para el despliegue seguro de portales internos y servicios web transaccionales.',
              tags: ['IIS', 'Windows Server', 'Despliegue On-Premise'],
            },
            {
              category: 'Continuidad Operativa y Resolución Crítica',
              description:
                'Diagnóstico profundo de incidencias en producción, despliegue de mejoras evolutivas y ejecución controlada de hotfixes de emergencia.',
              tags: ['Soporte Producción', 'Hotfixes', 'Diagnóstico Crítico'],
            },
          ],
        },
      ],
    },
  ],
  bankingCaseStudy: {
    title: 'Modernización Bancaria: .NET Framework 3.5 ➔ Blazor .NET 8',
    confidentialityNotice:
      'Caso de estudio arquitectónico presentado a nivel conceptual respetando estrictamente los acuerdos de confidencialidad y seguridad de la información bancaria.',
    context:
      'Los módulos internos de Tesorería y Créditos operaban sobre clientes de escritorio en .NET Framework 3.5. Cada cambio funcional exigía redistribución compleja en estaciones de trabajo, existía acoplamiento fuerte con lógica de interfaz heredada y la ausencia de un flujo unificado de ramas generaba fricción al coordinar cambios simultáneos.',
    beforeState: {
      title: 'Estado Legacy (Antes)',
      stack: [
        '.NET Framework 3.5 Desktop',
        'Acoplamiento UI / Lógica Heredada',
        'Distribución por Estación de Trabajo',
        'Versionamiento sin Flujo Unificado',
      ],
      painPoints: [
        'Cada cambio funcional exigía redistribución compleja en estaciones de trabajo de Tesorería y Créditos.',
        'Fuerte acoplamiento entre la interfaz de escritorio heredada y la lógica operativa.',
        'Ausencia de un flujo estandarizado de ramas, generando fricción y riesgo de colisiones en releases.',
      ],
    },
    afterState: {
      title: 'Arquitectura Modernizada (Después)',
      stack: [
        'Blazor sobre .NET 8',
        'IIS / Windows Server',
        'APIs REST & Servicios SOAP',
        'Oracle PL/SQL · SQL Server · Informix',
        'Git + Git Flow',
      ],
      outcomes: [
        'Plataforma web centralizada en operación diaria para ~20 especialistas bancarios internos de Tesorería y Créditos.',
        'Actualizaciones inmediatas desde IIS eliminando instalaciones cliente por estación de trabajo.',
        'Menor tiempo de entrega de hotfixes y mejoras con trazabilidad formal mediante Git Flow y code reviews.',
      ],
    },
    engineeringPillars: [
      {
        title: 'Transición a Web Empresarial con Blazor (.NET 8)',
        description:
          'Reingeniería de la capa de presentación hacia una arquitectura web centralizada en C#, eliminando instalaciones cliente y facilitando actualizaciones inmediatas en IIS.',
      },
      {
        title: 'Desacoplamiento vía Servicios (REST / SOAP)',
        description:
          'Encapsulamiento de reglas transaccionales y comunicación segura con motores Oracle, SQL Server e Informix.',
      },
      {
        title: 'Gobierno de Código con Git + Git Flow',
        description:
          'Introducción de ramas main, develop, feature/*, release/* y hotfix/*, institucionalizando la trazabilidad de cambios y preparando el terreno para revisiones de código estructuradas.',
      },
    ],
  },
  projects: [
    {
      slug: 'talentpulse-ai',
      name: 'TalentPulse AI',
      tagline: 'Cloud-Native Job Tracker & AI Career Copilot',
      category: '.NET 10 · Cloud-Native · Enterprise AI · Clean Architecture',
      featured: true,
      roleFilterTags: ['all', 'dotnet-backend', 'leadership-architecture'],
      problem:
        'Los profesionales tecnológicos gestionan postulaciones de forma dispersa y adaptan su CV a ciegas sin trazabilidad ni retroalimentación estructurada frente a las vacantes.',
      solution:
        'Plataforma empresarial en .NET 10 (C# 13) orquestada con .NET Aspire que combina seguimiento auditable de postulaciones, búsqueda semántica vectorial de CVs con pgvector y análisis estructurado con IA bajo observabilidad FinOps.',
      architectureSummary:
        'Clean Architecture + DDD + CQRS (MediatR) con persistencia híbrida relacional/vectorial en PostgreSQL 16 + pgvector, trabajos durables en Hangfire, mensajería en tiempo real Redis Pub/Sub ➔ SignalR y pruebas de integración reales con Testcontainers.',
      architectureDiagramAsciiOrSteps: [
        '1. Orquestación Cloud-Native: .NET Aspire (AppHost + ServiceDefaults) + OpenTelemetry FinOps',
        '2. Presentación Web: Blazor Server + MudBlazor con notificaciones en tiempo real vía SignalR',
        '3. Aplicación y Dominio: Clean Architecture + DDD + CQRS (MediatR) + máquina de estados auditable + historial append-only',
        '4. Procesamiento IA y Jobs: Hangfire (durable/idempotente) + Microsoft.Extensions.AI (JSON Schema, defensa Prompt Injection, modo Mock CI/CD) + PdfPig',
        '5. Datos y Concurrencia: PostgreSQL 16 + pgvector (similitud coseno, concurrencia optimista xmin) + Redis Pub/Sub',
      ],
      keyEngineeringHighlights: [
        'Máquina de estados auditable con historial append-only inmutable y control de concurrencia optimista (xmin en PostgreSQL).',
        'Persistencia híbrida relacional + vectorial en PostgreSQL 16 + pgvector con EF Core 10 y extracción local de PDFs con PdfPig.',
        'Abstracción Microsoft.Extensions.AI (IChatClient / IEmbeddingGenerator) con salidas JSON Schema, defensa contra Prompt Injection y modo Mock determinista para CI/CD sin costo.',
        'Trabajos durables con Hangfire, notificaciones en tiempo real Redis Pub/Sub ➔ SignalR, observabilidad OpenTelemetry y pruebas de integración con Testcontainers.',
      ],
      techStack: [
        '.NET 10',
        'C# 13',
        '.NET Aspire',
        'Blazor Server',
        'MudBlazor',
        'PostgreSQL 16 + pgvector',
        'Hangfire',
        'Redis',
        'SignalR',
        'Microsoft.Extensions.AI',
        'OpenTelemetry',
        'Testcontainers',
      ],
      repoUrl: SITE_LINKS.github,
    },
    {
      slug: 'fintrack',
      name: 'FinTrack',
      tagline: 'Plataforma de Finanzas Personales Bimonetaria con DDD',
      category: '.NET 10 · Domain-Driven Design · Financial Engineering · CI/CD',
      featured: true,
      roleFilterTags: ['all', 'dotnet-backend', 'leadership-architecture'],
      problem:
        'En economías multimoneda (USD / VES / USDT), las apps tradicionales de finanzas fallan al registrar tasas históricas reales, distorsionando reportes patrimoniales pasados cuando fluctúa el tipo de cambio.',
      solution:
        'Aplicación financiera en .NET 10 + Blazor Server + MudBlazor diseñada con Clean Architecture y DDD que preserva la inmutabilidad histórica de tasas oficiales (BCV) y saldos multimoneda, con reportería PDF/Excel y suite de más de 150 pruebas automatizadas.',
      architectureSummary:
        'Clean Architecture + DDD estricto (Entities, Value Objects inmutables como Money, Aggregate Roots, Domain Events y Result<T>), CQRS con MediatR, EF Core 10 sobre SQL Server 2022, Docker multi-stage y CI/CD en GitHub Actions.',
      architectureDiagramAsciiOrSteps: [
        '1. Interfaz Ejecutiva: Blazor Server + MudBlazor para control bimonetario, presupuestos, metas, deudas y suscripciones',
        '2. Capa de Aplicación: CQRS con MediatR + patrón Result<T> para flujo de errores sin excepciones de control',
        '3. Núcleo de Dominio (DDD): Aggregate Roots, Value Objects inmutables (Money), Domain Events e inmutabilidad histórica de tasas BCV (USD/VES/USDT)',
        '4. Persistencia y Reportería: EF Core 10 + SQL Server 2022 + exportación profesional PDF (QuestPDF) y Excel (ClosedXML)',
        '5. Calidad y Entrega: +150 pruebas automatizadas (xUnit, FluentAssertions, Moq) + Docker multi-stage + GitHub Actions CI/CD',
      ],
      keyEngineeringHighlights: [
        'Modelado DDD riguroso con Value Objects inmutables (Money), Aggregate Roots, Domain Events y patrón Result<T>.',
        'Soporte transaccional multimoneda (USD / VES / USDT) con sincronización de tasas oficiales BCV e inmutabilidad histórica de saldos.',
        'Motor de reportería financiera exportable a PDF (QuestPDF) y Excel (ClosedXML).',
        'Calidad verificada con más de 150 pruebas automatizadas (xUnit, FluentAssertions, Moq), Docker multi-stage y GitHub Actions CI/CD.',
      ],
      techStack: [
        '.NET 10',
        'Blazor Server',
        'MudBlazor',
        'Clean Architecture',
        'DDD',
        'CQRS (MediatR)',
        'EF Core 10',
        'SQL Server 2022',
        'QuestPDF',
        'ClosedXML',
        'xUnit (150+ tests)',
        'Docker',
        'GitHub Actions',
      ],
      repoUrl: SITE_LINKS.github,
    },
    {
      slug: 'delilocal',
      name: 'DeliLocal',
      tagline: 'Plataforma Omnicanal (Web + Móvil + API) de Pedidos en Tiempo Real',
      category: 'Full Stack TypeScript · Monorepo · Real-Time WebSockets · Mobile',
      featured: true,
      roleFilterTags: ['all', 'fullstack', 'leadership-architecture'],
      problem:
        'Los comercios gastronómicos locales pierden trazabilidad gestionando pedidos por mensajería informal, lidiando simultáneamente con conversión diaria USD/VES y confirmación manual de pagos locales (Pago Móvil, Zelle, efectivo).',
      solution:
        'Monorepo Full Stack en TypeScript con Turborepo integrando tienda web, panel administrativo Kanban en Next.js 14, app móvil nativa en React Native (Expo) y API en NestJS 10 sincronizados en tiempo real mediante Socket.IO.',
      architectureSummary:
        'Monorepo Turborepo con paquete compartido @delilocal/shared (esquemas Zod, máquina de estados de pedidos y aritmética monetaria exacta Decimal), backend NestJS 10 + Prisma 5 + PostgreSQL 16 con snapshots históricos inmutables por pedido.',
      architectureDiagramAsciiOrSteps: [
        '1. Paquete Compartido (@delilocal/shared): Contratos TypeScript, esquemas Zod, máquina de estados y cálculos exactos (Decimal) USD/VES',
        '2. Backend API: NestJS 10 + Prisma 5 + PostgreSQL 16 + JWT/Refresh Tokens + validación y cálculo de precios en servidor',
        '3. Tiempo Real: Socket.IO WebSockets sincronizando cocina, panel Kanban y clientes + notificaciones push',
        '4. Web Omnicanal: Tienda y panel administrativo Kanban en Next.js 14 (App Router + Tailwind CSS + shadcn/ui)',
        '5. Aplicación Móvil: React Native (Expo SDK 51) compartiendo contratos tipados y pruebas con Vitest',
      ],
      keyEngineeringHighlights: [
        'Monorepo Turborepo con contratos compartidos en @delilocal/shared (Zod, máquina de estados y cálculos exactos Decimal USD/VES).',
        'Seguridad financiera en servidor: cálculo de precios validado en backend y snapshots históricos inmutables por pedido.',
        'Autenticación JWT + Refresh Tokens sobre NestJS 10, Prisma 5 y PostgreSQL 16.',
        'Sincronización en tiempo real entre tienda web Next.js 14, panel Kanban y app móvil React Native (Expo SDK 51) vía Socket.IO.',
      ],
      techStack: [
        'TypeScript 5',
        'Turborepo',
        'NestJS 10',
        'Next.js 14',
        'React Native (Expo)',
        'PostgreSQL 16',
        'Prisma ORM',
        'Socket.IO',
        'Tailwind CSS',
        'Zod',
        'Vitest',
      ],
      repoUrl: SITE_LINKS.delilocalRepo,
    },
    {
      slug: 'travelink',
      name: 'Travelink',
      tagline: 'Aplicación Web Full Stack con React y Python (Flask)',
      category: 'Full Stack Web · React.js · Python (Flask) · PostgreSQL',
      featured: false,
      roleFilterTags: ['all', 'fullstack'],
      problem:
        'Consolidar el diseño de una aplicación web Full Stack completa conectando un cliente SPA interactivo con una API RESTful relacional desplegada en la nube.',
      solution:
        'Aplicación web Full Stack desarrollada con React.js en el frontend y Python (Flask + SQLAlchemy) sobre PostgreSQL en el backend como proyecto certificado en 4Geeks Academy.',
      architectureSummary:
        'Arquitectura desacoplada SPA en React.js consumiendo APIs RESTful construidas con Flask y SQLAlchemy sobre PostgreSQL.',
      architectureDiagramAsciiOrSteps: [
        '1. Frontend: React.js SPA con manejo de estado y consumo de servicios REST',
        '2. Backend: API RESTful en Python con Flask y ORM SQLAlchemy',
        '3. Persistencia y Despliegue: Base de datos relacional PostgreSQL y despliegue en la nube',
      ],
      keyEngineeringHighlights: [
        'Desarrollo Full Stack extremo a extremo con React.js y Python (Flask + SQLAlchemy).',
        'Diseño de APIs RESTful y persistencia relacional en PostgreSQL.',
        'Proyecto certificado de especialización intensiva en 4Geeks Academy.',
      ],
      techStack: ['React.js', 'Python', 'Flask', 'SQLAlchemy', 'PostgreSQL'],
      repoUrl: SITE_LINKS.github,
    },
  ],
  skillGroups: [
    {
      id: 'backend-dotnet',
      domain: 'Backend, Ecosistema .NET & Arquitectura de Software',
      description:
        'Núcleo principal de ingeniería: sistemas empresariales transaccionales, migración legacy y arquitectura limpia moderna.',
      skills: [
        {
          name: 'C#',
          contextNote: 'Producción bancaria (6+ años) y proyectos modernos .NET 10',
          relevantFor: ['all', 'dotnet-backend', 'fullstack', 'leadership-architecture'],
        },
        {
          name: '.NET (.NET Framework 3.5–4.8, .NET 8, .NET 10)',
          contextNote: 'Modernización legacy a .NET 8 en banca y cloud-native en .NET 10',
          relevantFor: ['all', 'dotnet-backend', 'fullstack', 'leadership-architecture'],
        },
        {
          name: 'ASP.NET Core',
          contextNote: 'Servicios web corporativos, APIs y aplicaciones Blazor',
          relevantFor: ['all', 'dotnet-backend', 'fullstack'],
        },
        {
          name: 'Clean Architecture',
          contextNote: 'Separación estricta de capas en TalentPulse AI y FinTrack',
          relevantFor: ['all', 'dotnet-backend', 'leadership-architecture'],
        },
        {
          name: 'Domain-Driven Design (DDD)',
          contextNote: 'Aggregate Roots, Value Objects y Domain Events en dominio financiero',
          relevantFor: ['all', 'dotnet-backend', 'leadership-architecture'],
        },
        {
          name: 'CQRS & MediatR',
          contextNote: 'Separación de comandos y consultas en proyectos .NET 10',
          relevantFor: ['all', 'dotnet-backend', 'leadership-architecture'],
        },
        {
          name: 'APIs REST & Servicios SOAP',
          contextNote: 'Integración de procesos centrales bancarios en producción',
          relevantFor: ['all', 'dotnet-backend', 'fullstack'],
        },
        {
          name: 'Node.js & NestJS',
          contextNote: 'Backend TypeScript modular y WebSockets en DeliLocal',
          relevantFor: ['all', 'fullstack'],
        },
        {
          name: 'Python (Flask)',
          contextNote: 'APIs RESTful con SQLAlchemy en Travelink',
          relevantFor: ['all', 'fullstack'],
        },
        {
          name: 'Microsoft.Extensions.AI',
          contextNote: 'Integración IA estructurada con JSON Schema en TalentPulse AI',
          relevantFor: ['all', 'dotnet-backend', 'leadership-architecture'],
        },
        {
          name: 'Hangfire',
          contextNote: 'Procesamiento asíncrono durable e idempotente en .NET',
          relevantFor: ['all', 'dotnet-backend'],
        },
      ],
    },
    {
      id: 'frontend-mobile',
      domain: 'Frontend Web & Experiencias Interactivas / Móvil',
      description:
        'Interfaces web corporativas y aplicaciones omnicanal modernas con tipado estricto y foco en usabilidad.',
      skills: [
        {
          name: 'Blazor (Server & Web)',
          contextNote: 'Migración de portales internos bancarios en .NET 8 y apps .NET 10',
          relevantFor: ['all', 'dotnet-backend', 'fullstack'],
        },
        {
          name: 'MudBlazor',
          contextNote: 'Componentes empresariales en TalentPulse AI y FinTrack',
          relevantFor: ['all', 'dotnet-backend', 'fullstack'],
        },
        {
          name: 'React',
          contextNote: 'Interfaces modernas SPA y ecosistema Next.js / Expo',
          relevantFor: ['all', 'fullstack'],
        },
        {
          name: 'Next.js (App Router)',
          contextNote: 'Tienda web/Kanban en DeliLocal y arquitectura SSG en R2M Portfolio',
          relevantFor: ['all', 'fullstack'],
        },
        {
          name: 'TypeScript',
          contextNote: 'Tipado estricto end-to-end en monorepos y aplicaciones web',
          relevantFor: ['all', 'fullstack', 'leadership-architecture'],
        },
        {
          name: 'JavaScript (ES6+)',
          contextNote: 'Fundamentos modernos del ecosistema web y Node.js',
          relevantFor: ['all', 'fullstack'],
        },
        {
          name: 'HTML5 & CSS3',
          contextNote: 'Semántica accesible, diseño responsivo y estándares web',
          relevantFor: ['all', 'fullstack'],
        },
        {
          name: 'Tailwind CSS',
          contextNote: 'Sistemas de diseño basados en tokens semánticos',
          relevantFor: ['all', 'fullstack'],
        },
        {
          name: 'Bootstrap',
          contextNote: 'Interfaces corporativas y mantenimiento de sistemas empresariales',
          relevantFor: ['all', 'fullstack'],
        },
        {
          name: 'React Native (Expo)',
          contextNote: 'Aplicación móvil omnicanal en tiempo real en DeliLocal',
          relevantFor: ['all', 'fullstack'],
        },
      ],
    },
    {
      id: 'databases-persistence',
      domain: 'Bases de Datos, Modelado & Persistencia de Alto Rendimiento',
      description:
        'Experiencia combinada en motores relacionales bancarios críticos, persistencia vectorial y caché distribuida.',
      skills: [
        {
          name: 'Oracle Database (PL/SQL)',
          contextNote: 'Paquetes, triggers y procedimientos almacenados en banca',
          relevantFor: ['all', 'dotnet-backend', 'leadership-architecture'],
        },
        {
          name: 'SQL Server (T-SQL)',
          contextNote: 'Procedimientos almacenados en producción bancaria y FinTrack',
          relevantFor: ['all', 'dotnet-backend', 'fullstack'],
        },
        {
          name: 'PostgreSQL 16 + pgvector',
          contextNote: 'Búsqueda semántica vectorial, concurrencia xmin y DeliLocal',
          relevantFor: ['all', 'dotnet-backend', 'fullstack'],
        },
        {
          name: 'Informix',
          contextNote: 'Mantenimiento de rutinas transaccionales en entorno bancario',
          relevantFor: ['all', 'dotnet-backend'],
        },
        {
          name: 'Entity Framework Core',
          contextNote: 'ORM principal en soluciones .NET 8 y .NET 10',
          relevantFor: ['all', 'dotnet-backend'],
        },
        {
          name: 'Prisma ORM',
          contextNote: 'Modelado tipado sobre PostgreSQL en DeliLocal',
          relevantFor: ['all', 'fullstack'],
        },
        {
          name: 'Redis (Caché & Pub/Sub)',
          contextNote: 'Mensajería en tiempo real junto a SignalR en TalentPulse AI',
          relevantFor: ['all', 'dotnet-backend', 'leadership-architecture'],
        },
      ],
    },
    {
      id: 'devops-quality-ai',
      domain: 'DevOps, Infraestructura, Calidad & Desarrollo Asistido por IA',
      description:
        'Gobierno de código, despliegue corporativo on-premise y cloud-native, testing automatizado y observabilidad.',
      skills: [
        {
          name: 'Git & Git Flow',
          contextNote: 'Estándar departamental diseñado e implementado en banca',
          relevantFor: ['all', 'dotnet-backend', 'fullstack', 'leadership-architecture'],
        },
        {
          name: 'IIS & Windows Server',
          contextNote: 'Configuración y administración de portales y servicios bancarios',
          relevantFor: ['all', 'dotnet-backend', 'leadership-architecture'],
        },
        {
          name: 'Docker & Docker Compose',
          contextNote: 'Contenedorización multi-stage y entornos reproducibles',
          relevantFor: ['all', 'dotnet-backend', 'fullstack', 'leadership-architecture'],
        },
        {
          name: '.NET Aspire',
          contextNote: 'Orquestación cloud-native y service discovery en TalentPulse AI',
          relevantFor: ['all', 'dotnet-backend', 'leadership-architecture'],
        },
        {
          name: 'GitHub Actions (CI/CD)',
          contextNote: 'Pipelines automatizados de compilación y pruebas en FinTrack',
          relevantFor: ['all', 'dotnet-backend', 'fullstack', 'leadership-architecture'],
        },
        {
          name: 'OpenTelemetry & Serilog',
          contextNote: 'Observabilidad estructurada y trazabilidad FinOps',
          relevantFor: ['all', 'dotnet-backend', 'leadership-architecture'],
        },
        {
          name: 'xUnit / Vitest / Testcontainers',
          contextNote: 'Pruebas unitarias (+150 en FinTrack) e integración con contenedores reales',
          relevantFor: ['all', 'dotnet-backend', 'fullstack', 'leadership-architecture'],
        },
        {
          name: 'Google Antigravity & AI-Augmented Engineering',
          contextNote: 'Flujos modernos de ingeniería asistida por IA con validación rigurosa',
          relevantFor: ['all', 'fullstack', 'leadership-architecture'],
        },
      ],
    },
  ],
  education: [
    {
      id: 'ucab-msc-is',
      degree: 'Maestría en Sistemas de Información',
      institution: 'Universidad Católica Andrés Bello (UCAB)',
      period: '2024 – Presente',
      location: 'Caracas, Venezuela',
      status: 'in_progress',
      highlights: [
        'Formación de posgrado orientada a arquitectura empresarial, gobierno de tecnología y dirección de sistemas.',
      ],
    },
    {
      id: 'ucab-bsc-ce',
      degree: 'Ingeniero en Informática',
      institution: 'Universidad Católica Andrés Bello (UCAB)',
      period: '2016 – 2023',
      location: 'Caracas, Venezuela',
      status: 'completed',
      highlights: [
        'Facultad de Ingeniería — Sólida base en algoritmos, ingeniería de software, bases de datos y arquitectura de sistemas.',
      ],
    },
    {
      id: '4geeks-fullstack',
      degree: 'Full Stack Software Developer',
      institution: '4Geeks Academy',
      period: '2023',
      location: 'Caracas, Venezuela',
      status: 'completed',
      highlights: [
        'Certificación intensiva en desarrollo web Full Stack con React.js, Python (Flask), SQLAlchemy y PostgreSQL.',
      ],
    },
  ],
  languages: [
    {
      id: 'spanish',
      language: 'Español',
      levelBadge: 'Nativo',
      detail: 'Comunicación ejecutiva y técnica nativa para equipos corporativos y clientes.',
    },
    {
      id: 'english',
      language: 'Inglés',
      levelBadge: 'Certificado C1 · Wall Street English',
      detail: 'Competencia conversacional profesional B2+ para equipos remotos internacionales.',
    },
  ],
  ui: {
    nav: {
      profile: 'Perfil',
      experience: 'Experiencia',
      bankingCase: 'Caso Bancario',
      projects: 'Proyectos',
      stack: 'Stack',
      education: 'Educación',
      contact: 'Contacto',
      quickBriefButton: 'Resumen 60s',
      downloadCv: 'CV PDF',
    },
    roleFilters: {
      all: 'Todo el Stack',
      'dotnet-backend': 'Senior .NET / Backend',
      fullstack: 'Full Stack',
      'leadership-architecture': 'Tech Lead / Coordinación',
    },
  },
};
