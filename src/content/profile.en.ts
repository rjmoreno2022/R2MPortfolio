import { SITE_ASSETS, SITE_LINKS } from './constants';
import type { ProfileContent } from './schema';

/**
 * Fuente única de verdad en Inglés (Nivel Ejecutivo C1).
 * Mantiene paridad estructural 1:1 con profile.es.ts y fidelidad total a docs/04.
 */
export const profileEn: ProfileContent = {
  locale: 'en',
  basics: {
    fullName: 'Rafael Alejandro Jiménez Moreno',
    shortBrandName: 'R2M',
    headline:
      'Computer Engineer · Systems Coordinator & Senior .NET Full Stack Developer',
    subheadline:
      'Computer Engineer & Senior .NET Full Stack Developer specializing in mission-critical system modernization and enterprise software architecture.',
    executiveSummary:
      'Backed by 6+ years of experience in the banking sector—currently serving as Systems Coordinator at Venezolano de Crédito—I bridge mission-critical legacy platforms and modern software engineering. I spearheaded the migration of core desktop applications (.NET Framework 3.5) to Blazor on .NET 8, established Git & Git Flow engineering standards across the department, and build resilient systems using Clean Architecture, DDD, .NET 10, and TypeScript.',
    currentRoleBadge: 'Systems Coordinator @ Venezolano de Crédito',
    availabilityBadge:
      'Banking Systems Coordinator · Open to Senior Engineering & Remote Opportunities',
    location: 'Caracas, Venezuela',
    workModes: ['International Remote', 'Hybrid', 'Advisory'],
    email: SITE_LINKS.email,
    githubUrl: SITE_LINKS.github,
    linkedinUrl: SITE_LINKS.linkedin,
    logoPath: SITE_ASSETS.logoPath,
    heroImagePath: SITE_ASSETS.heroImagePath,
    formalImagePath: SITE_ASSETS.formalImagePath,
    cvPdfPath: SITE_ASSETS.cvPdfPath,
  },
  recruiterQuickBrief: {
    title: '60-Second Executive Brief',
    elevatorPitch:
      'Computer Engineer (UCAB) and M.Sc. in Information Systems candidate (UCAB) with C1 Certified English and 6+ years building, integrating, and leading transactional banking software in C# / .NET, REST/SOAP APIs, Oracle (PL/SQL), SQL Server, and Informix—paired with hands-on modern architecture across .NET 10, Clean Architecture, PostgreSQL/pgvector, Docker, Next.js, and Expo.',
    idealRoles: [
      'Senior .NET Backend / Full Stack Developer',
      'Software Engineer (.NET / TypeScript)',
      'Tech Lead / Systems Coordinator',
    ],
    keyDifferentiators: [
      '6+ years in continuous banking production with an internal promotion to Systems Coordinator at Venezolano de Crédito.',
      'Proven leadership migrating mission-critical Treasury and Credit systems (.NET Framework 3.5 to Blazor .NET 8).',
      'Verifiable modern architecture portfolio spanning .NET 10, Clean Architecture, DDD, PostgreSQL/pgvector, Next.js, and NestJS.',
      'C1 Certified English (Wall Street English) with B2+ professional conversational fluency and graduate studies at UCAB.',
    ],
  },
  metrics: [
    {
      id: 'banking-experience',
      value: '6+ Years',
      label: 'Production Banking Systems',
      detail:
        'Continuous tenure at Venezolano de Crédito with internal promotion to Systems Coordinator.',
    },
    {
      id: 'dotnet-modernization',
      value: '.NET 3.5 ➔ 8/10',
      label: 'Legacy to Cloud-Native Modernization',
      detail:
        'Led migration of core Treasury and Credit desktop apps to Blazor on .NET 8.',
    },
    {
      id: 'english-c1',
      value: 'C1 English',
      label: 'Wall Street English Certified',
      detail:
        'Professional conversational fluency (B2+) plus native Spanish for global engineering teams.',
    },
    {
      id: 'architecture-leadership',
      value: 'Clean Arch & DDD',
      label: 'Technical Leadership & Standards',
      detail:
        'Department-wide Git Flow adoption, code reviews, and modern enterprise software architecture.',
    },
  ],
  experience: [
    {
      id: 'venezolano-de-credito',
      company: 'Venezolano de Crédito',
      industry: 'Banking & Financial Services',
      location: 'Caracas, Venezuela',
      totalTenure: 'October 2020 – Present (6+ years)',
      roles: [
        {
          id: 'systems-coordinator',
          title: 'Systems Coordinator',
          period: '06/2026 – Present',
          isCurrent: true,
          promotionNote:
            'Internal promotion following nearly 6 years as Systems Specialist',
          summary:
            'Promoted to operationally lead a banking software engineering cell, combining architectural rigor with hands-on technical management.',
          achievements: [
            {
              category: 'Team Operational Leadership',
              description:
                'Operational leadership of a 2-developer engineering team, driving sprint planning, task allocation, and technical execution aligned with IT management goals.',
              tags: ['Technical Leadership', 'Sprint Planning', 'Delivery Management'],
            },
            {
              category: 'Code Quality & Mentorship',
              description:
                'Continuous code reviews, architectural guidance, and hands-on technical mentorship to uphold maintainability and release reliability in banking environments.',
              tags: ['Code Reviews', 'Mentorship', 'Quality Standards'],
            },
          ],
        },
        {
          id: 'systems-specialist',
          title: 'Systems Specialist (.NET Full Stack Engineer)',
          period: '10/2020 – 06/2026',
          isCurrent: false,
          summary:
            'Continuous core banking engineering foundation covering legacy modernization, enterprise backend services, transactional databases, release governance, and IIS infrastructure.',
          achievements: [
            {
              category: 'Legacy Modernization',
              description:
                'Led the end-to-end migration of core banking desktop applications (Treasury and Credit systems) from .NET Framework 3.5 to modern web platforms built with Blazor on .NET 8, empowering ~20 daily internal operators in core workflows.',
              tags: ['.NET Framework 3.5', 'Blazor', '.NET 8', 'Treasury & Credit'],
            },
            {
              category: 'Backend & Enterprise Integration',
              description:
                'Engineered and maintained enterprise backend services in C# (.NET Framework & .NET 8), orchestrating core banking workflows through RESTful APIs and SOAP web services.',
              tags: ['C#', '.NET 8', 'REST APIs', 'SOAP'],
            },
            {
              category: 'Engineering Standards & Git Flow',
              description:
                'Designed and instituted Git and Git Flow branching and release workflows across the department, establishing release traceability and significantly reducing integration conflicts.',
              tags: ['Git', 'Git Flow', 'Release Engineering'],
            },
            {
              category: 'Relational Database Engineering',
              description:
                'Designed relational schemas and authored complex packages and stored procedures in Oracle (PL/SQL) and SQL Server, alongside core banking routines in Informix.',
              tags: ['Oracle PL/SQL', 'SQL Server T-SQL', 'Informix'],
            },
            {
              category: 'IIS & Windows Server Administration',
              description:
                'Configured and administered IIS web servers on Windows Server environments for reliable deployment of transactional portals and enterprise web services.',
              tags: ['IIS', 'Windows Server', 'On-Premise Deployment'],
            },
            {
              category: 'Incident Response & Production Support',
              description:
                'Led root-cause diagnostics for production incidents, delivering continuous improvements and critical emergency hotfixes under strict banking SLAs.',
              tags: ['Production Support', 'Hotfixes', 'Root-Cause Diagnostics'],
            },
          ],
        },
      ],
    },
  ],
  bankingCaseStudy: {
    title: 'Banking Modernization: .NET Framework 3.5 ➔ Blazor .NET 8',
    confidentialityNotice:
      'Architectural case study presented at a conceptual level in strict compliance with banking confidentiality and information security agreements.',
    context:
      'Internal Treasury and Credit modules ran on .NET Framework 3.5 desktop clients. Every functional update required complex workstation redistribution, business rules were tightly coupled to legacy UI layers, and the lack of a unified branching workflow created friction during parallel changes.',
    beforeState: {
      title: 'Legacy State (Before)',
      stack: [
        '.NET Framework 3.5 Desktop',
        'Tightly Coupled Legacy UI / Logic',
        'Per-Workstation Redistribution',
        'Unstandardized Branching',
      ],
      painPoints: [
        'Every functional update required manual redistribution across Treasury and Credit workstations.',
        'Tight coupling between legacy desktop UI components and operational business logic.',
        'Absence of a standardized branching model, increasing integration friction and release risk.',
      ],
    },
    afterState: {
      title: 'Modernized Architecture (After)',
      stack: [
        'Blazor on .NET 8',
        'IIS / Windows Server',
        'REST APIs & SOAP Services',
        'Oracle PL/SQL · SQL Server · Informix',
        'Git + Git Flow',
      ],
      outcomes: [
        'Centralized web platform used daily by ~20 internal banking specialists across Treasury and Credit.',
        'Instant centralized releases on IIS, eliminating client-side desktop installations.',
        'Faster hotfix and enhancement turnaround backed by Git Flow traceability and structured code reviews.',
      ],
    },
    engineeringPillars: [
      {
        title: 'Enterprise Web Transition with Blazor (.NET 8)',
        description:
          'Re-engineered the presentation layer into a centralized C# web architecture, removing workstation installs and enabling immediate IIS deployments.',
      },
      {
        title: 'Service-Oriented Decoupling (REST / SOAP)',
        description:
          'Encapsulated transactional rules and secure integration with Oracle, SQL Server, and Informix database engines.',
      },
      {
        title: 'Code Governance with Git + Git Flow',
        description:
          'Introduced main, develop, feature/*, release/*, and hotfix/* branches, institutionalizing release traceability and structured code reviews.',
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
        'Tech professionals track applications across scattered tools and tailor resumes blindly without auditability or structured feedback against target roles.',
      solution:
        'Enterprise platform built with .NET 10 (C# 13) and orchestrated with .NET Aspire, uniting auditable application tracking, pgvector semantic resume search, and structured AI analysis with FinOps observability.',
      architectureSummary:
        'Clean Architecture + DDD + CQRS (MediatR) backed by hybrid relational/vector persistence in PostgreSQL 16 + pgvector, durable Hangfire background jobs, Redis Pub/Sub ➔ SignalR realtime updates, and real integration tests via Testcontainers.',
      architectureDiagramAsciiOrSteps: [
        '1. Cloud-Native Orchestration: .NET Aspire (AppHost + ServiceDefaults) + OpenTelemetry FinOps',
        '2. Web UI: Blazor Server + MudBlazor with realtime SignalR notifications',
        '3. Application & Domain: Clean Architecture + DDD + CQRS (MediatR) + auditable state machine + immutable append-only history',
        '4. AI & Durable Jobs: Hangfire (idempotent jobs) + Microsoft.Extensions.AI (JSON Schema outputs, Prompt Injection defense, zero-cost CI/CD Mock mode) + PdfPig',
        '5. Data & Concurrency: PostgreSQL 16 + pgvector (cosine similarity, xmin optimistic concurrency) + Redis Pub/Sub',
      ],
      keyEngineeringHighlights: [
        'Auditable state machine with immutable append-only history and PostgreSQL xmin optimistic concurrency control.',
        'Hybrid relational + vector persistence in PostgreSQL 16 + pgvector with EF Core 10 and local PDF extraction via PdfPig.',
        'Microsoft.Extensions.AI abstraction (IChatClient / IEmbeddingGenerator) with strict JSON Schema outputs, Prompt Injection defense, and deterministic Mock mode for zero-cost CI/CD.',
        'Durable Hangfire jobs, realtime Redis Pub/Sub ➔ SignalR notifications, OpenTelemetry observability, and Testcontainers integration tests.',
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
      tagline: 'Multi-Currency Personal Finance Platform Built with DDD',
      category: '.NET 10 · Domain-Driven Design · Financial Engineering · CI/CD',
      featured: true,
      roleFilterTags: ['all', 'dotnet-backend', 'leadership-architecture'],
      problem:
        'In multi-currency economies (USD / VES / USDT), conventional finance apps fail to preserve historical exchange rates, distorting past net-worth reports whenever rates fluctuate.',
      solution:
        'Enterprise financial application built with .NET 10 + Blazor Server + MudBlazor under Clean Architecture and DDD, preserving historical BCV exchange-rate immutability alongside PDF/Excel reporting and 150+ automated tests.',
      architectureSummary:
        'Clean Architecture + strict DDD (Entities, immutable Value Objects like Money, Aggregate Roots, Domain Events, and Result<T>), CQRS with MediatR, EF Core 10 on SQL Server 2022, multi-stage Docker, and GitHub Actions CI/CD.',
      architectureDiagramAsciiOrSteps: [
        '1. Executive UI: Blazor Server + MudBlazor for multi-currency tracking, budgets, savings goals, debts, and subscriptions',
        '2. Application Layer: CQRS with MediatR + Result<T> pattern for explicit domain error handling',
        '3. Domain Core (DDD): Aggregate Roots, immutable Money Value Objects, Domain Events, and historical BCV rate immutability (USD/VES/USDT)',
        '4. Persistence & Reporting: EF Core 10 + SQL Server 2022 + professional PDF (QuestPDF) and Excel (ClosedXML) exports',
        '5. Quality & Delivery: 150+ automated tests (xUnit, FluentAssertions, Moq) + multi-stage Docker + GitHub Actions CI/CD',
      ],
      keyEngineeringHighlights: [
        'Rigorous DDD modeling with immutable Money Value Objects, Aggregate Roots, Domain Events, and Result<T>.',
        'Multi-currency transactional support (USD / VES / USDT) with official BCV rate sync and historical balance immutability.',
        'Financial reporting engine exporting to PDF (QuestPDF) and Excel (ClosedXML).',
        'Verified with 150+ automated tests (xUnit, FluentAssertions, Moq), multi-stage Docker, and GitHub Actions CI/CD.',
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
      tagline: 'Omnichannel (Web + Mobile + API) Real-Time Ordering Platform',
      category: 'Full Stack TypeScript · Monorepo · Real-Time WebSockets · Mobile',
      featured: true,
      roleFilterTags: ['all', 'fullstack', 'leadership-architecture'],
      problem:
        'Local food businesses lose order traceability when managing requests over informal messaging while juggling daily USD/VES conversion and manual local payment verification (Pago Móvil, Zelle, cash).',
      solution:
        'Full Stack TypeScript monorepo powered by Turborepo uniting a Next.js 14 storefront and Kanban admin dashboard, React Native (Expo) mobile app, and NestJS 10 API synchronized in real time via Socket.IO.',
      architectureSummary:
        'Turborepo monorepo with shared @delilocal/shared package (Zod schemas, order state machine, and exact Decimal monetary utilities), NestJS 10 + Prisma 5 + PostgreSQL 16 backend enforcing server-side pricing and immutable order snapshots.',
      architectureDiagramAsciiOrSteps: [
        '1. Shared Package (@delilocal/shared): TypeScript contracts, Zod schemas, order state machine, and exact Decimal USD/VES utilities',
        '2. Backend API: NestJS 10 + Prisma 5 + PostgreSQL 16 + JWT/Refresh Tokens + server-side price validation',
        '3. Real-Time Layer: Socket.IO WebSockets syncing kitchen, Kanban board, and customers + push notifications',
        '4. Omnichannel Web: Storefront and Kanban admin dashboard built with Next.js 14 (App Router + Tailwind CSS + shadcn/ui)',
        '5. Mobile Client: React Native (Expo SDK 51) sharing strict contracts and Vitest test coverage',
      ],
      keyEngineeringHighlights: [
        'Turborepo monorepo sharing contracts, Zod schemas, state machine, and exact Decimal USD/VES utilities via @delilocal/shared.',
        'Server-enforced financial integrity: backend-calculated pricing and immutable historical order snapshots.',
        'JWT + Refresh Token authentication on NestJS 10, Prisma 5, and PostgreSQL 16.',
        'Real-time synchronization across Next.js 14 storefront, Kanban admin panel, and React Native (Expo SDK 51) app via Socket.IO.',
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
      tagline: 'Full Stack Web Application with React & Python (Flask)',
      category: 'Full Stack Web · React.js · Python (Flask) · PostgreSQL',
      featured: false,
      roleFilterTags: ['all', 'fullstack'],
      problem:
        'Deliver a complete Full Stack web platform connecting an interactive SPA frontend with a cloud-deployed relational RESTful API.',
      solution:
        'Full Stack web application built with React.js on the frontend and Python (Flask + SQLAlchemy) backed by PostgreSQL as a certified capstone at 4Geeks Academy.',
      architectureSummary:
        'Decoupled React.js SPA consuming RESTful APIs built with Flask and SQLAlchemy on top of PostgreSQL.',
      architectureDiagramAsciiOrSteps: [
        '1. Frontend: React.js SPA managing client state and REST API consumption',
        '2. Backend: Python RESTful API with Flask and SQLAlchemy ORM',
        '3. Persistence & Cloud: PostgreSQL relational database with cloud deployment',
      ],
      keyEngineeringHighlights: [
        'End-to-end Full Stack delivery with React.js and Python (Flask + SQLAlchemy).',
        'RESTful API design and relational modeling in PostgreSQL.',
        'Certified intensive specialization project completed at 4Geeks Academy.',
      ],
      techStack: ['React.js', 'Python', 'Flask', 'SQLAlchemy', 'PostgreSQL'],
      repoUrl: SITE_LINKS.github,
    },
  ],
  skillGroups: [
    {
      id: 'backend-dotnet',
      domain: 'Backend, .NET Ecosystem & Software Architecture',
      description:
        'Core engineering focus: transactional enterprise systems, legacy modernization, and modern clean architecture.',
      skills: [
        {
          name: 'C#',
          contextNote: '6+ years in production banking and modern .NET 10 projects',
          relevantFor: ['all', 'dotnet-backend', 'fullstack', 'leadership-architecture'],
        },
        {
          name: '.NET (.NET Framework 3.5–4.8, .NET 8, .NET 10)',
          contextNote: 'Legacy banking modernization to .NET 8 and cloud-native .NET 10',
          relevantFor: ['all', 'dotnet-backend', 'fullstack', 'leadership-architecture'],
        },
        {
          name: 'ASP.NET Core',
          contextNote: 'Enterprise web services, APIs, and Blazor applications',
          relevantFor: ['all', 'dotnet-backend', 'fullstack'],
        },
        {
          name: 'Clean Architecture',
          contextNote: 'Strict layered boundaries in TalentPulse AI and FinTrack',
          relevantFor: ['all', 'dotnet-backend', 'leadership-architecture'],
        },
        {
          name: 'Domain-Driven Design (DDD)',
          contextNote: 'Aggregate Roots, Value Objects, and Domain Events in financial domains',
          relevantFor: ['all', 'dotnet-backend', 'leadership-architecture'],
        },
        {
          name: 'CQRS & MediatR',
          contextNote: 'Command/query separation across .NET 10 solutions',
          relevantFor: ['all', 'dotnet-backend', 'leadership-architecture'],
        },
        {
          name: 'APIs REST & Servicios SOAP',
          contextNote: 'Core banking workflow integration in production environments',
          relevantFor: ['all', 'dotnet-backend', 'fullstack'],
        },
        {
          name: 'Node.js & NestJS',
          contextNote: 'Modular TypeScript API and WebSockets in DeliLocal',
          relevantFor: ['all', 'fullstack'],
        },
        {
          name: 'Python (Flask)',
          contextNote: 'RESTful APIs with SQLAlchemy in Travelink',
          relevantFor: ['all', 'fullstack'],
        },
        {
          name: 'Microsoft.Extensions.AI',
          contextNote: 'Structured JSON Schema AI workflows in TalentPulse AI',
          relevantFor: ['all', 'dotnet-backend', 'leadership-architecture'],
        },
        {
          name: 'Hangfire',
          contextNote: 'Durable, idempotent asynchronous background jobs in .NET',
          relevantFor: ['all', 'dotnet-backend'],
        },
      ],
    },
    {
      id: 'frontend-mobile',
      domain: 'Web Frontend & Interactive / Mobile Experiences',
      description:
        'Enterprise web portals and modern omnichannel apps with strict typing and conversion-focused usability.',
      skills: [
        {
          name: 'Blazor (Server & Web)',
          contextNote: 'Internal banking portal migrations on .NET 8 and .NET 10 apps',
          relevantFor: ['all', 'dotnet-backend', 'fullstack'],
        },
        {
          name: 'MudBlazor',
          contextNote: 'Enterprise UI components in TalentPulse AI and FinTrack',
          relevantFor: ['all', 'dotnet-backend', 'fullstack'],
        },
        {
          name: 'React',
          contextNote: 'Modern SPA interfaces and Next.js / Expo ecosystem',
          relevantFor: ['all', 'fullstack'],
        },
        {
          name: 'Next.js (App Router)',
          contextNote: 'Storefront/Kanban in DeliLocal and SSG architecture in R2M Portfolio',
          relevantFor: ['all', 'fullstack'],
        },
        {
          name: 'TypeScript',
          contextNote: 'End-to-end strict typing across monorepos and web apps',
          relevantFor: ['all', 'fullstack', 'leadership-architecture'],
        },
        {
          name: 'JavaScript (ES6+)',
          contextNote: 'Modern browser and Node.js runtime fundamentals',
          relevantFor: ['all', 'fullstack'],
        },
        {
          name: 'HTML5 & CSS3',
          contextNote: 'Accessible semantics, responsive layout, and web standards',
          relevantFor: ['all', 'fullstack'],
        },
        {
          name: 'Tailwind CSS',
          contextNote: 'Token-driven design systems with dark/light theming',
          relevantFor: ['all', 'fullstack'],
        },
        {
          name: 'Bootstrap',
          contextNote: 'Corporate interfaces and enterprise system maintenance',
          relevantFor: ['all', 'fullstack'],
        },
        {
          name: 'React Native (Expo)',
          contextNote: 'Real-time omnichannel mobile app in DeliLocal',
          relevantFor: ['all', 'fullstack'],
        },
      ],
    },
    {
      id: 'databases-persistence',
      domain: 'Databases, Modeling & High-Performance Persistence',
      description:
        'Combined experience across mission-critical banking RDBMS, vector search, and distributed caching.',
      skills: [
        {
          name: 'Oracle Database (PL/SQL)',
          contextNote: 'Complex packages, triggers, and stored procedures in banking',
          relevantFor: ['all', 'dotnet-backend', 'leadership-architecture'],
        },
        {
          name: 'SQL Server (T-SQL)',
          contextNote: 'Stored procedures in banking production and FinTrack',
          relevantFor: ['all', 'dotnet-backend', 'fullstack'],
        },
        {
          name: 'PostgreSQL 16 + pgvector',
          contextNote: 'Vector semantic search, xmin concurrency, and DeliLocal',
          relevantFor: ['all', 'dotnet-backend', 'fullstack'],
        },
        {
          name: 'Informix',
          contextNote: 'Maintenance of core transactional banking routines',
          relevantFor: ['all', 'dotnet-backend'],
        },
        {
          name: 'Entity Framework Core',
          contextNote: 'Primary ORM across .NET 8 and .NET 10 solutions',
          relevantFor: ['all', 'dotnet-backend'],
        },
        {
          name: 'Prisma ORM',
          contextNote: 'Type-safe PostgreSQL modeling in DeliLocal',
          relevantFor: ['all', 'fullstack'],
        },
        {
          name: 'Redis (Caché & Pub/Sub)',
          contextNote: 'Real-time pub/sub messaging with SignalR in TalentPulse AI',
          relevantFor: ['all', 'dotnet-backend', 'leadership-architecture'],
        },
      ],
    },
    {
      id: 'devops-quality-ai',
      domain: 'DevOps, Infrastructure, Quality & AI-Augmented Engineering',
      description:
        'Code governance, on-premise and cloud-native deployments, automated testing, and observability.',
      skills: [
        {
          name: 'Git & Git Flow',
          contextNote: 'Department-wide branching standard instituted in banking',
          relevantFor: ['all', 'dotnet-backend', 'fullstack', 'leadership-architecture'],
        },
        {
          name: 'IIS & Windows Server',
          contextNote: 'Configuration and administration of banking portals and services',
          relevantFor: ['all', 'dotnet-backend', 'leadership-architecture'],
        },
        {
          name: 'Docker & Docker Compose',
          contextNote: 'Multi-stage containerization and reproducible environments',
          relevantFor: ['all', 'dotnet-backend', 'fullstack', 'leadership-architecture'],
        },
        {
          name: '.NET Aspire',
          contextNote: 'Cloud-native orchestration and service discovery in TalentPulse AI',
          relevantFor: ['all', 'dotnet-backend', 'leadership-architecture'],
        },
        {
          name: 'GitHub Actions (CI/CD)',
          contextNote: 'Automated build and test pipelines in FinTrack',
          relevantFor: ['all', 'dotnet-backend', 'fullstack', 'leadership-architecture'],
        },
        {
          name: 'OpenTelemetry & Serilog',
          contextNote: 'Structured observability and FinOps telemetry',
          relevantFor: ['all', 'dotnet-backend', 'leadership-architecture'],
        },
        {
          name: 'xUnit / Vitest / Testcontainers',
          contextNote: 'Unit suites (150+ in FinTrack) and real container integration tests',
          relevantFor: ['all', 'dotnet-backend', 'fullstack', 'leadership-architecture'],
        },
        {
          name: 'Google Antigravity & AI-Augmented Engineering',
          contextNote: 'Modern AI-assisted engineering workflows with strict verification',
          relevantFor: ['all', 'fullstack', 'leadership-architecture'],
        },
      ],
    },
  ],
  education: [
    {
      id: 'ucab-msc-is',
      degree: 'M.Sc. in Information Systems',
      institution: 'Universidad Católica Andrés Bello (UCAB)',
      period: '2024 – Present',
      location: 'Caracas, Venezuela',
      status: 'in_progress',
      highlights: [
        'Graduate studies focused on enterprise architecture, IT governance, and systems leadership.',
      ],
    },
    {
      id: 'ucab-bsc-ce',
      degree: 'B.Sc. in Computer Engineering',
      institution: 'Universidad Católica Andrés Bello (UCAB)',
      period: '2016 – 2023',
      location: 'Caracas, Venezuela',
      status: 'completed',
      highlights: [
        'School of Engineering — Strong foundation in algorithms, software engineering, databases, and systems architecture.',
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
        'Intensive Full Stack web specialization covering React.js, Python (Flask), SQLAlchemy, and PostgreSQL.',
      ],
    },
  ],
  languages: [
    {
      id: 'spanish',
      language: 'Spanish',
      levelBadge: 'Native Speaker',
      detail: 'Native executive and technical communication for corporate teams and stakeholders.',
    },
    {
      id: 'english',
      language: 'English',
      levelBadge: 'C1 Certified · Wall Street English',
      detail: 'Professional conversational proficiency (B2+) for international remote engineering teams.',
    },
  ],
  ui: {
    nav: {
      profile: 'Profile',
      experience: 'Experience',
      bankingCase: 'Banking Case',
      projects: 'Projects',
      stack: 'Stack',
      education: 'Education',
      contact: 'Contact',
      quickBriefButton: '60s Brief',
      downloadCv: 'CV PDF',
    },
    roleFilters: {
      all: 'Full Stack Overview',
      'dotnet-backend': 'Senior .NET / Backend',
      fullstack: 'Full Stack',
      'leadership-architecture': 'Tech Lead / Coordinator',
    },
  },
};
