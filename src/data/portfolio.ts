export type Locale = "es" | "en";

export interface ProjectItem {
  id: string;
  title: string;
  period: Record<Locale, string>;
  category: Record<Locale, string>;
  description: Record<Locale, string>;
  technologies: string[];
  featured?: boolean;
  liveUrl?: string;
  repoUrl?: string;
  media: {
    src: string;
    caption: Record<Locale, string>;
  }[];
}

export interface ExperienceRole {
  title: Record<Locale, string>;
  employmentType?: Record<Locale, string>;
  period: Record<Locale, string>;
  bullets: Record<Locale, string[]>;
}

export interface ExperienceCompany {
  id: string;
  company: string;
  location: string;
  totalPeriod: Record<Locale, string>;
  roles: ExperienceRole[];
  skills: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: Record<Locale, string>;
  period: Record<Locale, string>;
  highlight?: boolean;
  details?: Record<Locale, string>;
  skills?: string[];
}

export interface StackGroup {
  id: string;
  title: Record<Locale, string>;
  items: string[];
}

export const PROFILE_LINKS = {
  email: "mribeiro17.info@gmail.com",
  github: "https://github.com/limematheuz",
  linkedin: "https://www.linkedin.com/in/matheus-ribeiro-lima/",
  cvPdf: "/CV_Matheus_Ribeiro.pdf",
  location: "Barcelona · Girona",
} as const;

export const UI_COPY = {
  es: {
    internshipPill: "Buscando prácticas CFGS DAW · 2027",
    heroGreeting: "Matheus Ribeiro Lima",
    heroHeadline:
      "Desarrollo aplicaciones web de principio a fin, desde la API hasta el despliegue.",
    heroBio:
      "Desarrollador Web Full Stack enfocado en Python (FastAPI), Next.js, TypeScript y Java. Actualmente curso el CFGS de Desarrollo de Aplicaciones Web (DAW) en La Salle Gràcia mientras construyo WorkHive, una plataforma SaaS multi-empresa. De cara al próximo año busco una oportunidad de prácticas en empresa donde aportar desde el primer día y seguir creciendo en equipo.",
    ctaProjects: "Explorar proyectos",
    ctaResume: "Descargar CV",
    canvasLabel: "matriz interactiva · mueve el cursor",
    canvasModeSwirl: "remolino",
    canvasModeRepel: "repeler",
    navProjects: "Proyectos",
    navExperience: "Trayectoria",
    navStack: "Stack",
    navContact: "Contacto",
    projectsTitle: "Proyectos seleccionados",
    projectsSubtitle:
      "Plataformas SaaS, portales internacionales en producción y aplicaciones full stack construidas con foco en arquitectura limpia y experiencia de usuario.",
    liveLabel: "Ver web",
    codeLabel: "GitHub",
    inDevLabel: "En desarrollo local",
    experienceTitle: "Experiencia profesional",
    experienceSubtitle:
      "Recorrido real combinando desarrollo web en empresa, proyectos freelance y automatización de infraestructura.",
    educationTitle: "Formación académica",
    educationSubtitle:
      "Grado superior oficial en curso complementado con especialización en Java y bootcamps intensivos.",
    stackTitle: "Stack técnico e idiomas",
    stackSubtitle:
      "Tecnologías con las que diseño interfaces, construyo APIs tipadas y despliego servicios en contenedores.",
    terminalTitle: "matheus@barcelona:~/perfil.json",
    languagesTitle: "Idiomas",
    footerHeadline: "¿Hablamos sobre prácticas o desarrollo web?",
    footerSub:
      "Disponible en Barcelona y Girona para prácticas de CFGS DAW el próximo año o colaboraciones técnicas. Hecho con código limpio y un toque de guitarra.",
    dockHome: "Inicio",
    dockProjects: "Proyectos",
    dockExperience: "Experiencia",
    dockStack: "Tecnologías",
    dockThemeLight: "Modo claro",
    dockThemeDark: "Modo oscuro",
    dockLang: "Switch to English",
  },
  en: {
    internshipPill: "Open to 2027 Company Internship (CFGS DAW)",
    heroGreeting: "Matheus Ribeiro Lima",
    heroHeadline:
      "Building full-stack web software end-to-end, from backend APIs to deployment.",
    heroBio:
      "Full Stack Web Developer focused on Python (FastAPI), Next.js, TypeScript, and Java. Currently pursuing a Higher National Diploma in Web Application Development (CFGS DAW) at La Salle Gràcia while building WorkHive, a multi-tenant B2B SaaS platform. Looking for a company internship opportunity next year to contribute from day one and grow within an engineering team.",
    ctaProjects: "Explore projects",
    ctaResume: "Download CV",
    canvasLabel: "interactive canvas · move pointer",
    canvasModeSwirl: "swirl",
    canvasModeRepel: "repel",
    navProjects: "Projects",
    navExperience: "Experience",
    navStack: "Stack",
    navContact: "Contact",
    projectsTitle: "Selected projects",
    projectsSubtitle:
      "Multi-tenant SaaS platforms, international production portals, and full-stack web applications engineered with clean architecture.",
    liveLabel: "Live site",
    codeLabel: "GitHub",
    inDevLabel: "In local development",
    experienceTitle: "Work experience",
    experienceSubtitle:
      "Hands-on path combining in-house web development, freelance delivery, and network infrastructure automation.",
    educationTitle: "Education",
    educationSubtitle:
      "Official Higher Degree in progress backed by specialized Java training and intensive full-stack bootcamps.",
    stackTitle: "Technical stack & languages",
    stackSubtitle:
      "Core tools I use to craft interfaces, design typed APIs, and ship containerized services.",
    terminalTitle: "matheus@barcelona:~/profile.json",
    languagesTitle: "Languages",
    footerHeadline: "Looking for an intern who ships real software?",
    footerSub:
      "Available in Barcelona & Girona for my 2027 CFGS DAW company internship or engineering collaborations. Built with clean code and a dash of guitar.",
    dockHome: "Home",
    dockProjects: "Projects",
    dockExperience: "Experience",
    dockStack: "Tech Stack",
    dockThemeLight: "Light mode",
    dockThemeDark: "Dark mode",
    dockLang: "Cambiar a Español",
  },
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: "workhive",
    title: "WorkHive",
    period: { es: "2026 · En desarrollo", en: "2026 · In development" },
    category: { es: "SaaS B2B Multi-empresa", en: "Multi-tenant B2B SaaS" },
    description: {
      es: "Plataforma SaaS de gestión empresarial para pymes de servicios diseñada y desarrollada de punta a punta. Conecta planificación operativa, tablero Kanban de tareas de campo, control de equipos y permisos por empresa, gestión de clientes, presupuestos, facturación y cumplimiento GDPR.",
      en: "End-to-end multi-tenant SaaS platform for field-service SMBs. Connects daily operational planning, interactive Kanban task boards, scoped team permissions, client management, quotes, invoicing, and GDPR workflows.",
    },
    technologies: [
      "Python",
      "FastAPI",
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Docker Compose",
      "Nginx",
      "AWS EC2",
    ],
    featured: true,
    repoUrl: "https://github.com/limematheuz/workhive",
    media: [
      {
        src: "/images/workhive-1-desktop.webp",
        caption: {
          es: "Desktop · Panel de Operación Diaria",
          en: "Desktop · Daily Operations Dashboard",
        },
      },
      {
        src: "/images/workhive-2-tablet.webp",
        caption: {
          es: "Tablet · Tablero Kanban de Campo",
          en: "Tablet · Field Operations Kanban",
        },
      },
      {
        src: "/images/workhive-3-mobile-worker.webp",
        caption: {
          es: "Móvil · Portal del Trabajador (/worker)",
          en: "Mobile · Field Worker App (/worker)",
        },
      },
    ],
  },
  {
    id: "elha-laser",
    title: "Elha Laser Center",
    period: { es: "2025 – 2026", en: "2025 – 2026" },
    category: {
      es: "Portales Web ES · FR · IT",
      en: "Web Portals ES · FR · IT",
    },
    description: {
      es: "Desarrollo, mantenimiento evolutivo y optimización de los portales internacionales de la marca en España, Francia e Italia. Mejoras de SEO técnico, maquetación responsive, funcionalidades a medida con PHP y JavaScript, gestión SQL y automatizaciones de campañas con Make.",
      en: "Development, ongoing evolution, and optimization of international brand websites across Spain, France, and Italy. Technical SEO, responsive layouts, custom PHP & JavaScript features, SQL database management, and Make campaign automations.",
    },
    technologies: [
      "WordPress",
      "PHP",
      "JavaScript",
      "SQL",
      "Make",
      "SEO",
      "HTML5",
      "CSS3",
    ],
    featured: true,
    liveUrl: "https://www.elhadepilacionlaser.com/",
    media: [
      {
        src: "/images/elha-1-es-locator.webp",
        caption: {
          es: "España · Buscador de Centros y Mapa",
          en: "Spain · Interactive Center Locator",
        },
      },
      {
        src: "/images/elha-2-fr-centres.webp",
        caption: {
          es: "Francia · Clínicas Toulouse y Montpellier",
          en: "France · Toulouse & Montpellier Clinics",
        },
      },
      {
        src: "/images/elha-3-it-packs.webp",
        caption: {
          es: "Italia · Catálogo de Packs y Tarifas",
          en: "Italy · Treatment Packs & Pricing",
        },
      },
    ],
  },
  {
    id: "light-eyes",
    title: "Light Eyes",
    period: { es: "2024", en: "2024" },
    category: { es: "Auditoría Ciberseguridad", en: "Cybersecurity Auditing" },
    description: {
      es: "Plataforma web creada para automatizar la generación de informes de auditoría de ciberseguridad, con gestión de roles de usuario y autenticación segura mediante JWT.",
      en: "Web platform built to automate cybersecurity audit report generation, featuring role-based user authorization and secure JWT authentication.",
    },
    technologies: [
      "Angular",
      "TypeScript",
      "C#",
      "ASP.NET",
      "Entity Framework",
      "PostgreSQL",
      "JWT",
    ],
    liveUrl: "https://light-eyes-client.vercel.app/",
    repoUrl: "https://github.com/limematheuz",
    media: [
      {
        src: "/images/light-eyes.webp",
        caption: { es: "Panel Light Eyes", en: "Light Eyes Platform" },
      },
    ],
  },
  {
    id: "matflix",
    title: "MatFlix",
    period: { es: "2024", en: "2024" },
    category: { es: "Full Stack App · .NET + React", en: "Full Stack App · .NET + React" },
    description: {
      es: "Catálogo interactivo de películas con autenticación JWT. API REST desarrollada en C#, ASP.NET, Entity Framework Core y SQL Server documentada con Swagger en Azure, consumida desde un frontend en React.",
      en: "Interactive movie catalog with JWT authentication. REST API built with C#, ASP.NET, Entity Framework Core, and SQL Server documented via Swagger on Azure, paired with a React frontend.",
    },
    technologies: [
      "React",
      "JavaScript",
      "C#",
      "ASP.NET",
      "SQL Server",
      "JWT",
      "Swagger",
      "Azure",
    ],
    liveUrl: "https://matflix-react.vercel.app/",
    repoUrl: "https://github.com/limematheuz",
    media: [
      {
        src: "/images/matflix.webp",
        caption: { es: "Interfaz principal MatFlix", en: "MatFlix Main UI" },
      },
    ],
  },
  {
    id: "pedros-remodeling",
    title: "Pedro's Remodeling NC",
    period: { es: "2024", en: "2024" },
    category: { es: "Web Corporativa · Freelance", en: "Corporate Web · Freelance" },
    description: {
      es: "Diseño en Figma y desarrollo en React de portal corporativo para servicios de remodelación residencial en Carolina del Norte, optimizado para conversión y contacto rápido con formularios accesibles.",
      en: "Figma design and React development for a residential remodeling company in North Carolina, optimized for clarity and direct lead capture through accessible forms.",
    },
    technologies: ["React", "JavaScript", "Firebase", "Figma", "Web3Forms"],
    liveUrl: "https://pedrosremodelingnc.com/",
    media: [
      {
        src: "/images/pedros-1-showcase.webp",
        caption: { es: "Presentación Multi-dispositivo", en: "Multi-device Showcase" },
      },
      {
        src: "/images/pedros-2-desktop-hero.webp",
        caption: { es: "Desktop · Portada y Métricas", en: "Desktop · Hero & Metrics" },
      },
      {
        src: "/images/pedros-3-desktop-story.webp",
        caption: { es: "Desktop · Proyectos y Equipo", en: "Desktop · Projects & Story" },
      },
    ],
  },
  {
    id: "rrj-remodeling",
    title: "RRJ Remodeling",
    period: { es: "2024", en: "2024" },
    category: { es: "Web Corporativa · Freelance", en: "Corporate Web · Freelance" },
    description: {
      es: "Sitio web corporativo para empresa de construcción y reformas en Kentucky, diseñado para presentar su catálogo de servicios de forma visual y facilitar presupuestos directos.",
      en: "Corporate website for a construction and remodeling firm in Kentucky, crafted to showcase residential services clearly and streamline quote requests.",
    },
    technologies: ["React", "JavaScript", "Firebase", "Figma", "Web3Forms"],
    liveUrl: "https://rrjremodeling.com/",
    media: [
      {
        src: "/images/rrj-1-showcase.webp",
        caption: { es: "Presentación Tablet y Web", en: "Tablet & Web Showcase" },
      },
      {
        src: "/images/rrj-2-desktop-hero.webp",
        caption: { es: "Desktop · Portada Aérea", en: "Desktop · Aerial Hero" },
      },
      {
        src: "/images/rrj-3-desktop-financing.webp",
        caption: { es: "Desktop · Financiación y Servicios", en: "Desktop · Financing & Services" },
      },
    ],
  },
];

export const EXPERIENCE: ExperienceCompany[] = [
  {
    id: "innovatic",
    company: "Innovatic",
    location: "Barcelona, España",
    totalPeriod: { es: "feb. 2026 – abr. 2026", en: "Feb 2026 – Apr 2026" },
    skills: ["NetBox", "Python", "Infraestructura de Red"],
    roles: [
      {
        title: {
          es: "Técnico de Documentación de Redes",
          en: "Network Documentation Technician",
        },
        employmentType: { es: "Freelance", en: "Freelance" },
        period: { es: "feb. 2026 – abr. 2026", en: "Feb 2026 – Apr 2026" },
        bullets: {
          es: [
            "Documentación del inventario de infraestructura de red de Baricentro utilizando NetBox.",
            "Automatización de la extracción de datos de dispositivos y conexiones.",
            "Organización y estructuración clara de toda la documentación técnica entregada al cliente.",
          ],
          en: [
            "Documented Baricentro's network infrastructure inventory using NetBox.",
            "Automated device and connection data extraction workflows.",
            "Structured clear, client-praised technical documentation.",
          ],
        },
      },
    ],
  },
  {
    id: "elha",
    company: "Elha Laser Center",
    location: "Barcelona / Girona, España",
    totalPeriod: {
      es: "feb. 2025 – feb. 2026 · 1 año 1 mes",
      en: "Feb 2025 – Feb 2026 · 1 yr 1 mo",
    },
    skills: ["WordPress", "PHP", "JavaScript", "SQL", "Make", "SEO"],
    roles: [
      {
        title: { es: "Web Developer", en: "Web Developer" },
        employmentType: { es: "Contrato en plantilla", en: "Full-time Contract" },
        period: { es: "ago. 2025 – feb. 2026", en: "Aug 2025 – Feb 2026" },
        bullets: {
          es: [
            "Incorporación con contrato tras completar las prácticas, asumiendo el mantenimiento evolutivo de las webs en España, Francia e Italia.",
            "Integración de funcionalidades personalizadas con PHP, JavaScript y bases de datos SQL.",
            "Automatización de flujos de campañas con Make y mejora continua de SEO técnico.",
          ],
          en: [
            "Transitioned to a full-time contract after internship, owning ongoing development across Spain, France, and Italy portals.",
            "Built custom PHP & JavaScript functionality and managed SQL data.",
            "Automated marketing campaign flows with Make and improved technical SEO.",
          ],
        },
      },
      {
        title: {
          es: "Web Developer (Prácticas)",
          en: "Web Developer (Internship)",
        },
        employmentType: {
          es: "Contrato de prácticas · 6 meses",
          en: "6-Month Internship",
        },
        period: { es: "feb. 2025 – jul. 2025", en: "Feb 2025 – Jul 2025" },
        bullets: {
          es: [
            "Etapa inicial de 6 meses de prácticas participando en el diseño, maquetación y optimización de portales WordPress.",
            "Aplicación de buenas prácticas de rendimiento web, accesibilidad y soporte a campañas digitales.",
          ],
          en: [
            "6-month internship contributing to responsive layout, maintenance, and optimization of WordPress sites.",
            "Applied technical SEO best practices, web performance improvements, and digital campaign support.",
          ],
        },
      },
    ],
  },
  {
    id: "freelance",
    company: "Freelance",
    location: "Remoto",
    totalPeriod: { es: "ene. 2024 – abr. 2024", en: "Jan 2024 – Apr 2024" },
    skills: ["React", "JavaScript", "Firebase", "Figma", "Web3Forms"],
    roles: [
      {
        title: { es: "Full Stack Developer", en: "Full Stack Developer" },
        employmentType: { es: "Autónomo / Freelance", en: "Freelance" },
        period: { es: "ene. 2024 – abr. 2024", en: "Jan 2024 – Apr 2024" },
        bullets: {
          es: [
            "Diseño UI en Figma y desarrollo de sitios corporativos a medida con React y Firebase (RRJ Remodeling y Pedro's Remodeling).",
          ],
          en: [
            "UI design in Figma and custom React + Firebase websites for US remodeling clients (RRJ Remodeling & Pedro's Remodeling).",
          ],
        },
      },
    ],
  },
  {
    id: "valvi",
    company: "Valvi Supermercats",
    location: "Girona, España",
    totalPeriod: { es: "2019 – 2024", en: "2019 – 2024" },
    skills: ["Liderazgo de equipos", "Coordinación operativa"],
    roles: [
      {
        title: { es: "Asistente de Gerente", en: "Assistant Manager" },
        period: { es: "jul. 2019 – feb. 2024", en: "Jul 2019 – Feb 2024" },
        bullets: {
          es: [
            "Gestión y coordinación diaria del equipo de tienda, turnos y operativa para cumplir los objetivos comerciales.",
          ],
          en: [
            "Daily team coordination, scheduling, and store operations management to meet business targets.",
          ],
        },
      },
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "la-salle",
    institution: "La Salle Gràcia",
    degree: {
      es: "CFGS Desarrollo de Aplicaciones Web (DAW)",
      en: "Higher National Diploma in Web App Development (CFGS DAW)",
    },
    period: { es: "2026 – Actualidad", en: "2026 – Present" },
    highlight: true,
    details: {
      es: "Ciclo Formativo de Grado Superior profundizando en programación orientada a objetos con Java, bases de datos relacionales, arquitectura cliente/servidor y despliegue. Prácticas en empresa previstas el próximo año.",
      en: "Official Higher Vocational Degree focusing on Object-Oriented Programming in Java, relational databases, client/server architecture, and deployment. Company internship starting next year.",
    },
    skills: ["Java", "POO", "SQL", "HTML5 / CSS3", "Arquitectura Web"],
  },
  {
    id: "it-academy",
    institution: "IT Academy · Barcelona Activa",
    degree: {
      es: "Especialización en Programación Java",
      en: "Java Programming Specialization",
    },
    period: { es: "2025", en: "2025" },
    details: {
      es: "Formación intensiva centrada en fundamentos sólidos de Java, estructuras de datos, POO y buenas prácticas de ingeniería.",
      en: "Intensive training focused on core Java, data structures, OOP principles, and clean coding practices.",
    },
    skills: ["Java", "POO"],
  },
  {
    id: "f5-fullstack",
    institution: "Factoría F5",
    degree: {
      es: "Bootcamp Desarrollador Web Full Stack (850 h)",
      en: "Full Stack Web Developer Bootcamp (850 h)",
    },
    period: { es: "mar. 2024 – sept. 2024", en: "Mar 2024 – Sep 2024" },
    skills: ["React", "Angular", "TypeScript", "C#", "ASP.NET", "PostgreSQL"],
  },
  {
    id: "f5-frontend",
    institution: "Factoría F5",
    degree: {
      es: "Bootcamp Desarrollador Web Frontend (300 h)",
      en: "Frontend Web Developer Bootcamp (300 h)",
    },
    period: { es: "sept. 2023 – dic. 2023", en: "Sep 2023 – Dec 2023" },
    skills: ["HTML5", "CSS3", "JavaScript", "Figma", "Scrum"],
  },
  {
    id: "eoi",
    institution: "Escola Oficial d'Idiomes (EOI)",
    degree: {
      es: "Certificación Nivel Inglés B1",
      en: "English B1 Official Certification",
    },
    period: { es: "2023", en: "2023" },
  },
];

export const STACK_GROUPS: StackGroup[] = [
  {
    id: "frontend",
    title: { es: "Frontend & UI", en: "Frontend & UI" },
    items: [
      "TypeScript",
      "JavaScript (ES2024)",
      "React 19",
      "Next.js",
      "Angular",
      "Tailwind CSS",
      "HTML5 / CSS3",
      "Figma",
    ],
  },
  {
    id: "backend",
    title: { es: "Backend & Datos", en: "Backend & Data" },
    items: [
      "Python",
      "FastAPI",
      "Java",
      "C# / ASP.NET",
      "Entity Framework",
      "PostgreSQL",
      "SQL Server",
      "JWT & Swagger",
    ],
  },
  {
    id: "devops",
    title: { es: "Infraestructura & Herramientas", en: "DevOps & Tooling" },
    items: [
      "Docker & Compose",
      "AWS EC2",
      "Nginx",
      "Microsoft Azure",
      "Git & GitHub",
      "NetBox",
      "WordPress & PHP",
      "Make & Firebase",
    ],
  },
];

export const SPOKEN_LANGUAGES = {
  es: [
    { name: "Portugués", level: "Nativo" },
    { name: "Español", level: "Bilingüe · C2" },
    { name: "Catalán", level: "Avanzado · C1" },
    { name: "Inglés", level: "Intermedio · B1" },
    { name: "Francés", level: "Básico · A1" },
  ],
  en: [
    { name: "Portuguese", level: "Native" },
    { name: "Spanish", level: "Fluent · C2" },
    { name: "Catalan", level: "Advanced · C1" },
    { name: "English", level: "Intermediate · B1" },
    { name: "French", level: "Basic · A1" },
  ],
} as const;
