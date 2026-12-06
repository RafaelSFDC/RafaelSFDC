export type Locale = "pt" | "en";

export interface Translations {
  nav: {
    products: string;
    diorama: string;
    opensource: string;
    advisory: string;
    about: string;
    contact: string;
    menuOpen: string;
    menuClose: string;
    navigation: string;
  };
  hero: {
    status: string;
    headlinePrefix: string;
    headlineSuffix: string;
    bio: string;
    ctaProjects: string;
    ctaResume: string;
    ctaAdvisory: string;
    copyEmail: string;
    emailCopied: string;
  };
  sections: {
    products: {
      title: string;
      description: string;
      archiveLink: string;
    };
    opensource: {
      title: string;
      descriptionIntro: string;
      descriptionEdgekit: string;
      descriptionSuffix: string;
      bannerTitle: string;
      bannerSubtitle: string;
      viewGithub: string;
      highlightsTitle: string;
      techTitle: string;
    };
    diorama: {
      title: string;
      descriptionIntro: string;
      descriptionDiorama: string;
      descriptionSuffix: string;
      bannerTitle: string;
      bannerSubtitle: string;
      visitHub: string;
      productPage: string;
      subdomainLabel: string;
      storeAvailable: string;
      comingSoon: string;
      highlightsTitle: string;
      techTitle: string;
    };
    works: {
      title: string;
      description: string;
      badgeClient: string;
    };
    skills: {
      title: string;
      description: string;
    };
    about: {
      title: string;
      description: string;
      whoIAmTitle: string;
      whoIAmP1: string;
      whoIAmP2: string;
      expertiseTitle: string;
      items: {
        title: string;
        description: string;
      }[];
    };
    contact: {
      title: string;
      subtitle: string;
      hiringTitle: string;
      hiringDescription: string;
      advisoryTitle: string;
      advisoryDescription: string;
      advisoryCta: string;
      copyEmail: string;
      emailCopied: string;
      emailLabel: string;
      whatsappLabel: string;
      whatsappAria: string;
    };
  };
  cards: {
    visitSite: string;
    details: string;
    landingPage: string;
    openSource: string;
  };
  resume: {
    label: string;
    fileName: string;
    downloadPath: string;
  };
  footer: {
    copyright: string;
    advisory: string;
    archive: string;
  };
  meta: {
    title: string;
    description: string;
    jobTitle: string;
  };
  projectPage: {
    homeBreadcrumb: string;
    projectsBreadcrumb: string;
    opensourceBreadcrumb: string;
    backToPortfolio: string;
    visitSite: string;
    talkAboutProject: string;
    executiveSummaryTitle: string;
    roleLabel: string;
    statusLabel: string;
    aboutTitle: string;
    contextTitle: string;
    problemLabel: string;
    audienceLabel: string;
    scopeTitle: string;
    scopeMetricCol: string;
    scopeValueCol: string;
    scopeDetailCol: string;
    architectureTitle: string;
    decisionProblemLabel: string;
    decisionDiscardedLabel: string;
    decisionSolutionLabel: string;
    capabilitiesTitle: string;
    galleryTitle: string;
    highlightsTitle: string;
    featuresTitle: string;
    challengesTitle: string;
    techStackTitle: string;
    modulesTitle: string;
    dioramaBreadcrumb: string;
    dioramaAppsTitle: string;
    viewRepository: string;
    otherProjectsTitle: string;
    ctaTitle: string;
    ctaDescription: string;
  };
}

export const translations: Record<Locale, Translations> = {
  pt: {
    nav: {
      products: "Projetos",
      diorama: "Diorama",
      opensource: "Open-Source",
      advisory: "Serviços",
      about: "Sobre",
      contact: "Contato",
      menuOpen: "Abrir Menu",
      menuClose: "Fechar Menu",
      navigation: "Navegação",
    },
    hero: {
      status: "Disponível para vagas Full-Stack remotas e auditorias SaaS · Brasil (UTC-3)",
      headlinePrefix: "Engenheiro Full-Stack para aplicações Edge e de alta performance",
      headlineSuffix: "",
      bio: "Há 6+ anos projetando SaaS multi-tenant na Cloudflare Edge, apps desktop (Tauri/Rust) e arquiteturas web com foco em Core Web Vitals e SEO técnico.",
      ctaProjects: "Ver Projetos",
      ctaResume: "Baixar Currículo (PDF)",
      ctaAdvisory: "Serviços & Auditorias",
      copyEmail: "Copiar E-mail",
      emailCopied: "E-mail copiado!",
    },
    sections: {
      products: {
        title: "Sistemas em Destaque",
        description:
          "Plataformas SaaS multi-tenant projetadas ponta a ponta em produção — arquitetura de dados, isolamento por tenant, filas na borda e automação.",
        archiveLink: "Ver entregas de clientes e arquivo completo",
      },
      opensource: {
        title: "Open-Source — Ecossistema Edgekit",
        descriptionIntro: "Além de produtos comerciais, projetei o ",
        descriptionEdgekit: "Edgekit",
        descriptionSuffix:
          " — uma suíte modular de 5 pacotes open-source de Backend-as-a-Service (BaaS) na borda global da Cloudflare com custo zero em idle.",
        bannerTitle: "Edgekit — BaaS Modular na Cloudflare Edge",
        bannerSubtitle:
          "5 módulos desacoplados (Platform, Auth, Storage, Queue e Events) com D1 SQLite, WebAuthn/Passkeys, R2 zero-egress e WebSocket Hibernation.",
        viewGithub: "Repositório no GitHub",
        highlightsTitle: "Recursos & Protocolos",
        techTitle: "Tecnologias & Arquitetura",
      },
      diorama: {
        title: "Apps Desktop — Família Diorama",
        descriptionIntro: "Para Windows 10 e 11, desenvolvi o ecossistema ",
        descriptionDiorama: "Diorama",
        descriptionSuffix:
          " — uma família de 5 aplicativos nativos, local-first e sem telemetria em Tauri 2 + Rust, publicados na Microsoft Store.",
        bannerTitle: "Diorama — Suíte Nativa para Windows (Tauri 2 + Rust)",
        bannerSubtitle:
          "5 aplicativos focados (Gallery, Updater, Rig, Care e Desktop) com privacidade 100% local, zero anúncios e distribuição oficial pela Microsoft Store.",
        visitHub: "Visitar Subdomínio",
        productPage: "Página do Produto",
        subdomainLabel: "diorama.rafaelsfcarvalho.com",
        storeAvailable: "Microsoft Store",
        comingSoon: "Em breve",
        highlightsTitle: "Principais Recursos",
        techTitle: "Stack & Arquitetura Nativa",
      },
      works: {
        title: "Entregas de Clientes",
        description:
          "Sistemas web, catálogos comerciais e portais institucionais entregues com foco em aquisição orgânica e geração de leads.",
        badgeClient: "Cliente",
      },
      skills: {
        title: "Domínios de Engenharia",
        description:
          "Stack de produção organizada por responsabilidade arquitetural: frontend, borda distribuída, bancos e qualidade automatizada.",
      },
      about: {
        title: "Trajetória & Operação",
        description:
          "Atuação ponta a ponta como Engenheiro Full-Stack com foco em sistemas multi-tenant, Cloudflare Edge e performance web.",
        whoIAmTitle: "Atuação & Ownership",
        whoIAmP1:
          "Trabalho há 6+ anos construindo software web, começando por interfaces acessíveis e SEO técnico e evoluindo para arquitetura completa de dados, autenticação, billing e infraestrutura distribuída.",
        whoIAmP2:
          "Baseado no Rio de Janeiro (UTC-3), atuo em sobreposição diária com fusos da América do Norte (EST/PST) e Europa, pronto para contratos remotos B2B/EOR ou auditorias técnicas de escopo fechado.",
        expertiseTitle: "Pilares Técnicos",
        items: [
          {
            title: "SaaS Multi-Tenant & Ownership 0→1",
            description:
              "Modelagem relacional, isolamento estrito por workspace, RBAC granular, billing (Stripe/Mercado Pago Split/PIX) e suítes Vitest + Playwright.",
          },
          {
            title: "Cloudflare Edge & BaaS Open-Source",
            description:
              "Workers, D1 SQLite, R2 e Durable Objects com orçamentos explícitos de SQL, WebSocket Hibernation e módulos desacoplados no Edgekit.",
          },
          {
            title: "Performance Web, SEO Técnico & Tauri/Rust",
            description:
              "Otimização de Core Web Vitals (LCP, INP, CLS), renderização estática/híbrida e aplicações desktop nativas em Tauri 2 + Rust.",
          },
        ],
      },
      contact: {
        title: "Próximo Passo",
        subtitle:
          "Escolha a trilha adequada ao seu contexto ou fale diretamente por e-mail e WhatsApp.",
        hiringTitle: "Times de Produto & Vagas Remotas",
        hiringDescription:
          "Buscando um engenheiro Full-Stack com autonomia da modelagem D1/SQL até a borda e o frontend? Contrato B2B/PJ ou EOR (UTC-3).",
        advisoryTitle: "Serviços & Auditorias",
        advisoryDescription:
          "Precisa destravar Core Web Vitals, gargalos na Cloudflare Edge ou arquitetura de SEO técnico? Diagnósticos de 90 min e sprints fechados.",
        advisoryCta: "Ver Formatos de Serviço",
        copyEmail: "Copiar e-mail",
        emailCopied: "Copiado!",
        emailLabel: "Email Direto",
        whatsappLabel: "WhatsApp",
        whatsappAria: "Conversar com Rafael pelo WhatsApp",
      },
    },
    cards: {
      visitSite: "Acessar site",
      details: "Ver Detalhes",
      landingPage: "Site",
      openSource: "Open-Source",
    },
    resume: {
      label: "Currículo",
      fileName: "Curriculo_Rafael_Carvalho.pdf",
      downloadPath: "/Curriculo_Rafael_Carvalho.pdf",
    },
    footer: {
      copyright: "© 2026 Rafael SFDC. Construído em Astro SSG na Cloudflare Edge.",
      advisory: "Serviços",
      archive: "Arquivo",
    },
    meta: {
      title: "Rafael SFDC | Engenheiro Full-Stack, Cloudflare Edge, SaaS & Tauri",
      description:
        "Engenheiro Full-Stack especializado em TanStack Start, React 19, TypeScript, Cloudflare Edge (Workers, D1, R2, Durable Objects), Tauri/Rust e SEO técnico.",
      jobTitle: "Full-Stack & Edge Systems Engineer",
    },
    projectPage: {
      homeBreadcrumb: "Início",
      projectsBreadcrumb: "Projetos",
      opensourceBreadcrumb: "Open-Source",
      backToPortfolio: "Voltar ao Portfólio",
      visitSite: "Acessar site",
      talkAboutProject: "Falar sobre arquitetura similar",
      executiveSummaryTitle: "Resumo Arquitetural Executivo",
      roleLabel: "Papel & Autoria",
      statusLabel: "Status Operacional",
      aboutTitle: "Sobre o Projeto",
      contextTitle: "Contexto & Restrições",
      problemLabel: "Problema Resolvido",
      audienceLabel: "Público & Escala",
      scopeTitle: "Escopo & Métricas Verificáveis",
      scopeMetricCol: "Dimensão",
      scopeValueCol: "Métrica / Volume",
      scopeDetailCol: "Evidência / Detalhe",
      architectureTitle: "Arquitetura & Trade-offs de Engenharia",
      decisionProblemLabel: "Restrição",
      decisionDiscardedLabel: "Alternativa Descartada",
      decisionSolutionLabel: "Decisão & Solução",
      capabilitiesTitle: "Capacidades do Sistema",
      galleryTitle: "Interface do Produto",
      highlightsTitle: "Destaques & Protocolos",
      featuresTitle: "Principais Funcionalidades",
      challengesTitle: "Desafios Técnicos & Arquitetura",
      techStackTitle: "Stack Tecnológica",
      modulesTitle: "Módulos do Ecossistema Edgekit",
      dioramaBreadcrumb: "Diorama",
      dioramaAppsTitle: "Aplicativos da Família Diorama",
      viewRepository: "Ver Repositório no GitHub",
      otherProjectsTitle: "Explore Outros Projetos",
      ctaTitle: "Precisa dessa arquitetura no seu produto?",
      ctaDescription:
        "Projeto plataformas SaaS multi-tenant, backends na Cloudflare Edge e otimizações de performance do zero à produção.",
    },
  },
  en: {
    nav: {
      products: "Projects",
      diorama: "Diorama",
      opensource: "Open-Source",
      advisory: "Advisory",
      about: "About",
      contact: "Contact",
      menuOpen: "Open Menu",
      menuClose: "Close Menu",
      navigation: "Navigation",
    },
    hero: {
      status: "Open to remote Full-Stack roles (US/EU) & select SaaS audits · Brazil (UTC-3)",
      headlinePrefix: "Full-Stack Engineer building Edge and high-performance apps",
      headlineSuffix: "",
      bio: "6+ years shipping web and desktop (Tauri/Rust) products on Cloudflare Edge — owning SQL schema, Core Web Vitals, and technical SEO. Daily overlap with US time zones.",
      ctaProjects: "Read Case Studies",
      ctaResume: "Download ATS Resume",
      ctaAdvisory: "Advisory & Audits",
      copyEmail: "Copy Email",
      emailCopied: "Email copied!",
    },
    sections: {
      products: {
        title: "Featured Systems",
        description:
          "Production multi-tenant SaaS platforms architected end-to-end — from schema isolation and Durable Object coordination to billing and edge caching.",
        archiveLink: "View client work & full project archive",
      },
      opensource: {
        title: "Open-Source — Edgekit Ecosystem",
        descriptionIntro: "Beyond commercial SaaS, I engineered ",
        descriptionEdgekit: "Edgekit",
        descriptionSuffix:
          " — a modular 5-package open-source Backend-as-a-Service (BaaS) suite running on Cloudflare's global edge with zero idle compute cost.",
        bannerTitle: "Edgekit — Modular Serverless Cloud on the Edge",
        bannerSubtitle:
          "5 decoupled modules (Platform, Auth, Storage, Queue, Events) built with D1 SQLite, WebAuthn/Passkeys, zero-egress R2, and WebSocket Hibernation.",
        viewGithub: "GitHub Repository",
        highlightsTitle: "Key Features & Protocols",
        techTitle: "Tech Stack & Architecture",
      },
      diorama: {
        title: "Desktop Apps — Diorama Ecosystem",
        descriptionIntro: "For Windows 10 and 11, I built the ",
        descriptionDiorama: "Diorama",
        descriptionSuffix:
          " ecosystem — a family of 5 native, local-first desktop apps powered by Tauri 2 + Rust with zero telemetry and Microsoft Store distribution.",
        bannerTitle: "Diorama — Native Windows Desktop Suite (Tauri 2 + Rust)",
        bannerSubtitle:
          "5 focused apps (Gallery, Updater, Rig, Care, Desktop) engineered for 100% local privacy, zero ads, and official Microsoft Store delivery.",
        visitHub: "Visit Subdomain",
        productPage: "Product Page",
        subdomainLabel: "diorama.rafaelsfcarvalho.com",
        storeAvailable: "Microsoft Store",
        comingSoon: "Coming soon",
        highlightsTitle: "Key Highlights",
        techTitle: "Native Stack & Architecture",
      },
      works: {
        title: "Selected Client Work",
        description:
          "Commercial web portals, lead-generation catalogs, and corporate websites built for local SEO and conversion.",
        badgeClient: "Client",
      },
      skills: {
        title: "Engineering Domains",
        description:
          "Production stack grouped by architectural ownership: frontend systems, distributed edge, databases, and automated verification.",
      },
      about: {
        title: "Track Record & Operations",
        description:
          "End-to-end Full-Stack engineering focused on multi-tenant SaaS, Cloudflare Edge systems, and measurable web performance.",
        whoIAmTitle: "Engineering Ownership",
        whoIAmP1:
          "Over the past 6+ years I have progressed from conversion-focused front-end and technical SEO into owning full production architectures — relational schemas, RBAC, billing webhooks, and globally distributed edge runtimes.",
        whoIAmP2:
          "Based in Rio de Janeiro, Brazil (UTC-3), with daily working-hours overlap across US Eastern (EST) and Pacific (PST) as well as European teams. Ready for B2B contractor or global payroll (EOR) engagements.",
        expertiseTitle: "Core Pillars",
        items: [
          {
            title: "Multi-Tenant SaaS (0→1 Ownership)",
            description:
              "Workspace isolation, 3-tier RBAC, Stripe & Mercado Pago split billing, deterministic automations, and Vitest + Playwright guardrails.",
          },
          {
            title: "Cloudflare Edge & Open-Source BaaS",
            description:
              "Workers, D1 SQLite, R2, and hibernatable Durable Objects with executable SQL query budgets and modular Edgekit tooling.",
          },
          {
            title: "Web Performance, Technical SEO & Tauri/Rust",
            description:
              "Core Web Vitals (LCP, INP, CLS), bilingual static/hybrid SSR architectures, and native desktop applications built with Tauri 2 + Rust.",
          },
        ],
      },
      contact: {
        title: "Next Steps",
        subtitle:
          "Choose the track that fits your team, or reach out directly via email or WhatsApp.",
        hiringTitle: "Product Teams & Remote Roles",
        hiringDescription:
          "Hiring a Full-Stack engineer to own architecture from SQL schema to edge runtime and React UI? Ready for B2B contractor / EOR (UTC-3).",
        advisoryTitle: "SaaS Advisory & Audits",
        advisoryDescription:
          "Need to fix Core Web Vitals, Cloudflare Edge bottlenecks, or bilingual technical SEO? 90-minute diagnostics and fixed-scope implementation sprints.",
        advisoryCta: "View Advisory Formats",
        copyEmail: "Copy email",
        emailCopied: "Copied!",
        emailLabel: "Direct Email",
        whatsappLabel: "WhatsApp",
        whatsappAria: "Chat with Rafael on WhatsApp",
      },
    },
    cards: {
      visitSite: "Visit Live",
      details: "Case Study",
      landingPage: "Website",
      openSource: "Open-Source",
    },
    resume: {
      label: "Resume",
      fileName: "Rafael_Carvalho_Resume_EN.pdf",
      downloadPath: "/Rafael_Carvalho_Resume_EN.pdf",
    },
    footer: {
      copyright: "© 2026 Rafael SFDC. Static Astro SSG on Cloudflare Edge.",
      advisory: "Advisory",
      archive: "Archive",
    },
    meta: {
      title: "Rafael SFDC | Full-Stack & Edge Systems Engineer (Cloudflare, React, Rust)",
      description:
        "Full-Stack & Edge Systems Engineer specializing in TanStack Start, React 19, TypeScript, Cloudflare Edge (Workers, D1, R2, Durable Objects), Tauri/Rust, and technical SEO.",
      jobTitle: "Full-Stack & Edge Systems Engineer",
    },
    projectPage: {
      homeBreadcrumb: "Home",
      projectsBreadcrumb: "Projects",
      opensourceBreadcrumb: "Open-Source",
      backToPortfolio: "Back to Portfolio",
      visitSite: "Visit Live",
      talkAboutProject: "Discuss similar architecture",
      executiveSummaryTitle: "Executive Architecture Summary",
      roleLabel: "Role & Ownership",
      statusLabel: "Operational Status",
      aboutTitle: "About the Project",
      contextTitle: "Context & Constraints",
      problemLabel: "Problem Solved",
      audienceLabel: "Audience & Scale",
      scopeTitle: "Verified Engineering Footprint",
      scopeMetricCol: "Dimension",
      scopeValueCol: "Metric / Footprint",
      scopeDetailCol: "Verification / Detail",
      architectureTitle: "Architecture & Engineering Trade-offs",
      decisionProblemLabel: "Constraint",
      decisionDiscardedLabel: "Discarded Alternative",
      decisionSolutionLabel: "Decision & Solution",
      capabilitiesTitle: "System Capabilities",
      galleryTitle: "Product Interface",
      highlightsTitle: "Key Features & Protocols",
      featuresTitle: "Core Features",
      challengesTitle: "Technical Challenges & Architecture",
      techStackTitle: "Tech Stack",
      modulesTitle: "Edgekit Ecosystem Modules",
      dioramaBreadcrumb: "Diorama",
      dioramaAppsTitle: "Diorama Family Applications",
      viewRepository: "View on GitHub",
      otherProjectsTitle: "Explore Other Case Studies",
      ctaTitle: "Need a similar edge architecture?",
      ctaDescription:
        "I architect multi-tenant SaaS platforms, Cloudflare Edge backends, and high-speed web products from zero to production.",
    },
  },
};
