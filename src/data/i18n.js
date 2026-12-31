import { projects } from './data'
import { CATEGORY, SCOPE } from './site'

// Category of each project, keyed by nameProject in data.js
const PROJECT_CATEGORY = {
    'SABIA': CATEGORY.APP,
    'PinGym - Gym Saas & Fitness App': CATEGORY.APP,
    'QRMe - QR Generator App': CATEGORY.APP,
    'UInspired': CATEGORY.LIBRARY,
    'KapleCSS - CSS Minimal Framework': CATEGORY.LIBRARY,
    'GenMax Academy': CATEGORY.WEBSITE,
    'UI Komponents': CATEGORY.LIBRARY,
}

// Real work for companies or clients, keyed by nameProject. Anything else is personal.
const PROJECT_SCOPE = {
    'SABIA': SCOPE.PROFESSIONAL,
    'GenMax Academy': SCOPE.PROFESSIONAL,
}

// Optional extra info for the project detail page, keyed by nameProject.
// Every field is optional: anything left out is simply not shown.
// Texts can be a plain string or { en, es }.
//
// 'Project name': {
//     year: 2025,
//     client: { en: 'Personal project', es: 'Proyecto personal' },
//     role: 'Full-stack',
//     objective: { en: '...', es: '...' },
//     challenge: { en: '...', es: '...' },
//     solution: { en: '...', es: '...' },
//     gallery: ['/assets/content/projects/name/image2.png'], // widescreen screenshots
//     mobileGallery: ['/assets/content/projects/name/mobile.png'], // portrait screenshots
// },
const PROJECT_DETAILS = {
    'SABIA': {
        year: 2026,
        client: 'Capital Salud EPS-S',
        role: { en: 'Design & development', es: 'Diseño y desarrollo' },
        objective: {
            en: 'Give the Quality team a single place to solve Almera SGI questions and automate its repetitive work.',
            es: 'Dar al área de Calidad un único lugar para resolver dudas de Almera SGI y automatizar su trabajo repetitivo.',
        },
        challenge: {
            en: 'The only source for an Almera question was a 1 to 3 hour training recording, where about two minutes held the answer, and recurring tasks depended on the few people who knew how to do them.',
            es: 'La única fuente para una duda de Almera eran grabaciones de capacitación de 1 a 3 horas, donde unos dos minutos tenían la respuesta, y las tareas recurrentes dependían de las pocas personas que sabían hacerlas.',
        },
        solution: {
            en: 'A FastAPI server on Render runs a RAG-lite assistant: BM25 picks the right Almera module and the model answers from its full guide, with exact paths and sources, and says so when something is not documented. The team adds knowledge by uploading Word, PDF, PowerPoint or Excel files through an ETL that rates each one with a traffic light before publishing it. SABIA also includes 10 Claude skills, two of which generate institutional presentations and flowcharts and save up to a full day of work per task, plus 2 dashboards that analyze Excel exports in the browser.',
            es: 'Un servidor FastAPI en Render ejecuta un asistente RAG-lite: BM25 elige el módulo de Almera indicado y el modelo responde con su guía completa, con rutas exactas y fuentes, y avisa cuando algo no está documentado. El área aporta conocimiento subiendo archivos Word, PDF, PowerPoint o Excel a un ETL que califica cada uno con un semáforo antes de publicarlo. SABIA incluye además 10 skills de Claude, dos de ellas para generar presentaciones institucionales y diagramas de flujo, que ahorran hasta un día de trabajo por tarea, y 2 dashboards que analizan exportaciones de Excel en el navegador.',
        },
        gallery: [
            '/assets/content/projects/SABIA/image2.png',
            '/assets/content/projects/SABIA/image3.png',
            '/assets/content/projects/SABIA/image4.png',
            '/assets/content/projects/SABIA/image5.png',
            '/assets/content/projects/SABIA/image6.png',
        ],
    },
    'PinGym - Gym Saas & Fitness App': {
        year: 2026,
        client: { en: 'Personal project', es: 'Proyecto personal' },
        role: { en: 'Design & development', es: 'Diseño y desarrollo' },
        objective: {
            en: 'Bring gyms and people who train on their own into a single fitness app. Gyms use it as a SaaS where they register their trainers and clients, while independent users manage their routines and progress without being linked to any gym. It also includes separate admin panels for gym managers and for the managers of the app itself.',
            es: 'Reunir en una sola app de fitness a los gimnasios y a quienes entrenan por su cuenta. Los gimnasios la usan como un SaaS donde registran a sus entrenadores y clientes, mientras que los usuarios independientes gestionan sus rutinas y avances sin estar vinculados a ningún gimnasio. Incluye además paneles de administración separados para quien gestiona el gimnasio y para quien gestiona la app.',
        },
        gallery: [
            '/assets/content/projects/pingym/07-admin-inicio.png',
            '/assets/content/projects/pingym/08-admin-clientes.png',
            '/assets/content/projects/pingym/09-admin-progreso.png',
            '/assets/content/projects/pingym/10-admin-casilleros.png',
        ],
        mobileGallery: [
            '/assets/content/projects/pingym/02-movil-inicio.png',
            '/assets/content/projects/pingym/03-movil-registrar.png',
            '/assets/content/projects/pingym/04-movil-progreso.png',
            '/assets/content/projects/pingym/05-movil-mi-gym.png',
            '/assets/content/projects/pingym/06-movil-ejercicios.png',
        ],
    },
    'GenMax Academy': {
        client: 'GenMax Team',
        objective: {
            en: 'Present the academy and its training modules with a strong visual identity, and turn visitors into members of its WhatsApp community and its Skool platform.',
            es: 'Presentar la academia y sus módulos de formación con una identidad visual fuerte, y convertir a los visitantes en miembros de su comunidad de WhatsApp y su plataforma en Skool.',
        },
        solution: {
            en: 'A dark, high-contrast landing page built with React and Framer Motion that walks through the mission, training modules, team and community results, with clear calls to action and a responsive layout for desktop and mobile.',
            es: 'Una landing oscura y de alto contraste hecha con React y Framer Motion que recorre la misión, los módulos de formación, el equipo y los resultados de la comunidad, con llamados a la acción claros y un diseño adaptable a escritorio y móvil.',
        },
        gallery: [
            '/assets/content/projects/genmax/image.png',
            '/assets/content/projects/genmax/image2.png',
            '/assets/content/projects/genmax/image3.png',
            '/assets/content/projects/genmax/image4.png',
        ],
    },
    'KapleCSS - CSS Minimal Framework': {
        year: 2026,
        client: { en: 'Personal project', es: 'Proyecto personal' },
        role: { en: 'Design & development', es: 'Diseño y desarrollo' },
        objective: {
            en: 'Build a design-first CSS framework that lets developers ship premium, consistent interfaces by linking a single file, with no build steps and no dependencies.',
            es: 'Crear un framework CSS centrado en el diseño que permita lanzar interfaces premium y coherentes enlazando un solo archivo, sin pasos de build ni dependencias.',
        },
        challenge: {
            en: 'Getting a polished, consistent look usually means setting up a build pipeline or rewriting the same colors, typography and spacing rules on every project, and keeping light and dark themes in sync by hand.',
            es: 'Lograr un aspecto pulido y coherente suele exigir montar un pipeline de build o reescribir las mismas reglas de color, tipografía y espaciado en cada proyecto, y mantener a mano los temas claro y oscuro.',
        },
        solution: {
            en: 'A Sass codebase organized with the 7-1 pattern compiles to one ~54 KB file driven by design tokens exposed as CSS variables. It includes native dark mode (automatic detection plus a data-theme toggle), a mobile-first grid, components such as buttons, forms, cards, tabs, alerts, tables and modals, and special effects like glassmorphism, gradient text, noise and background patterns. It is published on npm as kaple-css under the MIT license and can be used via npm, CDN (unpkg or jsDelivr) or Sass with @use, with a full documentation site that includes a skill for AI assistants.',
            es: 'Un código Sass organizado con el patrón 7-1 que compila a un único archivo de ~54 KB basado en design tokens expuestos como variables CSS. Incluye modo oscuro nativo (detección automática y toggle con data-theme), un grid mobile-first, componentes como botones, formularios, cards, tabs, alertas, tablas y modales, y efectos especiales como glassmorphism, texto con degradado, noise y patrones de fondo. Está publicado en npm como kaple-css bajo licencia MIT y se puede usar vía npm, CDN (unpkg o jsDelivr) o Sass con @use, con un sitio de documentación completo que incluye una skill para asistentes de IA.',
        },
        gallery: [
            '/assets/content/projects/kaplecss/image1.png',
            '/assets/content/projects/kaplecss/image.png',
            '/assets/content/projects/kaplecss/image2.png',
            '/assets/content/projects/kaplecss/image3.png',
            '/assets/content/projects/kaplecss/image4.png',
        ],
    },
}

// Certifications (from the HV), shown on the Info page
export const CERTIFICATIONS = [
    { name: 'IA Sin Límites', issuer: 'AWS', year: 2026 },
    { name: 'DevOps Specialist', issuer: 'EXACOM', year: 2026 },
    { name: 'Estrategias para la Innovación en el Sector Público', issuer: 'MinTIC', year: 2026 },
    { name: 'Visualización de Datos con Power BI', issuer: 'SENA', year: 2025 },
    { name: 'The Web Developer Bootcamp', issuer: 'Udemy', year: 2024 },
    { name: 'NDG Linux Essentials', issuer: 'Cisco Networking Academy', year: 2023 },
]

// Translate content (en - es)
export const TRANSLATIONS = {
    en: {
        lang: 'en',
        nav: { home: 'Home', info: 'Info', work: 'My Work', contact: 'Contact' },
        cta: 'Contact Me',
        menu: 'Menu',
        hello1: 'Hello!', hello2: "I'm",
        skills: ['Systems Engineering', 'Full-stack development', 'Frontend & UI', 'Applied AI & automation'],
        stmtA: 'A systems engineer & full-stack developer —',
        stmtB: 'building software that feels fast, reliable and simple, from the database to the last pixel.',
        selected: 'Selected work',
        available: 'Available for work',
        role: 'Systems Engineer & Dev', based: 'Freelancing since 2023', since: '“Everything is possible.”',
        aboutTitle: 'About Me.',
        bio: "I'm Leonardo, a final-year Systems Engineering student at UNIMINUTO and a full-stack developer.",
        bio2: 'I am a Data Analysis Assistant in the Strategy & Planning Department at Capital Salud EPS-S, where I build and deploy dashboards in Python and support ETL, automation and AI work. I joined as an intern in May 2026 and built SABIA, an internal RAG and Power BI dashboards on SQL Server. I work with React, Vue 3 and Node.js, focused on clean code, UI/UX and performance.',
        resume: 'Download resume ↓',
        stackLabel: 'STACK',
        stats: [
            { value: '3+', label: 'Years freelancing' },
            { value: '8+', label: 'Websites delivered' },
            { value: '+35', label: 'Lighthouse points gained' },
            { value: '224', label: 'Procedures diagrammed with AI' },
        ],
        timelineLabel: 'Experience & education',
        timeline: [
            { period: "2026–now", title: 'Data Analysis Assistant', org: 'Capital Salud EPS-S' },
            { period: "2026", title: 'Systems Engineering Intern', org: 'Capital Salud EPS-S' },
            { period: "2023–2025", title: 'Freelance Web Developer', org: 'Independent' },
            { period: "2022–2027", title: 'Systems Engineering', org: 'UNIMINUTO' },
        ],
        experienceLabel: 'ROLES & ACHIEVEMENTS',
        experience: [
            {
                role: 'Data Analysis Assistant',
                company: 'Capital Salud EPS-S · Strategy & Planning',
                period: 'Since Nov 2026',
                achievements: [
                    'Design, build and deploy the insurer’s actuarial dashboards in Python for the department and senior management (authorizations, provider claims and financial statements for financial planning).',
                    'Support the construction and maintenance of databases and ETL processes with SQL queries, stored procedures and Python, looking after data quality, integrity and availability.',
                    'Support the design of intermediate processing layers and aggregated tables that optimize data models and Power BI dashboards.',
                    'Automate data cleaning, transformation, consolidation and validation with SQL Server and Python to produce reports and analytical inputs.',
                    'Support the development and improvement of AI tools, including SABIA, the internal assistant I built as an intern: content structuring, query configuration and procedure automation.',
                    'Support the integration of data sources and information systems through APIs, together with the Technology Department and other areas.',
                    'Support the department’s records management: physical and digital files, version control, document inventories and retention schedules.',
                ],
            },
            {
                role: 'Systems Engineering Intern',
                company: 'Capital Salud EPS-S',
                period: 'May 2026 – Nov 2026',
                achievements: [
                    'Built SABIA (Automation, Information Base and Artificial Intelligence System) to cut information-search time and repetitive tasks in the Quality team.',
                    'Built an internal RAG (Retrieval-Augmented Generation) AI solution: a corporate second brain to centralize, query and retrieve the Quality team knowledge.',
                    'Built an automatic management-report module from the Almera SGI Master Document List that shows the entity document status and flags gaps.',
                    'Optimized the Authorizations dashboard in Power BI on SQL Server: with an aggregated table and ETL, cut the source from 12.8 million records to about 300K rows.',
                    'Built two AI skills: one that generates standardized flowcharts (Mermaid) from the 224 procedures of the entity, and one that creates institutional presentations for specific audiences.',
                    'Administered and configured Almera SGI across Document Management, Indicators, Improvement Plans, Integration Mechanisms, Projects and Audits.',
                    'Analyzed the process map (75 nodes: 19 processes, 56 subprocesses) and the Master Document List (1,470 records) under ISO 9001:2015; found coding misalignment and proposed a five-stage core architecture with a phased roadmap.',
                ],
            },
            {
                role: 'Freelance Web Developer',
                company: 'Independent · Remote',
                period: '2023-2025',
                achievements: [
                    'Designed and built 8+ responsive websites for small businesses and content creators with React, Vue 3 and Node.js, delivered on time and within scope.',
                    'Raised the average Lighthouse Performance score by 35+ points across 3 projects with image optimization, lazy loading and code splitting.',
                    'Implemented on-page SEO (semantic HTML, meta tags, structured data) with measurable organic ranking gains for 2 clients.',
                    'Built and deployed full-stack apps with Supabase (PostgreSQL): authentication, real-time subscriptions and file storage.',
                    'Managed versions with Git/GitHub and automated CI/CD deploys on Vercel and Netlify, with deploy times under 3 minutes.',
                    'Turned business requirements into technical specs, working directly with clients through the whole project cycle.',
                ],
            },
        ],
        certsLabel: 'CERTIFICATIONS',
        aiLabel: 'AI TOOLS',
        aiTools: [
            { name: 'Claude Code, Codex, OpenCode', desc: 'Agentic development from the terminal' },
            { name: 'Claude Skills', desc: 'Custom skills that automate team workflows' },
            { name: 'LLM Integration', desc: 'Connecting LLMs to apps and CLI tools via API' },
            { name: 'RAG', desc: 'Knowledge bases for AI agents' },
            { name: 'Prompt engineering', desc: 'Reliable, structured outputs' },
        ],
        workTitle: 'My Work.',
        filters: ['All', 'Professional', 'Personal'],
        categories: { 1: 'App', 2: 'Library', 3: 'Website' },
        visit: 'Visit ↗',
        project: {
            year: 'Year', type: 'Type', client: 'Client', role: 'Role',
            objective: 'Objective', challenge: 'Challenge', solution: 'Solution',
            live: 'Live project', demoBtn: 'View live demo',
            prev: 'Previous project', next: 'Next project',
            enlarge: 'Enlarge image', close: 'Close',
        },
        contactTitle: 'Reach out.',
        contactIntro: 'Available for freelance projects and collaborations. Tell me what you have in mind.',
        form: { name: 'Name', namePh: 'John', phone: 'Phone', msg: 'Message', msgPh: 'Tell me about your project', send: 'Submit', sending: 'Sending…', thanks: 'Thanks — message received. I will reply soon.', error: 'Something went wrong. Please try again or email me.' },
        descs: {},
    },
    es: {
        lang: 'es',
        nav: { home: 'Inicio', info: 'Info', work: 'Mi trabajo', contact: 'Contacto' },
        cta: 'Contáctame',
        menu: 'Menú',
        hello1: '¡Hola!', hello2: 'Soy',
        skills: ['Ingeniería de sistemas', 'Desarrollo full-stack', 'Frontend y UI', 'IA aplicada y automatización'],
        stmtA: 'Ingeniero de sistemas y desarrollador full-stack —',
        stmtB: 'construyo software rápido, confiable y simple, desde la base de datos hasta el último píxel.',
        selected: 'Proyectos destacados',
        available: 'Disponible para trabajar',
        role: 'Ing. de Sistemas y Dev', based: 'Freelance desde 2023', since: '“Todo es posible.”',
        aboutTitle: 'Sobre mí.',
        bio: 'Soy Leonardo, estudiante de último año de Ingeniería de Sistemas en UNIMINUTO y desarrollador full-stack.',
        bio2: 'Soy Auxiliar de Análisis de Datos en la Dirección de Estrategia y Planeación de Capital Salud EPS-S, donde desarrollo y despliego tableros en Python y apoyo procesos ETL, de automatización e IA. Entré como practicante en mayo de 2026 y construí SABIA, un RAG interno y tableros en Power BI sobre SQL Server. Trabajo con React, Vue 3 y Node.js, con foco en código limpio, UI/UX y rendimiento.',
        resume: 'Descargar CV ↓',
        stackLabel: 'STACK',
        stats: [
            { value: '3+', label: 'Años como freelance' },
            { value: '8+', label: 'Sitios web entregados' },
            { value: '+35', label: 'Puntos de Lighthouse ganados' },
            { value: '224', label: 'Procedimientos diagramados con IA' },
        ],
        timelineLabel: 'Experiencia y formación',
        timeline: [
            { period: "2026–hoy", title: 'Auxiliar de Análisis de Datos', org: 'Capital Salud EPS-S' },
            { period: "2026", title: 'Practicante Ing. de Sistemas', org: 'Capital Salud EPS-S' },
            { period: "2023–2025", title: 'Desarrollador Web Freelance', org: 'Independiente' },
            { period: "2022–2027", title: 'Ingeniería de Sistemas', org: 'UNIMINUTO' },
        ],
        experienceLabel: 'FUNCIONES Y LOGROS',
        experience: [
            {
                role: 'Auxiliar de Análisis de Datos',
                company: 'Capital Salud EPS-S · Estrategia y Planeación',
                period: 'Desde Nov 2026',
                achievements: [
                    'Diseño, desarrollo y despliegue de tableros actuariales de la EPS en Python para la Dirección y Gerencia (autorizaciones, radicaciones y estados financieros para planeación financiera).',
                    'Apoyo la construcción y el mantenimiento de bases de datos y procesos ETL con consultas SQL, procedimientos almacenados y Python, cuidando la calidad, integridad y disponibilidad de la información.',
                    'Apoyo el diseño de capas intermedias de procesamiento y tablas agregadas que optimizan los modelos de datos y tableros de Power BI.',
                    'Automatizo la depuración, transformación, consolidación y validación de datos con SQL Server y Python para generar reportes e insumos analíticos.',
                    'Apoyo el desarrollo y la mejora de herramientas de IA, incluido SABIA, el asistente interno que desarrollé como practicante: estructuración de contenidos, parametrización de consultas y automatización de procedimientos.',
                    'Apoyo la integración de fuentes y sistemas de información mediante API, en articulación con la Dirección de Tecnología y las demás áreas.',
                    'Apoyo la gestión documental de la Dirección: archivos físicos y digitales, control de versiones, inventarios documentales y tablas de retención.',
                ],
            },
            {
                role: 'Practicante Ingeniero de Sistemas',
                company: 'Capital Salud EPS-S',
                period: 'May 2026 – Nov 2026',
                achievements: [
                    'Desarrollé SABIA (Sistema de Automatización, Base de Información e Inteligencia Artificial) para reducir el tiempo de búsqueda de información y las tareas repetitivas del área de Calidad.',
                    'Construí una solución interna de IA basada en RAG (Retrieval-Augmented Generation), un segundo cerebro corporativo para centralizar, consultar y recuperar la información del área de Calidad.',
                    'Desarrollé un módulo de informes gerenciales automáticos a partir del Listado Maestro de Documentos de Almera SGI, que muestra el estado documental de la entidad y genera alertas de brechas.',
                    'Optimicé el Tablero de Autorizaciones en Power BI sobre SQL Server: con una tabla agregada y procesos ETL reduje la fuente de 12,8 millones de registros a cerca de 300 mil filas.',
                    'Desarrollé dos skills de IA: una que genera diagramas de flujo estandarizados (Mermaid) a partir de los 224 procedimientos de la entidad y otra que crea presentaciones institucionales para audiencias específicas.',
                    'Administré y parametricé Almera SGI en Gestión Documental, Indicadores, Planes de Mejora, Mecanismos de Integración, Proyectos y Auditorías.',
                    'Analicé el mapa de procesos (75 nodos: 19 procesos y 56 subprocesos) y el Listado Maestro de Documentos (1.470 registros) bajo ISO 9001:2015; detecté desalineación de codificación y propuse una arquitectura misional de cinco etapas con hoja de ruta por fases.',
                ],
            },
            {
                role: 'Desarrollador Web Freelance',
                company: 'Independiente · Remoto',
                period: '2023-2025',
                achievements: [
                    'Diseñé y desarrollé más de 8 sitios web responsivos para pequeños negocios y creadores de contenido con React, Vue 3 y Node.js, entregando a tiempo y dentro del alcance acordado.',
                    'Mejoré el puntaje promedio de Lighthouse Performance en más de 35 puntos en 3 proyectos con optimización de imágenes, lazy loading y code splitting.',
                    'Implementé SEO on-page (HTML semántico, meta etiquetas, datos estructurados), con mejoras medibles en el posicionamiento orgánico de 2 clientes.',
                    'Construí y desplegué aplicaciones full-stack con Supabase (PostgreSQL): autenticación, suscripciones en tiempo real y almacenamiento de archivos.',
                    'Gestioné versiones con Git/GitHub y automaticé despliegues CI/CD con Vercel y Netlify, con tiempos de deploy menores a 3 minutos.',
                    'Traduje requerimientos de negocio en especificaciones técnicas, con comunicación directa con los clientes durante todo el proyecto.',
                ],
            },
        ],
        certsLabel: 'CERTIFICACIONES',
        aiLabel: 'HERRAMIENTAS DE IA',
        aiTools: [
            { name: 'Claude Code, Codex, OpenCode', desc: 'Desarrollo agéntico desde la terminal' },
            { name: 'Claude Skills', desc: 'Skills a medida que automatizan flujos del equipo' },
            { name: 'Integración de LLMs', desc: 'Conexión de LLMs a apps y herramientas CLI vía API' },
            { name: 'RAG', desc: 'Bases de conocimiento para agentes de IA' },
            { name: 'Prompt engineering', desc: 'Respuestas confiables y estructuradas' },
        ],
        workTitle: 'Proyectos.',
        filters: ['Todos', 'Profesionales', 'Personales'],
        categories: { 1: 'App', 2: 'Librería', 3: 'Sitio web' },
        visit: 'Ver ↗',
        project: {
            year: 'Año', type: 'Tipo', client: 'Cliente', role: 'Rol',
            objective: 'Objetivo', challenge: 'Reto', solution: 'Solución',
            live: 'Proyecto en vivo', demoBtn: 'Ver demo en vivo',
            prev: 'Proyecto anterior', next: 'Siguiente proyecto',
            enlarge: 'Ampliar imagen', close: 'Cerrar',
        },
        contactTitle: 'Escríbeme.',
        contactIntro: 'Disponible para proyectos freelance y colaboraciones. Cuéntame qué tienes en mente.',
        form: { name: 'Nombre', namePh: 'Juan', phone: 'Teléfono', msg: 'Mensaje', msgPh: 'Cuéntame de tu proyecto', send: 'Enviar', sending: 'Enviando…', thanks: 'Gracias, recibí tu mensaje. Te respondo pronto.', error: 'Algo salió mal. Intenta de nuevo o escríbeme por correo.' },
        descs: {
            'SABIA': 'Sistema de Automatización, Base de información e Inteligencia Artificial del área de Calidad de Capital Salud: un asistente web que responde con la documentación de Almera SGI, skills de Claude que generan presentaciones institucionales y diagramas de flujo, e informes que corren en el navegador.',
            'PinGym - Gym Saas & Fitness App': 'App de fitness para gimnasios y para quienes entrenan por su cuenta. Los gimnasios gestionan sedes, entrenadores, clientes, planes, rutinas, asistencia, casilleros y comunicaciones, y los clientes pueden registrarse por QR. Los usuarios independientes gestionan sus rutinas y avances sin estar vinculados a un gimnasio.',
            'QRMe - QR Generator App': 'Generador de códigos QR ligero y rápido hecho con Vue y Sass. Crea QR personalizados en segundos, previsualízalos y descárgalos en PNG de alta calidad.',
            'UInspired': 'Colección curada de componentes UI modulares, interfaces interactivas y exploraciones de diseño inspiradas en landing pages modernas.',
            'KapleCSS - CSS Minimal Framework': 'Framework CSS minimalista basado en design tokens: una única fuente de verdad para colores, tipografía y espaciado que mantiene cada proyecto coherente desde el primer día.',
            'GenMax Academy': 'Landing page para GenMax Academy, academia de estética facial e imagen personal fundada por creadores conocidos de TikTok. Diseño moderno y dinámico con fuerte impacto visual.',
            'UI Komponents': 'Plataforma con una colección de botones, sombras y tarjetas para interfaces. Permite previsualizar y copiar el código de cada componente.',
        },
    },
}

// "{ en, es }" -> the text for the current language; plain strings pass through
const inLanguage = (value, lang) => (value && typeof value === 'object' ? value[lang] : value)

// Projects with short name, category, description and detail info in the current language
export const localizeProjects = (t) => projects.map(project => {
    const category = PROJECT_CATEGORY[project.nameProject] ?? CATEGORY.APP
    const details = PROJECT_DETAILS[project.nameProject] ?? {}
    const shortName = project.nameProject.split(' - ')[0]

    return {
        ...project,
        category,
        scope: PROJECT_SCOPE[project.nameProject] ?? SCOPE.PERSONAL,
        shortName,
        slug: shortName.toLowerCase().replace(/\s+/g, '-'), // used in the URL: #work/pingym
        categoryLabel: t.categories[category],
        description: t.descs[project.nameProject] ?? project.description,
        year: details.year,
        client: inLanguage(details.client, t.lang),
        role: inLanguage(details.role, t.lang),
        objective: inLanguage(details.objective, t.lang),
        challenge: inLanguage(details.challenge, t.lang),
        solution: inLanguage(details.solution, t.lang),
        gallery: details.gallery ?? [],
        mobileGallery: details.mobileGallery ?? [],
    }
})
