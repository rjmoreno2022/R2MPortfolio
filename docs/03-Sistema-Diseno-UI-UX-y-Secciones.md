# 03 — Sistema de Diseño UI/UX, Identidad Visual `R2M` y Especificación de Secciones

> **Proyecto:** R2M Portfolio  
> **Dirección de Arte:** *Executive Engineering Aesthetics* — Sobrio, moderno, luminoso en sus acentos (Índigo/Violeta `R2M`), ultra-legible e intuitivo para cualquier perfil (técnico o de RRHH).

---

## 1. Catálogo Oficial de Activos Reales (`public/`)

El repositorio ya incluye activos verificados listos para producción. **El modelo de IA debe utilizarlos siguiendo estrictamente estas reglas técnicas para no deformarlos ni perder contraste:**

| Ruta del Archivo | Dimensiones Reales | Relación de Aspecto | Uso en la Interfaz y Reglas de Renderizado (`next/image`) |
| :--- | :---: | :---: | :--- |
| `/brand/r2m-logo.png` | `1024 × 367 px` | `~2.79 : 1` | **Logotipo de Marca Personal (`R2M`).** PNG con fondo transparente y cintas en azul índigo profundo (`#281880` / `#3820A0`) y violeta (`#7020B8` / `#8020C0`).<br>⚠️ **REGLA CRÍTICA DE CONTRASTE EN MODO OSCURO:** El dígito central `2` usa índigo oscuro (`#281880`). Sobre un fondo negro puro perdería contraste. En **Modo Oscuro**, el componente `<BrandLogo />` DEBE envolver el logo en una sutil cápsula translúcida clara/luminosa (`bg-white/95 px-2.5 py-1 rounded-lg shadow-sm`) **O** aplicar un resplandor/borde calibrado verificando que las tres letras (`R`, `2`, `M`) sean 100% legibles. En **Modo Claro**, se renderiza directamente sobre fondo blanco/marfil donde luce impecable. |
| `/images/rafael-hero-ucab.jpg` | `957 × 970 px` | `~1 : 1` (Cuadrada) | **Retrato Principal (Sección Hero).** Rafael sonriendo con blazer gris y camisa azul frente a los icónicos ventanales hexagonales de concreto de la UCAB. Transmite cercanía, liderazgo y calidez.<br>Usar con `priority={true}`, marco cuadrado redondeado (`rounded-3xl`) o orgánico con sutil borde en gradiente `R2M`, `object-cover object-center`. |
| `/images/rafael-formal-ucab.jpg` | `1024 × 768 px` | `4 : 3` (Horizontal) | **Retrato Institucional (Sección Educación / Credenciales UCAB / Sobre Mí).** Rafael de pie en traje formal frente al emblema de la **Facultad de Ingeniería de la UCAB**.<br>⚠️ **REGLA CRÍTICA DE ENCUADRE:** Rafael aparece en el tercio centro-izquierdo y el logo de la UCAB en la franja superior derecha. **PROHIBIDO recortar en formato cuadrado centrado (`1:1`)**, pues cortaría el emblema de la universidad o la figura. Mantener proporción `aspect-[4/3]` con `object-cover object-top`. |
| `/cv/Rafael-Jimenez-CV-ES.pdf` | PDF (`~88 KB`, 1 pág.) | Carta / A4 | **CV Oficial Descargable.** Vincular con atributo `download="Rafael-Alejandro-Jimenez-Moreno-CV.pdf"` y opción de abrir en pestaña nueva (`target="_blank" rel="noopener noreferrer"`). *(Nota: si el PDF original tiene una 2da página en blanco menor, documentar o permitir reemplazo transparente sin cambiar la ruta).* |

---

## 2. Paleta de Color Extraída de la Marca `R2M`

Los colores del sistema derivan matemáticamente del muestreo cromático del archivo `/brand/r2m-logo.png` (`#281880`, `#302090`, `#3820A0`, `#7020B8`, `#8020C0`):

### 2.1 Tokens Cromáticos (`globals.css`)

| Token Semántico | Modo Oscuro (*Dark Executive* — Default) | Modo Claro (*Light Editorial*) | Uso Exacto |
| :--- | :---: | :---: | :--- |
| `--bg-canvas` | `#090910` (Obsidiana Índigo) | `#FAFAFD` (Blanco Frío Sutil) | Fondo principal de la página (nunca negro `#000000` plano ni blanco chillón). |
| `--bg-surface` | `#121222` | `#FFFFFF` | Tarjetas de experiencia, proyectos y contenedores elevados. |
| `--bg-surface-elevated` | `#1A1A30` | `#F3F2FA` | Estados `:hover`, filtros activos, modales y bloques de arquitectura. |
| `--border-subtle` | `rgba(128, 90, 213, 0.18)` | `rgba(56, 32, 160, 0.12)` | Bordes finos de `1px` de alta precisión técnica. |
| `--text-primary` | `#F4F4FA` | `#111122` | Titulares y lectura principal (contraste WCAG AAA `> 13:1`). |
| `--text-secondary` | `#A6A6C2` | `#4A4A68` | Párrafos descriptivos, subtítulos y contexto. |
| `--text-muted` | `#737394` | `#6E6E8F` | Metadatos, fechas y etiquetas secundarias (contraste mínimo WCAG AA `>= 4.5:1`). |
| `--brand-indigo` | `#5B42F3` *(ajustado para brillo en dark)* | `#3820A0` *(exacto del logo R2M)* | Color primario de acción, enlaces activos e indicadores de marca. |
| `--brand-violet` | `#9D4EDD` | `#7020B8` *(exacto del logo R2M)* | Acento secundario y punto final del gradiente institucional. |
| `--brand-gradient` | `linear-gradient(135deg, #4F35E8 0%, #8B35D9 100%)` | `linear-gradient(135deg, #3820A0 0%, #7020B8 100%)` | Botón CTA principal ("Descargar CV"), bordes destacados y acentos sutiles. |
| `--status-available` | `#10B981` (Esmeralda) | `#059669` | Punto indicador de disponibilidad profesional / estado activo. |

> **Regla Anti-Saturación:** El gradiente `R2M` es una joya de acento; debe ocupar **menos del 10% del área visible** (CTAs principales, *badges* selectos, línea de progreso de la trayectoria y brillo radial tenue de fondo con `opacity < 0.12`). El 90% restante debe respirar limpieza tipográfica y espacio negativo.

---

## 3. Tipografía y Jerarquía Visual

Combinación de tres familias de `next/font/google` con `display: 'swap'` y subconjunto `latin`:

1. **Titulares y Marca (`--font-heading`):** **`Plus Jakarta Sans`** (pesos `600`, `700`, `800`) — Geométrica, ejecutiva, transmite autoridad moderna y excelente legibilidad tanto en español (tildes/ñ impecables) como en inglés.
2. **Cuerpo de Lectura y UI (`--font-sans`):** **`Inter`** (pesos `400`, `500`, `600`) — Estándar de oro para interfaces de alta densidad informativa sin fatiga visual.
3. **Datos Técnicos, Versiones y Arquitectura (`--font-mono`):** **`JetBrains Mono`** (pesos `400`, `500`) — Exclusivamente para etiquetas de stack (`.NET 10`, `C# 13`, `PL/SQL`), periodos (`2020 — PRESENTE`), atajos (`Ctrl + K`) y diagramas de arquitectura.

---

## 4. Principios UX No Negociables ("Amigable, Intuitiva y de Alto Nivel")

1. **Cero fricción cognitiva:** Un reclutador no técnico (RRHH) debe entender cada sección sin sentirse abrumado por jerga críptica; a la vez, un *Tech Lead* puede hacer clic en *"Ver Arquitectura Técnica"* en un proyecto para desplegar los detalles profundos (DDD, CQRS, `pgvector`, máquinas de estados).
2. **Navegación Persistente Inteligente (`Sticky Glass Navbar`):**
   - Izquierda: `<BrandLogo />` (`R2M`) + Nombre corto (`Rafael Jiménez`).
   - Centro (Desktop): Anclas suaves (`Perfil`, `Experiencia`, `Caso Bancario`, `Proyectos`, `Stack`, `Educación`, `Contacto`) con resaltado automático de la sección activa (*IntersectionObserver*).
   - Derecha: Botón **`Resumen 60s` (`⌘K`)**, selector **`ES | EN`**, toggle **`Sol/Luna`** y botón primario **`CV PDF ↓`**.
   - Móvil: Barra limpia con Logo, selector `ES/EN`, botón `CV` directo y menú desplegable táctil (*Sheet* accesible con áreas táctiles `>= 44x44px`).
3. **Micro-interacciones con Propósito:**
   - Copiar correo muestra un *check* verde `"¡Correo copiado!"` durante 2.5 segundos.
   - Transiciones suaves de entrada (`fade-up` de `16px`, duración `0.35s`, sin retrasos largos). Si el sistema operativo del visitante tiene `prefers-reduced-motion: reduce`, las animaciones se desactivan automáticamente.

---

## 5. Especificación Detallada de Secciones (Orden de Lectura Vertical)

### Sección 1: `Navbar` + `RecruiterQuickModal` (Vista Ejecutiva en 60 Segundos)
- Al hacer clic en el botón **"Vista Reclutador / Quick Brief"** (o presionar `Ctrl+K` / `Cmd+K`), se abre un diálogo limpio estilo *Executive Dossier* con:
  - Resumen de 3 líneas listo para copiar al ATS.
  - Tabla rápida: **Ubicación** (Caracas, VE · Remoto Global), **Experiencia** (6+ años en Banca / `.NET`), **Rol Actual** (Coordinador de Sistemas @ Venezolano de Crédito), **Educación** (Ing. Informática + M.Sc. Sistemas de Información en curso — UCAB), **Inglés** (Certificado C1 — Wall Street English).
  - Roles ideales para los que aplica (*Senior .NET Backend / Full Stack Developer*, *Software Engineer*, *Tech Lead / Systems Coordinator*).
  - Botones de 1 clic: `Descargar CV (PDF)`, `Copiar Resumen para RRHH`, `Copiar Email`, `Abrir LinkedIn`, `Abrir WhatsApp`.

### Sección 2: `HeroSection` (Escaneo de 6 Segundos)
- **Layout:** Grid asimétrico de 12 columnas en desktop (`7 cols` contenido izquierdo · `5 cols` retrato ejecutivo derecho; en móvil, texto clave arriba o retrato compacto optimizado para no empujar los CTAs fuera de pantalla).
- **Elementos clave:**
  - *Pill* superior con punto esmeralda pulsante: `"Coordinador de Sistemas · Disponible para retos Senior / Remoto & Consultoría"`.
  - `H1`: **Rafael Alejandro Jiménez Moreno** + subtítulo de alto impacto orientado a valor.
  - Párrafo ejecutivo conciso (máximo 3–4 líneas) resumiendo sus 6 años modernizando software bancario en `.NET` y su dominio de arquitecturas modernas.
  - **Grupo de CTAs:**
    1. Primario (Gradiente `R2M`): **Descargar CV Oficial (PDF)**
    2. Secundario (Borde sutil): **Explorar Proyectos & Casos** (`#projects`)
    3. Acciones rápidas con *tooltip*: Copiar `rjmoreno2022@gmail.com`, GitHub (`Rjmoreno2022`), LinkedIn y WhatsApp.
  - **Tarjeta de Retrato (`rafael-hero-ucab.jpg`):** Con dos tarjetas flotantes discretas (*floating badges*) en las esquinas: `"🏦 6+ años Sector Bancario"` y `"🎓 Ing. Informática + M.Sc. (c) UCAB"`.

### Sección 3: `ImpactMetricsBar` (Banda de Evidencia Cuantitativa)
Cuatro tarjetas horizontales limpias con datos verificables del CV:
1. **`6+ Años`** — Desarrollo empresarial `.NET` en banca en producción continua.
2. **`.NET 3.5 ➔ .NET 8/10`** — Especialista en migración de sistemas *legacy* críticos a plataformas web modernas (`Blazor`).
3. **`C1 Inglés`** — Certificado *Wall Street English* + Español nativo para equipos internacionales.
4. **`Clean Arch & DDD`** — Estandarización con `Git Flow`, liderazgo de equipo y arquitectura de software moderna.

### Sección 4: `ExperienceTimeline` (Trayectoria y Ascenso Profesional)
- Diseñada específicamente para destacar la **progresión interna en el Venezolano de Crédito** (`2020 – Actualidad`):
  - Cabecera de organización: **Venezolano de Crédito** · *Institución Bancaria · Caracas, Venezuela · 6+ años de trayectoria continua*.
  - **Nodo 1 (Actual — Destacado con insignia de Ascenso):** **Coordinador de Sistemas** (`06/2026 – Actualidad`). Detalla coordinación operativa de equipo de desarrollo, planificación, asignación de tareas, *code reviews* y acompañamiento técnico alineado con la gerencia.
  - **Nodo 2 (Base de Ingeniería):** **Especialista de Sistemas** (`10/2020 – 06/2026` · evolución continua de responsabilidades técnicas). Organizado en 6 tarjetas/acordeones escaneables con etiquetas tecnológicas: *Modernización Tecnológica (Tesorería y Créditos)*, *Backend & Servicios (REST/SOAP en C#)*, *Estandarización (Git & Git Flow)*, *Bases de Datos Transaccionales (Oracle PL/SQL, SQL Server, Informix)*, *Infraestructura IIS / Windows Server* y *Continuidad Operativa / Hotfixes*.

### Sección 5: `BankingCaseStudy` (Caso Estrella Empresarial — Seguro bajo NDA)
Como los reclutadores aman ver **cómo piensa un ingeniero ante sistemas reales**, esta sección presenta visualmente la transformación liderada en el banco (con aviso explícito de confidencialidad corporativa):
- **Comparador Visual Interactivo ("Arquitectura Antes vs. Después"):**
  - **Estado Legacy (Antes):** Aplicaciones de escritorio aisladas en `.NET Framework 3.5` para Tesorería y Créditos, fricción de actualización por estación de trabajo, versionamiento manual con riesgo de colisiones en *releases*.
  - **Estado Modernizado (Después):** Aplicaciones web centralizadas en **Blazor sobre .NET 8** desplegadas en **IIS / Windows Server**, integradas vía servicios **REST y SOAP** contra **Oracle (PL/SQL), SQL Server e Informix**, respaldadas por flujo estandarizado **Git + Git Flow** para ~20 operadores internos diarios en procesos críticos del banco.

### Sección 6: `FeaturedProjects` (Ingeniería Moderna & Código Abierto Verificable)
Grid de tarjetas tipo *Bento / Architectural Showcase* con filtro rápido superior (`Todos`, `.NET & Cloud-Native`, `Full Stack & Realtime`) y botón **"Inspeccionar Arquitectura"** que abre un *Drawer/Modal* con diagrama de capas, decisiones técnicas y enlace al repositorio GitHub:
1. **TalentPulse AI** *(Estrella `.NET 10` + IA)* — `.NET 10`, C# 13, `.NET Aspire`, Clean Architecture, DDD, CQRS, PostgreSQL 16 + `pgvector`, Hangfire, Redis + SignalR, `Microsoft.Extensions.AI`, OpenTelemetry.
2. **FinTrack** *(Estrella Dominio Financiero & Testing)* — `.NET 10`, Blazor Server, MudBlazor, DDD, Clean Architecture, SQL Server 2022, multimoneda bimonetaria (USD/VES/USDT con BCV), QuestPDF/ClosedXML, +150 tests automatizados, Docker + GitHub Actions.
3. **DeliLocal** *(Estrella Full Stack TypeScript & Móvil)* — Monorepo Turborepo, NestJS 10, Next.js 14, React Native (Expo), Prisma + PostgreSQL, WebSockets en tiempo real (`Socket.IO`), soporte multimoneda USD/VES.
4. *(Tarjeta compacta secundaria)* **Travelink** — React.js + Python (Flask) + SQLAlchemy + PostgreSQL (Proyecto Full Stack certificado en 4Geeks Academy).

### Sección 7: `SkillsArchitectureMatrix` (Mapa de Competencias sin "Barras Falsas")
- **PROHIBIDO** usar barras de porcentaje arbitrarias (`C# 90%`, `HTML 95%`), práctica rechazada por reclutadores senior y arquitectos.
- En su lugar, presentar **4 Dominios de Ingeniería** con selector interactivo *"Filtrar según lo que buscas contratar"* (`Todo el Stack`, `Rol Senior .NET / Backend`, `Rol Full Stack`, `Rol Tech Lead / Coordinación`):
  1. **Backend, Ecosistema .NET & Arquitectura**
  2. **Frontend Web & Desarrollo Móvil**
  3. **Bases de Datos Relacionales, PL/SQL & Vectoriales**
  4. **DevOps, Despliegue, Gobierno de Código & Flujos con IA** (incluyendo `Git / Git Flow`, `IIS`, `Docker`, `.NET Aspire`, `GitHub Actions`, `Antigravity`).

### Sección 8: `EducationAndCredentials` (Respaldo Académico e Idiomas)
- Layout de 2 columnas combinando la **fotografía institucional `rafael-formal-ucab.jpg`** (respetando encuadre `4:3` donde se aprecia claramente el mural de la **Facultad de Ingeniería de la UCAB**) junto a:
  1. **Maestría en Sistemas de Información** — *Universidad Católica Andrés Bello (UCAB)* (`2024 – Presente`).
  2. **Ingeniero en Informática** — *Universidad Católica Andrés Bello (UCAB)* (`2016 – 2023`).
  3. **Full Stack Software Developer** — *4Geeks Academy* (`2023`).
  4. **Tarjeta Destacada de Idiomas:** Español (Nativo) · Inglés (**Certificado C1 — Wall Street English** | Nivel Conversacional B2+).

### Sección 9: `ContactSection` + `Footer` (Conversión Final sin Fricción)
- Cierre ejecutivo cálido: *"¿Conversamos sobre cómo aportar valor a tu equipo o arquitectura?"*
- Tarjetas grandes de acción directa:
  - **Correo Electrónico (`rjmoreno2022@gmail.com`)** con botones `Copiar correo` + `Enviar email`.
  - **WhatsApp Directo (`+58 424-1951742`)** con mensaje profesional pre-configurado según el idioma activo (`es` o `en`).
  - **LinkedIn** y **GitHub (`Rjmoreno2022`)**.
  - **Formulario rápido de contacto** (Nombre, Empresa/Rol, Correo, Mensaje) validado con Zod.
- **Footer:** Isotipo `R2M`, navegación rápida, botón de descarga de CV y nota sutil de autoría técnica (*"Diseñado y desarrollado con Next.js, TypeScript estricto y Tailwind CSS"*).
