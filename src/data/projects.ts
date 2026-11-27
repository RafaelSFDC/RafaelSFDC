import type { ProjectDetails } from "@/types/project";
import type { Locale } from "@/i18n/translations";

export const projectsPt: ProjectDetails[] = [
  {
    id: "kataly",
    type: "saas",
    title: "Kataly",
    tagline: "O Sistema Operacional Multi-Workspace para Negócios Digitais",
    description:
      "Plataforma SaaS all-in-one multi-tenant com 4 verticais de negócio, storefronts por workspace, CRM, automação de workflows e integração oficial com WhatsApp e IA.",
    longDescription:
      "Kataly é uma plataforma SaaS all-in-one multi-workspace projetada para pequenos negócios e microempreendedores brasileiros (e-commerce, restaurantes, serviços profissionais e imobiliárias). O sistema permite criar storefronts profissionais em minutos com o Page Builder Puck, gerenciar vendas com checkout transparente (Mercado Pago Pix/cartão e Stripe), automatizar processos com editor de workflows em nós (XY Flow) e engajar clientes com atendimento automatizado 24/7 via WhatsApp Cloud API oficial da Meta integrado ao Gemini. Construído com arquitetura serverless moderna em TanStack Start, React 19, Drizzle ORM e Cloudflare Edge (Workers, D1, R2 e Durable Objects).",
    image: "/optimized-app.webp",
    images: [
      "/optimized-app.webp",
      "/kataly-dashboard.webp",
      "/kataly-page-builder.webp",
      "/kataly-personalize.webp",
    ],
    status: "public",
    technologies: [
      { name: "TanStack Start" },
      { name: "React 19" },
      { name: "Cloudflare D1 & R2" },
      { name: "Durable Objects" },
      { name: "Drizzle ORM" },
      { name: "Better Auth" },
      { name: "WhatsApp Cloud API" },
      { name: "Google Gemini AI" },
      { name: "Tailwind CSS v4" },
      { name: "Mercado Pago & Stripe" },
    ],
    demoUrl: "https://kataly.com.br",
    features: [
      "Arquitetura SaaS Multi-Workspace com isolamento por tenant e equipes",
      "4 Verticais integradas: E-commerce, Restaurantes (PDV/KDS), Serviços (Agenda/OS) e Imobiliária",
      "Sub-sites e storefronts públicos independentes por workspace (/loja, /restaurante, /servicos, /imobiliaria)",
      "WhatsApp Cloud API oficial (Meta) com inbox compartilhado, templates e auto-resposta com IA (Gemini 24/7)",
      "Page Builder drag-and-drop proprietário (Puck CMS) com IA para customização visual",
      "Automação de workflows visuais baseada em nós via XY Flow com histórico de execuções",
      "CRM completo com funil de vendas (Kanban de negócios e leads), clientes e tarefas",
      "Checkout transparente direto na conta do vendedor com Mercado Pago (PIX instantâneo) e Stripe",
      "Módulos de gestão de despesas, fornecedores, faturas públicas e integração com Bling ERP e SuperFrete",
    ],
    results: [
      { label: "Verticais integradas", value: "4" },
      { label: "Rotas & Módulos", value: "120+" },
      { label: "WhatsApp & IA", value: "Meta Cloud API" },
      { label: "Infraestrutura", value: "Cloudflare Edge" },
    ],
    highlights: [
      {
        title: "WhatsApp Oficial & IA Nativa",
        description: "Meta Cloud API oficial integrada com caixa de entrada unificada multi-workspace, templates e agente Gemini 24/7.",
        icon: "brain",
      },
      {
        title: "4 Verticais num Só Produto",
        description: "Lojas virtuais, delivery/restaurantes com PDV/KDS, serviços com agenda/OS e imobiliárias em uma só plataforma.",
        icon: "layers",
      },
      {
        title: "Edge & Local-First Stack",
        description: "Alta velocidade com TanStack Start, React 19, Drizzle ORM, D1 SQLite e Durable Objects para tempo real.",
        icon: "zap",
      },
    ],
    challenges: [
      "Arquitetura multi-tenant com isolamento estrito de workspaces em SQLite distribuído (Cloudflare D1)",
      "Integração bidirecional em tempo real com WhatsApp Cloud API oficial da Meta e suporte a templates",
      "Orquestração de múltiplos subsistemas verticais (PDV, KDS, Agendamento e Imóveis) num core unificado",
      "Motor de automação de workflows com interface gráfica baseada em nós via XY Flow",
    ],
    year: 2026,
    category: "SaaS / Ecossistema de Negócios",
  },
  {
    id: "cadenty",
    type: "saas",
    title: "Cadenty",
    tagline: "Gestão de projetos que sua equipe usa e seu cliente aprova no WhatsApp",
    description:
      "Plataforma SaaS B2B de gestão de projetos com 6 visões sincronizadas, briefings públicos, automações com IA sob revisão humana, aprovações em 1 clique no WhatsApp Oficial da Meta e preço fixo em Reais.",
    longDescription:
      "Cadenty é uma plataforma SaaS em produção voltada para agências, escritórios e empresas de serviços que precisam organizar demandas, prazos e entregas sem planilhas paralelas nem retrabalho. Estruturada em 5 áreas fixas e 6 visões sincronizadas no mesmo projeto (Lista, Quadro Kanban com limite de WIP, Calendário, Cronograma Gantt com dependências anti-ciclo, Painel de métricas e Arquivos), conta com aprovações formais em 1 clique pelo WhatsApp Oficial da Meta (sem login do cliente e com trava de conclusão), formulários públicos de briefing que viram tarefas, regras de automação, assistente de IA opt-in com confirmação humana, webhooks/API REST e preço fixo em Reais por equipe com NF-e e clientes gratuitos.",
    image: "/cadenty-home.webp",
    images: ["/cadenty-home.webp", "/cadenty-features.webp", "/cadenty-pricing.webp"],
    status: "demo-only",
    technologies: [
      { name: "TanStack Start" },
      { name: "React 19" },
      { name: "Cloudflare D1 & R2" },
      { name: "Durable Objects" },
      { name: "Drizzle ORM" },
      { name: "Meta WhatsApp Cloud API" },
      { name: "Better Auth" },
      { name: "Tailwind CSS v4" },
      { name: "Stripe Billing" },
    ],
    demoUrl: "https://cadenty.app/",
    features: [
      "Aprovações de clientes em 1 clique via WhatsApp Oficial (Meta Cloud API) sem criar conta, com registro auditável e trava de conclusão",
      "6 visões sincronizadas em tempo real: Lista, Quadro Kanban (com WIP), Calendário, Cronograma Gantt com dependências, Painel e Arquivos",
      "Formulários públicos de briefing compartilháveis por projeto que convertem respostas direto na coluna certa do Kanban",
      "Adoção no 1º dia com workspace pré-configurado em 5 áreas fixas (Início, Minhas Tarefas, Caixa de Entrada, Projetos, Equipes)",
      "Regras de automação por etapa, prazo ou aprovação e assistente de IA opt-in sob revisão humana (sem treino em dados do cliente)",
      "Preço fixo em Reais por equipe (com NF-e, sem IOF), clientes e leitores sempre a R$ 0 e membro extra unitário",
      "Controle de horas, campos customizados por projeto, boletins de status e privacidade granular por equipe",
      "Portabilidade completa com importação CSV pré-validada, exportação CSV/JSON, API REST e webhooks de saída (n8n, Make, Zapier)",
    ],
    results: [
      { label: "Visões Sincronizadas", value: "6 Modos" },
      { label: "Aprovação Cliente", value: "1 Clique (WhatsApp)" },
      { label: "Clientes & Leitores", value: "R$ 0 (Ilimitado)" },
      { label: "Infraestrutura", value: "Cloudflare Edge" },
    ],
    highlights: [
      {
        title: "Aprovação no WhatsApp sem Login",
        description:
          "Envie entregas pela Meta Cloud API oficial e grave o aceite formal com data, versão e trava de conclusão direto na tarefa.",
        icon: "zap",
      },
      {
        title: "6 Visões Sempre Sincronizadas",
        description:
          "Lista, Kanban, Calendário, Cronograma Gantt, Painel e Arquivos sobre a mesma base com atualização instantânea.",
        icon: "layers",
      },
      {
        title: "Regras Diretas e IA sob Revisão",
        description:
          "Automações por etapa ou prazo e assistente de IA opt-in que resume projetos e sugere subtarefas apenas após confirmação.",
        icon: "users",
      },
    ],
    challenges: [
      "Integração bidirecional com WhatsApp Oficial (Meta Cloud API / WABA) para aprovações em 1 clique com trilha de auditoria",
      "Sincronização instantânea entre 6 visões de projeto (incluindo Gantt com detecção anti-ciclo) sobre Cloudflare D1",
      "Arquitetura multi-tenant com isolamento estrito por workspace, RBAC granular e governança LGPD",
      "Motor de automações e formulários públicos de briefing com conversão direta e portabilidade CSV/JSON/Webhooks",
    ],
    year: 2026,
    category: "SaaS / Gestão de Projetos & Aprovações",
  },
  {
    id: "reroll",
    type: "saas",
    title: "Reroll",
    tagline: "Sua estante pessoal de animes, mangás, séries, livros e games",
    description:
      "Plataforma completa de catálogo e comunidade com estante pessoal, controle de progresso, feed colaborativo e chat em tempo real.",
    longDescription:
      "Reroll é uma plataforma de catálogo e comunidade estilo Discord e MyAnimeList, permitindo aos usuários organizarem animes, mangás, manhwas, séries, filmes, livros e games em um só lugar. O sistema conta com acompanhamento dinâmico de progresso (capítulos e episódios), notas, status, tier lists interativas (drag-and-drop), feed de atualizações por servidor e canais de texto e voz com chat em tempo real via Cloudflare Durable Objects e WebRTC. Construído com TanStack Start, React 19, Drizzle ORM, Better Auth e Cloudflare Workers (D1, R2 e Durable Objects).",
    image: "/reroll-home.webp",
    images: ["/reroll-home.webp", "/reroll-features.webp", "/reroll-signin.webp"],
    status: "public",
    technologies: [
      { name: "TanStack Start" },
      { name: "React 19" },
      { name: "Cloudflare D1 & R2" },
      { name: "Durable Objects" },
      { name: "Drizzle ORM" },
      { name: "Better Auth" },
      { name: "Tailwind CSS v4" },
      { name: "WebRTC" },
    ],
    demoUrl: "https://reroll.rafaelsfcarvalho.workers.dev/",
    features: [
      "Catálogo completo para 10+ tipos de mídias (animes, mangás, séries, livros, games)",
      "Acompanhamento ágil de progresso com barra de status e atalhos rápidos",
      "Workspaces e servidores estilo Discord com feed de atividades em tempo real",
      "Chat em tempo real com canais, threads e mensagens via Durable Objects",
      "Chamadas de voz P2P em malha WebRTC sem necessidade de servidor de mídia dedicado",
      "Tier List interativa drag-and-drop e métricas de consumo de mídia",
      "Autenticação moderna com Better Auth e uploads com Cloudflare R2",
    ],
    results: [
      { label: "Tipos de mídia", value: "10+" },
      { label: "Tempo Real", value: "Durable Objects" },
      { label: "Chamadas", value: "WebRTC P2P" },
      { label: "Infraestrutura", value: "Cloudflare Edge" },
    ],
    highlights: [
      {
        title: "Estante Pessoal & Social",
        description: "Controle individual detalhado de consumo integrado ao feed compartilhado do servidor com amigos.",
        icon: "layers",
      },
      {
        title: "Edge Realtime",
        description: "Comunicação instantânea e persistente através de WebSockets com Cloudflare Durable Objects e banco D1.",
        icon: "zap",
      },
      {
        title: "Comunidade Estilo Discord",
        description: "Servidores compartilhados com canais temáticos, cargos, reações e chamadas de voz P2P.",
        icon: "users",
      },
    ],
    challenges: [
      "Arquitetura serverless edge com Durable Objects para gerenciar conexões WebSocket",
      "Implementação de malha WebRTC mesh direta para chamadas de áudio entre membros",
      "Modelagem e sincronização relacional no Cloudflare D1 com Drizzle ORM",
      "Renderização SSR reativa com TanStack Start e React 19",
    ],
    year: 2026,
    category: "SaaS / Plataforma Social",
  },
];

export const projectsEn: ProjectDetails[] = [
  {
    id: "kataly",
    type: "saas",
    title: "Kataly",
    tagline: "The Multi-Workspace Operating System for Digital Businesses",
    description:
      "All-in-one multi-tenant SaaS platform featuring 4 business verticals, independent storefronts, visual workflow automation, CRM, and official Meta WhatsApp Cloud API.",
    longDescription:
      "Kataly is an all-in-one multi-tenant SaaS operating system tailored for SMBs and digital entrepreneurs (e-commerce, restaurants, professional services, and real estate). Allows instant creation of customized storefronts via Puck CMS page builder, online sales with seamless transparent checkout (Mercado Pago & Stripe), workflow automation using node-based XY Flow, and 24/7 AI-powered customer support via Meta's official WhatsApp Cloud API integrated with Google Gemini. Engineered with TanStack Start, React 19, Drizzle ORM, and Cloudflare Edge.",
    image: "/optimized-app.webp",
    images: [
      "/optimized-app.webp",
      "/kataly-dashboard.webp",
      "/kataly-page-builder.webp",
      "/kataly-personalize.webp",
    ],
    status: "public",
    technologies: [
      { name: "TanStack Start" },
      { name: "React 19" },
      { name: "Cloudflare D1 & R2" },
      { name: "Durable Objects" },
      { name: "Drizzle ORM" },
      { name: "Better Auth" },
      { name: "WhatsApp Cloud API" },
      { name: "Google Gemini AI" },
      { name: "Tailwind CSS v4" },
      { name: "Mercado Pago & Stripe" },
    ],
    demoUrl: "https://kataly.com.br",
    features: [
      "Multi-workspace SaaS architecture with strict tenant isolation and team roles",
      "4 integrated verticals: E-commerce, Restaurants (POS/KDS), Services (Scheduling), and Real Estate",
      "Independent public sub-storefronts per workspace (/store, /restaurant, /services, /real-estate)",
      "Official Meta WhatsApp Cloud API with shared team inbox, templates, and 24/7 Gemini AI replies",
      "Proprietary drag-and-drop page builder (Puck CMS) with AI visual customization",
      "Visual node-based workflow automation engine via XY Flow with execution logs",
      "Full CRM suite featuring sales pipelines (Kanban deals/leads), customer profiles, and tasks",
      "Transparent direct seller checkout with Mercado Pago instant PIX and Stripe cards",
      "Expense management, supplier tracking, public invoices, and Bling ERP & shipping integrations",
    ],
    results: [
      { label: "Verticals", value: "4" },
      { label: "Routes & Modules", value: "120+" },
      { label: "WhatsApp & AI", value: "Meta Cloud API" },
      { label: "Infrastructure", value: "Cloudflare Edge" },
    ],
    highlights: [
      {
        title: "Official WhatsApp & Native AI",
        description: "Integrated Meta Cloud API with unified multi-workspace inbox, message templates, and Gemini AI agent.",
        icon: "brain",
      },
      {
        title: "4 Verticals in One Product",
        description: "E-commerce, restaurant POS/KDS, service appointments, and real estate listings under a single platform.",
        icon: "layers",
      },
      {
        title: "Edge & Local-First Stack",
        description: "High-throughput architecture built with TanStack Start, React 19, Drizzle ORM, D1 SQLite, and Durable Objects.",
        icon: "zap",
      },
    ],
    challenges: [
      "Multi-tenant isolation across distributed edge SQLite databases (Cloudflare D1)",
      "Bidirectional real-time webhooks with Meta's official WhatsApp Cloud API",
      "Orchestrating diverse vertical workflows (POS, KDS, appointments) into a coherent core",
      "Building a performant node-based visual workflow automation engine with XY Flow",
    ],
    year: 2026,
    category: "SaaS / Business Operating System",
  },
  {
    id: "cadenty",
    type: "saas",
    title: "Cadenty",
    tagline: "Project management your team actually uses and clients approve on WhatsApp",
    description:
      "B2B project management SaaS platform with 6 synchronized views, public intake forms, human-reviewed AI automations, 1-click approvals via Official Meta WhatsApp API, and fixed team pricing.",
    longDescription:
      "Cadenty is a production SaaS platform built for agencies, studios, and service businesses to organize tasks, deadlines, and client deliverables without parallel spreadsheets or rework. Structured around 5 fixed workspace areas and 6 synchronized project views (List, Kanban Board with WIP limits, Calendar, Gantt Timeline with anti-cycle dependencies, Metrics Dashboard, and Files), it features 1-click formal client approvals via Official Meta WhatsApp (no client login required and completion locks), public briefing forms that convert straight into tasks, automation rules, an opt-in AI assistant with human confirmation, REST API/webhooks, and fixed BRL team pricing with free clients and viewers.",
    image: "/cadenty-home.webp",
    images: ["/cadenty-home.webp", "/cadenty-features.webp", "/cadenty-pricing.webp"],
    status: "demo-only",
    technologies: [
      { name: "TanStack Start" },
      { name: "React 19" },
      { name: "Cloudflare D1 & R2" },
      { name: "Durable Objects" },
      { name: "Drizzle ORM" },
      { name: "Meta WhatsApp Cloud API" },
      { name: "Better Auth" },
      { name: "Tailwind CSS v4" },
      { name: "Stripe Billing" },
    ],
    demoUrl: "https://cadenty.app/",
    features: [
      "1-click client approvals via Official WhatsApp (Meta Cloud API) without client login, with audit trail and completion lock",
      "6 synchronized views on a single source of truth: List, Kanban (with WIP limits), Calendar, Gantt Timeline with dependencies, Dashboard, and Files",
      "Public shareable briefing forms per project that convert submissions directly into the target Kanban column",
      "Day-1 adoption with pre-configured workspace across 5 fixed areas (Home, My Tasks, Inbox, Projects, Teams)",
      "Rule-based automations by stage, deadline, or approval plus opt-in AI assistant under human review (zero training on customer data)",
      "Fixed BRL team pricing (with NF-e), clients and read-only viewers always free, and per-seat extra member add-ons",
      "Time tracking, custom fields per project, status bulletins, and granular team privacy controls",
      "Full data portability with validated CSV import, CSV/JSON export, REST API, and outbound webhooks (n8n, Make, Zapier)",
    ],
    results: [
      { label: "Synchronized Views", value: "6 Modes" },
      { label: "Client Approval", value: "1-Click WhatsApp" },
      { label: "Clients & Viewers", value: "Free (Unlimited)" },
      { label: "Infrastructure", value: "Cloudflare Edge" },
    ],
    highlights: [
      {
        title: "Login-Free WhatsApp Approvals",
        description:
          "Send deliverables via Official Meta Cloud API and record formal acceptance with timestamp, version, and completion lock directly on the task.",
        icon: "zap",
      },
      {
        title: "6 Always-Synced Project Views",
        description:
          "List, Kanban, Calendar, Gantt Timeline, Metrics Dashboard, and Files sharing the exact same state in real time.",
        icon: "layers",
      },
      {
        title: "Direct Rules & Human-Reviewed AI",
        description:
          "Stage and deadline automations paired with an opt-in AI assistant that summarizes projects and suggests subtasks only after confirmation.",
        icon: "users",
      },
    ],
    challenges: [
      "Bidirectional Official WhatsApp (Meta Cloud API / WABA) integration for 1-click approvals with audit trail",
      "Real-time synchronization across 6 project views (including Gantt with anti-cycle dependency checks) on Cloudflare D1",
      "Multi-tenant architecture with strict workspace isolation, granular RBAC, and LGPD compliance",
      "Automation engine, public briefing forms, and full CSV/JSON/Webhook portability",
    ],
    year: 2026,
    category: "SaaS / Project Management & Approvals",
  },
  {
    id: "reroll",
    type: "saas",
    title: "Reroll",
    tagline: "Your personal library for anime, manga, series, books, and games",
    description:
      "All-in-one catalog & community platform with media tracking, interactive tier lists, collaborative servers, and real-time chat & voice.",
    longDescription:
      "Reroll is a Discord- and MyAnimeList-inspired catalog and community platform for organizing anime, manga, manhwas, TV series, movies, books, and video games in one place. Features dynamic progress tracking (episodes/chapters), ratings, drag-and-drop tier lists, server activity feeds, text channels, and low-latency voice rooms powered by Cloudflare Durable Objects and WebRTC. Built with TanStack Start, React 19, Drizzle ORM, Better Auth, and Cloudflare Workers (D1, R2, and Durable Objects).",
    image: "/reroll-home.webp",
    images: ["/reroll-home.webp", "/reroll-features.webp", "/reroll-signin.webp"],
    status: "public",
    technologies: [
      { name: "TanStack Start" },
      { name: "React 19" },
      { name: "Cloudflare D1 & R2" },
      { name: "Durable Objects" },
      { name: "Drizzle ORM" },
      { name: "Better Auth" },
      { name: "Tailwind CSS v4" },
      { name: "WebRTC" },
    ],
    demoUrl: "https://reroll.rafaelsfcarvalho.workers.dev/",
    features: [
      "Comprehensive catalog for 10+ media formats (anime, manga, TV series, books, games)",
      "Agile progress tracking with status bars and quick update shortcuts",
      "Discord-style community workspaces with live activity feeds",
      "Real-time chat with channels, threads, and persistence via Durable Objects",
      "Peer-to-peer WebRTC mesh voice rooms with zero dedicated SFU media server costs",
      "Interactive drag-and-drop tier lists and personal consumption metrics",
      "Modern authentication with Better Auth and asset uploads via Cloudflare R2",
    ],
    results: [
      { label: "Media Formats", value: "10+" },
      { label: "Realtime", value: "Durable Objects" },
      { label: "Voice Rooms", value: "WebRTC P2P" },
      { label: "Infrastructure", value: "Cloudflare Edge" },
    ],
    highlights: [
      {
        title: "Personal Library & Social Feed",
        description: "Granular individual consumption tracking seamlessly synced to community server feeds.",
        icon: "layers",
      },
      {
        title: "Edge Realtime",
        description: "Low-latency WebSocket sync powered by Cloudflare Durable Objects and distributed D1 SQLite.",
        icon: "zap",
      },
      {
        title: "Discord-Inspired Community",
        description: "Shared community servers featuring custom channels, roles, reactions, and P2P voice chat.",
        icon: "users",
      },
    ],
    challenges: [
      "Serverless edge architecture using Durable Objects to manage persistent WebSocket connections",
      "Mesh WebRTC direct audio implementation between connected voice room members",
      "Relational schema modeling and edge synchronization on Cloudflare D1 with Drizzle ORM",
      "Reactive SSR hydration using TanStack Start and React 19",
    ],
    year: 2026,
    category: "SaaS / Social Media Platform",
  },
];

export function getProjects(lang: Locale = "pt"): ProjectDetails[] {
  return lang === "en" ? projectsEn : projectsPt;
}

export const projects: ProjectDetails[] = projectsPt;
