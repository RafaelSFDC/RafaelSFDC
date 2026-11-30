export type Locale = "pt" | "en";

export interface Translations {
  nav: {
    products: string;
    opensource: string;
    works: string;
    skills: string;
    about: string;
    contact: string;
    menuOpen: string;
    menuClose: string;
    navigation: string;
  };
  hero: {
    headlinePrefix: string;
    headlineSuffix: string;
    bio: string;
    ctaContact: string;
    ctaProjects: string;
  };
  sections: {
    products: {
      title: string;
      description: string;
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
    aboutTitle: string;
    contextTitle: string;
    problemLabel: string;
    audienceLabel: string;
    scopeTitle: string;
    architectureTitle: string;
    decisionProblemLabel: string;
    decisionSolutionLabel: string;
    capabilitiesTitle: string;
    galleryTitle: string;
    highlightsTitle: string;
    featuresTitle: string;
    challengesTitle: string;
    techStackTitle: string;
    modulesTitle: string;
    viewRepository: string;
    otherProjectsTitle: string;
    ctaTitle: string;
    ctaDescription: string;
  };
}

export const translations: Record<Locale, Translations> = {
  pt: {
    nav: {
      products: "Produtos",
      opensource: "Open-Source",
      works: "Trabalhos",
      skills: "Habilidades",
      about: "Sobre",
      contact: "Contato",
      menuOpen: "Abrir Menu",
      menuClose: "Fechar Menu",
      navigation: "Navegação",
    },
    hero: {
      headlinePrefix: "SaaS, sistemas e sites que carregam rápido e convertem",
      headlineSuffix: "_",
      bio: "Sou Rafael, desenvolvedor full-stack há 6+ anos. Construo SaaS multi-tenant, arquiteturas Edge na Cloudflare, apps desktop (Tauri/Rust) e sites de alta conversão — do MVP à escala.",
      ctaContact: "Entre em contato",
      ctaProjects: "Ver meus projetos",
    },
    sections: {
      products: {
        title: "Produtos",
        description: "Produtos digitais e plataformas SaaS de alta performance desenvolvidos do MVP à escala.",
      },
      opensource: {
        title: "Open-Source & Developer Tools",
        descriptionIntro: "Além de construir produtos comerciais, criei o ",
        descriptionEdgekit: "Edgekit",
        descriptionSuffix: " — uma suíte open-source modular de Backend-as-a-Service (BaaS) e infraestrutura serverless executada na borda global da Cloudflare com custo zero em idle.",
        bannerTitle: "Edgekit — A Nuvem Serverless na Borda",
        bannerSubtitle: "5 módulos desacoplados para substituir Firebase, Supabase, Auth0, S3, QStash e Pusher sem servidores dedicados ou custos fixos.",
        viewGithub: "Repositório no GitHub",
        highlightsTitle: "Recursos & Diferenciais",
        techTitle: "Tecnologias & Arquitetura",
      },
      works: {
        title: "Trabalhos & Clientes",
        description: "Aplicações web completas, landing pages de alta conversão e sistemas sob medida para empresas e clientes.",
        badgeClient: "Cliente",
      },
      skills: {
        title: "Habilidades Técnicas",
        description: "Stack completa de ferramentas modernas, frameworks e infraestrutura que utilizo no dia a dia.",
      },
      about: {
        title: "Sobre Mim",
        description: "Conheça mais sobre minha trajetória de 6+ anos desenvolvendo SaaS, arquiteturas Edge e aplicações sob medida.",
        whoIAmTitle: "Quem sou eu",
        whoIAmP1: "Meu nome é Rafael e sou Desenvolvedor Full-Stack com 6+ anos de experiência. Comecei pelo Front-End, criando interfaces rápidas, acessíveis e orientadas à conversão.",
        whoIAmP2: "Hoje atuo ponta a ponta: de plataformas SaaS multi-tenant com TanStack Start e React 19 a infraestrutura serverless na borda da Cloudflare (Workers, D1, R2 e Durable Objects), ferramentas open-source e aplicações desktop nativas em Tauri e Rust.",
        expertiseTitle: "Expertise & Foco",
        items: [
          {
            title: "SaaS Multi-Tenant & White-Label",
            description: "Ecossistemas completos com dashboards, billing (Stripe/PIX), automação de workflows e integração oficial com WhatsApp e IA.",
          },
          {
            title: "Arquitetura Edge & Open-Source",
            description: "Sistemas distribuídos na borda global da Cloudflare com custo mínimo em idle, BaaS modular (Edgekit) e orquestração serverless (Flowkit).",
          },
          {
            title: "Apps Desktop & Performance Web",
            description: "Aplicações nativas em Tauri 2 + Rust e sites com SEO técnico avançado, carregamento instantâneo e foco em conversão.",
          },
        ],
      },
      contact: {
        title: "Vamos Conversar?",
        subtitle: "Conte com quem já entregou 30+ projetos: SaaS, sistemas e sites que performam. Chama no email, no WhatsApp ou no LinkedIn.",
        emailLabel: "Email",
        whatsappLabel: "WhatsApp",
        whatsappAria: "Conversar com Rafael pelo WhatsApp",
      },
    },
    cards: {
      visitSite: "Visitar Site",
      details: "Detalhes",
      landingPage: "Landing Page",
      openSource: "Open-Source",
    },
    resume: {
      label: "Currículo",
      fileName: "Curriculo_Rafael_Carvalho.pdf",
      downloadPath: "/Curriculo_Rafael_Carvalho.pdf",
    },
    footer: {
      copyright: "© 2026 Rafael SFDC. Todos os direitos reservados.",
    },
    meta: {
      title: "Rafael SFDC | Desenvolvedor Full-Stack, TanStack, Cloudflare Edge & Tauri",
      description: "Portfólio de Rafael SFDC, desenvolvedor full-stack especializado em TanStack Start, React 19, Cloudflare Edge, Tauri/Rust, SEO técnico e SaaS multi-tenant.",
      jobTitle: "Desenvolvedor Full-Stack",
    },
    projectPage: {
      homeBreadcrumb: "Início",
      projectsBreadcrumb: "Projetos",
      opensourceBreadcrumb: "Open-Source",
      backToPortfolio: "Voltar ao Portfólio",
      visitSite: "Visitar Site",
      talkAboutProject: "Falar sobre este projeto",
      aboutTitle: "Sobre o Projeto",
      contextTitle: "Contexto & Problema",
      problemLabel: "Problema Resolvido",
      audienceLabel: "Público-Alvo",
      scopeTitle: "Escopo & Superfície de Engenharia",
      architectureTitle: "Arquitetura & Decisões de Engenharia",
      decisionProblemLabel: "Restrição",
      decisionSolutionLabel: "Solução",
      capabilitiesTitle: "Capacidades do Produto",
      galleryTitle: "Interface do Produto",
      highlightsTitle: "Destaques & Diferenciais",
      featuresTitle: "Principais Funcionalidades",
      challengesTitle: "Desafios Técnicos & Arquitetura",
      techStackTitle: "Stack Tecnológica",
      modulesTitle: "Módulos do Ecossistema Edgekit",
      viewRepository: "Ver Repositório no GitHub",
      otherProjectsTitle: "Explore Outros Projetos",
      ctaTitle: "Quer construir algo parecido?",
      ctaDescription: "Desenvolvo plataformas SaaS multi-tenant, arquiteturas Edge na Cloudflare e sistemas sob medida do MVP à escala.",
    },
  },
  en: {
    nav: {
      products: "Products",
      opensource: "Open-Source",
      works: "Projects",
      skills: "Skills",
      about: "About",
      contact: "Contact",
      menuOpen: "Open Menu",
      menuClose: "Close Menu",
      navigation: "Navigation",
    },
    hero: {
      headlinePrefix: "High-performance SaaS, systems & web apps built to convert",
      headlineSuffix: "_",
      bio: "I'm Rafael, a Full-Stack Developer with 6+ years of experience. I build multi-tenant SaaS, Cloudflare Edge architectures, native desktop apps (Tauri/Rust), and high-conversion web apps — from MVP to scale.",
      ctaContact: "Get in touch",
      ctaProjects: "Explore my work",
    },
    sections: {
      products: {
        title: "Products",
        description: "High-performance digital products and full-featured SaaS platforms built from zero to scale.",
      },
      opensource: {
        title: "Open-Source & Developer Tools",
        descriptionIntro: "Beyond building commercial products, I created ",
        descriptionEdgekit: "Edgekit",
        descriptionSuffix: " — a modular open-source Backend-as-a-Service (BaaS) suite engineered for Cloudflare's global edge with zero idle compute cost.",
        bannerTitle: "Edgekit — Serverless Cloud on the Edge",
        bannerSubtitle: "5 decoupled modules replacing Firebase, Supabase, Auth0, S3, QStash, and Pusher with zero dedicated servers or fixed costs.",
        viewGithub: "GitHub Repository",
        highlightsTitle: "Key Features & Architecture",
        techTitle: "Tech Stack & Protocols",
      },
      works: {
        title: "Client Projects & Systems",
        description: "Full-stack web apps, high-conversion landing pages, and bespoke software solutions built for business impact.",
        badgeClient: "Client",
      },
      skills: {
        title: "Technical Skills",
        description: "Modern full-stack technologies, frameworks, and edge infrastructure I use daily in production.",
      },
      about: {
        title: "About Me",
        description: "Get to know my journey over 6+ years designing, building, and deploying SaaS, edge systems, and native desktop tools.",
        whoIAmTitle: "Who I Am",
        whoIAmP1: "My name is Rafael, and I am a Full-Stack Developer with 6+ years of experience. My journey began in Front-End engineering, crafting fast, accessible, conversion-focused interfaces.",
        whoIAmP2: "Today I architect end-to-end systems: multi-tenant SaaS with TanStack Start and React 19, serverless Cloudflare Edge backends (Workers, D1, R2, Durable Objects), open-source developer tools, and native desktop apps built with Tauri and Rust.",
        expertiseTitle: "Core Expertise",
        items: [
          {
            title: "Multi-Tenant SaaS & White-Label",
            description: "Complex software ecosystems with real-time dashboards, billing (Stripe/PIX), workflow automation, and official WhatsApp + AI integrations.",
          },
          {
            title: "Edge Architectures & Open-Source",
            description: "Globally distributed Cloudflare Edge systems with zero idle compute cost, modular BaaS (Edgekit), and serverless orchestration (Flowkit).",
          },
          {
            title: "Native Desktop & Web Performance",
            description: "High-performance desktop apps with Tauri 2 + Rust and web platforms engineered for technical SEO, sub-second loads, and conversion.",
          },
        ],
      },
      contact: {
        title: "Let's Talk",
        subtitle: "Over 30+ delivered projects: SaaS platforms, custom software, and high-performance websites. Reach out via email, WhatsApp, or LinkedIn.",
        emailLabel: "Email",
        whatsappLabel: "WhatsApp",
        whatsappAria: "Chat with Rafael on WhatsApp",
      },
    },
    cards: {
      visitSite: "Visit Live",
      details: "Details",
      landingPage: "Landing Page",
      openSource: "Open-Source",
    },
    resume: {
      label: "Resume",
      fileName: "Rafael_Carvalho_Resume_EN.pdf",
      downloadPath: "/Rafael_Carvalho_Resume_EN.pdf",
    },
    footer: {
      copyright: "© 2026 Rafael SFDC. All rights reserved.",
    },
    meta: {
      title: "Rafael SFDC | Full-Stack Developer, TanStack, Cloudflare Edge & Tauri",
      description: "Portfolio of Rafael SFDC, full-stack engineer specialized in TanStack Start, React 19, Cloudflare Edge, Tauri/Rust, technical SEO, and multi-tenant SaaS.",
      jobTitle: "Full-Stack Developer",
    },
    projectPage: {
      homeBreadcrumb: "Home",
      projectsBreadcrumb: "Projects",
      opensourceBreadcrumb: "Open-Source",
      backToPortfolio: "Back to Portfolio",
      visitSite: "Visit Live Site",
      talkAboutProject: "Discuss this project",
      aboutTitle: "About the Project",
      contextTitle: "Problem & Context",
      problemLabel: "Problem Solved",
      audienceLabel: "Target Users",
      scopeTitle: "Engineering Scope & Footprint",
      architectureTitle: "Architecture & Engineering Decisions",
      decisionProblemLabel: "Constraint",
      decisionSolutionLabel: "Solution",
      capabilitiesTitle: "Core Capabilities",
      galleryTitle: "Product Interface",
      highlightsTitle: "Key Highlights",
      featuresTitle: "Core Features",
      challengesTitle: "Technical Challenges & Architecture",
      techStackTitle: "Tech Stack",
      modulesTitle: "Edgekit Ecosystem Modules",
      viewRepository: "View on GitHub",
      otherProjectsTitle: "Explore Other Projects",
      ctaTitle: "Want to build something similar?",
      ctaDescription: "I architect multi-tenant SaaS platforms, Cloudflare Edge backends, and custom software from MVP to scale.",
    },
  },
};
