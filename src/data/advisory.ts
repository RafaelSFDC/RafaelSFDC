import type { Locale } from "@/i18n/translations";

export interface AdvisoryFormat {
  id: "diagnostic" | "audit" | "sprint";
  tag: string;
  title: string;
  description: string;
  deliverables: readonly string[];
}

export interface AdvisoryFaq {
  q: string;
  a: string;
}

export interface AdvisoryDelivery {
  client: string;
  period: string;
  role: string;
  summary: string;
  stack: readonly string[];
  href?: string;
  ctaLabel?: string;
}

export interface AdvisoryLocaleData {
  // SEO / structured data
  serviceName: string;
  serviceDescription: string;
  serviceType: string;
  // Page content
  breadcrumbHome: string;
  breadcrumbCurrent: string;
  badge: string;
  h1: string;
  lead: string;
  primaryCta: string;
  mailtoSubject: string;
  secondaryCta: string;
  backHome: string;
  formatsTitle: string;
  formatsSubtitle: string;
  formats: readonly AdvisoryFormat[];
  howIWorkTitle: string;
  howIWorkItems: readonly { title: string; body: string }[];
  clientsTitle: string;
  clientsSubtitle: string;
  deliveries: readonly AdvisoryDelivery[];
  archiveLinkLabel: string;
  faqsTitle: string;
  faqs: readonly AdvisoryFaq[];
  ctaTitle: string;
  ctaBody: string;
}

/** Icon (sprite id) shown per engagement format. */
export const ADVISORY_FORMAT_ICONS: Record<AdvisoryFormat["id"], string> = {
  diagnostic: "LucideClock",
  audit: "LucideFileSearch",
  sprint: "LucideWrench",
};

export const ADVISORY_CONTENT: Record<Locale, AdvisoryLocaleData> = {
  pt: {
    serviceName: "Consultoria e Auditorias Técnicas em Cloudflare Edge, Performance e SaaS",
    serviceDescription:
      "Diagnóstico técnico de 90 minutos, auditoria de Core Web Vitals e SEO técnico e sprints de implementação hands-on em Cloudflare Edge, TanStack Start e React 19.",
    serviceType: "Consultoria de Engenharia de Software e Auditoria Técnica",
    breadcrumbHome: "Início",
    breadcrumbCurrent: "Serviços",
    badge: "Serviços & Auditorias Técnicas",
    h1: "Serviços de Engenharia: Cloudflare Edge, Performance e Sistemas sob Demanda",
    lead: "Ajudo times de engenharia e fundadores B2B a eliminar gargalos na Cloudflare Edge, destravar Core Web Vitals (LCP, INP, CLS), estruturar SEO técnico bilíngue e acelerar arquiteturas SaaS multi-tenant — com escopo fechado e execução hands-on.",
    primaryCta: "Solicitar Diagnóstico por E-mail",
    mailtoSubject: "Serviços Técnicos — Diagnóstico / Auditoria",
    secondaryCta: "Conversar no WhatsApp",
    backHome: "Voltar ao Portfólio",
    formatsTitle: "Formatos de Engajamento",
    formatsSubtitle:
      "Três modelos objetivos para resolver gargalos arquiteturais sem burocracia de agência.",
    formats: [
      {
        id: "diagnostic",
        tag: "Entrada rápida",
        title: "Diagnóstico Técnico (90 min)",
        description:
          "Sessão focada com análise prévia do seu repositório, waterfalls de rede, queries SQL/D1 ou configuração Cloudflare.",
        deliverables: [
          "Revisão prévia do código, arquitetura e métricas reais",
          "Sessão ao vivo de 90 min mapeando causa raiz e trade-offs",
          "Resumo escrito com próximos passos priorizados (valor abatível em sprint)",
        ],
      },
      {
        id: "audit",
        tag: "Escopo fechado",
        title: "Auditoria de Edge, Performance & SEO Técnico",
        description:
          "Investigação forense para aplicações React/TanStack/Next.js/Astro com foco em TTFB, bundle SSR, Core Web Vitals e indexação.",
        deliverables: [
          "Auditoria de Core Web Vitals (LCP, INP, CLS) e tamanho de bundle",
          "Mapeamento de gargalos N+1, caching na borda e regras Cloudflare",
          "Backlog técnico acionável pronto para o time executar",
        ],
      },
      {
        id: "sprint",
        tag: "Execução direta",
        title: "Sprint de Implementação Hands-On",
        description:
          "Atuação direta no código junto ao seu squad para colocar correções, isolamento multi-tenant ou integrações críticas em produção.",
        deliverables: [
          "Commits e PRs direto no repositório do cliente desde o dia 1",
          "Testes automatizados (Vitest / Playwright) e guardrails de regressão",
          "Documentação de handoff e transferência completa de contexto",
        ],
      },
    ],
    howIWorkTitle: "Como Funciona na Prática",
    howIWorkItems: [
      {
        title: "Código no seu repositório desde o dia 1",
        body: "Zero dependência de fornecedor: todo código, ADR e teste nasce diretamente no GitHub da sua empresa.",
      },
      {
        title: "Escopo previsível e comunicação assíncrona",
        body: "Marcos claros, updates objetivos em texto/Loom e disponibilidade em horário comercial (Brasil UTC-3, sobreposição US/EU).",
      },
      {
        title: "NDA e confidencialidade nativos",
        body: "Atuação sob acordo de confidencialidade para codebases proprietárias e auditorias de infraestrutura.",
      },
    ],
    clientsTitle: "Entregas Alinhadas à Stack",
    clientsSubtitle:
      "Sistemas corporativos em React/Next.js e arquiteturas na Cloudflare Edge entregues com foco em performance, RBAC e confiabilidade.",
    deliveries: [
      {
        client: "Alucamp Máquinas",
        period: "Fev – Mar 2024",
        role: "CRM & Painel Operacional (Next.js)",
        summary:
          "Painel operacional e CRM completo em Next.js e TypeScript centralizando catálogo de máquinas, clientes corporativos, geração de orçamentos, autenticação RBAC e relatórios analíticos.",
        stack: ["Next.js", "TypeScript", "RBAC"],
      },
      {
        client: "Rede Trade",
        period: "Ago 2023 – Jan 2024",
        role: "Refatoração de Dashboard (React.js)",
        summary:
          "Refatoração e expansão de módulos de dashboard corporativo em React.js e TypeScript, reduzindo gargalos de renderização e integrando APIs REST de fluxos críticos.",
        stack: ["React.js", "TypeScript", "REST APIs"],
      },
      {
        client: "Kataly & Edgekit",
        period: "2026 · Produção & Open-Source",
        role: "Cloudflare Edge & SaaS Multi-Tenant",
        summary:
          "SaaS multi-workspace (53 tabelas D1, 2 Durable Objects, 300 testes Vitest + Playwright) e suíte open-source modular na borda com custo zero em idle.",
        stack: ["Cloudflare Workers", "D1 SQLite", "TanStack Start"],
        href: "/projetos/kataly",
        ctaLabel: "Ver Case Kataly",
      },
    ],
    archiveLinkLabel: "Ver arquivo completo (inclui sites WordPress & legado)",
    faqsTitle: "Perguntas Frequentes",
    faqs: [
      {
        q: "Vocês trabalham sob NDA e diretamente no nosso repositório?",
        a: "Sim. Todas as auditorias e sprints acontecem sob NDA quando necessário, com pull requests, testes e documentação entregues diretamente no repositório da equipe.",
      },
      {
        q: "Qual a diferença entre contratar uma consultoria pontual e um sprint?",
        a: "O Diagnóstico (90 min) e a Auditoria entregam clareza e plano priorizado para seu time executar. No Sprint de Implementação, eu mesmo escrevo os PRs críticos, testes e ajustes de infraestrutura até produção.",
      },
      {
        q: "Como funciona o atendimento remoto e fuso horário?",
        a: "Atuo remotamente a partir do Rio de Janeiro (UTC-3), com sobreposição diária para times no Brasil, América do Norte (EST/PST) e Europa.",
      },
      {
        q: "Quais stacks têm maior aderência?",
        a: "React 19, TypeScript, TanStack Start/Router/Query, Astro, Next.js, Cloudflare Workers/D1/R2/Durable Objects, Drizzle ORM, Better Auth, Tauri/Rust e SEO técnico.",
      },
    ],
    ctaTitle: "Quer destravar um gargalo de arquitetura ou performance?",
    ctaBody:
      "Envie um resumo breve da stack, do contexto atual e do objetivo. Respondo em até 1 dia útil.",
  },
  en: {
    serviceName: "Cloudflare Edge, Web Performance & Multi-Tenant SaaS Advisory",
    serviceDescription:
      "90-minute technical diagnostics, Core Web Vitals & technical SEO audits, and hands-on implementation sprints for Cloudflare Edge, TanStack Start, and React 19.",
    serviceType: "Software Engineering Advisory & Technical Audit",
    breadcrumbHome: "Home",
    breadcrumbCurrent: "Advisory",
    badge: "Advisory & Technical Audits",
    h1: "Cloudflare Edge, Web Performance & Multi-Tenant SaaS Advisory",
    lead: "I help engineering teams and B2B SaaS founders eliminate Cloudflare Edge bottlenecks, hit Core Web Vitals (LCP, INP, CLS), fix bilingual technical SEO architecture, and ship multi-tenant systems — through fixed-scope audits and hands-on sprints.",
    primaryCta: "Request Diagnostic via Email",
    mailtoSubject: "Technical Advisory — Diagnostic / Audit",
    secondaryCta: "Chat on WhatsApp",
    backHome: "Back to Portfolio",
    formatsTitle: "Engagement Formats",
    formatsSubtitle:
      "Three fixed-scope formats built to resolve expensive architectural bottlenecks without agency overhead.",
    formats: [
      {
        id: "diagnostic",
        tag: "Fast entry",
        title: "90-Minute Technical Diagnostic",
        description:
          "Focused session backed by pre-call review of your repository, network waterfalls, SQL/D1 queries, or Cloudflare configuration.",
        deliverables: [
          "Pre-session audit of your codebase, architecture, and live metrics",
          "90-minute live working session isolating root causes and trade-offs",
          "Written action summary (100% credited if you move to a sprint)",
        ],
      },
      {
        id: "audit",
        tag: "Fixed scope",
        title: "Edge, Performance & Technical SEO Audit",
        description:
          "Forensic analysis for React, TanStack, Next.js, and Astro applications targeting TTFB, SSR bundle budgets, Core Web Vitals, and crawlability.",
        deliverables: [
          "Core Web Vitals (LCP, INP, CLS) & client/Worker bundle breakdown",
          "N+1 query bottlenecks, edge caching strategy, and Cloudflare rules review",
          "Prioritized engineering backlog ready for immediate execution",
        ],
      },
      {
        id: "sprint",
        tag: "Hands-on",
        title: "Implementation Sprint",
        description:
          "Embedded hands-on engineering alongside your team to ship performance fixes, tenant isolation, or critical integrations into production.",
        deliverables: [
          "Clean PRs directly in your company repository from day one",
          "Automated tests (Vitest / Playwright) and regression query budgets",
          "Handoff documentation and team knowledge transfer",
        ],
      },
    ],
    howIWorkTitle: "How We Work Together",
    howIWorkItems: [
      {
        title: "Code lives in your repository from day one",
        body: "Zero vendor lock-in: all code, ADRs, and automated tests are committed directly to your organization's GitHub.",
      },
      {
        title: "Predictable scope & async communication",
        body: "Clear milestones, concise written/Loom updates, and daily working-hours overlap with US Eastern/Pacific and European teams (Brazil UTC-3).",
      },
      {
        title: "NDA-ready by default",
        body: "Standard confidentiality coverage for proprietary codebases, production telemetry, and infrastructure audits.",
      },
    ],
    clientsTitle: "Stack-Aligned Engineering Deliveries",
    clientsSubtitle:
      "Corporate React/Next.js systems and Cloudflare Edge architectures shipped with focus on performance, RBAC, and reliability.",
    deliveries: [
      {
        client: "Alucamp Máquinas",
        period: "Feb – Mar 2024",
        role: "CRM & Operational Dashboard (Next.js)",
        summary:
          "Full operational dashboard and CRM in Next.js and TypeScript centralizing equipment catalog, corporate clients, quoting workflows, role-based access control (RBAC), and analytics.",
        stack: ["Next.js", "TypeScript", "RBAC"],
      },
      {
        client: "Rede Trade",
        period: "Aug 2023 – Jan 2024",
        role: "Dashboard Refactoring (React.js)",
        summary:
          "Refactored and expanded corporate dashboard modules in React.js and TypeScript, eliminating rendering bottlenecks and integrating critical REST APIs.",
        stack: ["React.js", "TypeScript", "REST APIs"],
      },
      {
        client: "Kataly & Edgekit",
        period: "2026 · Production & Open-Source",
        role: "Cloudflare Edge & Multi-Tenant SaaS",
        summary:
          "Multi-workspace SaaS (53 D1 tables, 2 Durable Objects, 300 Vitest + Playwright specs) and modular open-source edge BaaS suite with zero idle compute cost.",
        stack: ["Cloudflare Workers", "D1 SQLite", "TanStack Start"],
        href: "/en/projects/kataly",
        ctaLabel: "Read Kataly Case Study",
      },
    ],
    archiveLinkLabel: "View complete archive (includes WordPress & legacy sites)",
    faqsTitle: "Frequently Asked Questions",
    faqs: [
      {
        q: "Do you work under NDA and directly inside our repository?",
        a: "Yes. Audits and implementation sprints run under NDA when required, with all pull requests, tests, and architecture notes delivered directly in your GitHub organization.",
      },
      {
        q: "What is the difference between an Audit and an Implementation Sprint?",
        a: "A Diagnostic or Audit gives your engineering team a prioritized root-cause roadmap. In an Implementation Sprint, I write and ship the fixes, tests, and edge configuration alongside your squad.",
      },
      {
        q: "How do remote collaboration and time zones work?",
        a: "I am based in Brazil (UTC-3), providing full morning/afternoon overlap with US Eastern (EST), solid overlap with US Pacific (PST), and afternoon overlap with Europe.",
      },
      {
        q: "Which stacks are the best fit?",
        a: "React 19, TypeScript, TanStack Start/Router/Query, Astro, Next.js, Cloudflare Workers/D1/R2/Durable Objects, Drizzle ORM, Better Auth, Tauri/Rust, and technical SEO.",
      },
    ],
    ctaTitle: "Need to unblock an edge or performance bottleneck?",
    ctaBody:
      "Send a short note with your stack, current bottleneck, and timeline. I reply within 1 business day.",
  },
};
