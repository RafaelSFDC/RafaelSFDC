import type { Locale } from "@/i18n/translations";

export interface AdvisoryFormatSeo {
  id: "diagnostic" | "audit" | "sprint";
  tag: string;
  title: string;
  description: string;
  deliverables: readonly string[];
}

export interface AdvisoryFaqSeo {
  q: string;
  a: string;
}

export interface AdvisorySeoLocaleData {
  serviceName: string;
  serviceDescription: string;
  serviceType: string;
  formats: readonly AdvisoryFormatSeo[];
  faqs: readonly AdvisoryFaqSeo[];
}

export const ADVISORY_SEO_DATA: Record<Locale, AdvisorySeoLocaleData> = {
  pt: {
    serviceName: "Consultoria e Auditorias Técnicas em Cloudflare Edge, Performance e SaaS",
    serviceDescription:
      "Diagnóstico técnico de 90 minutos, auditoria de Core Web Vitals e SEO técnico e sprints de implementação hands-on em Cloudflare Edge, TanStack Start e React 19.",
    serviceType: "Consultoria de Engenharia de Software e Auditoria Técnica",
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
  },
  en: {
    serviceName: "Cloudflare Edge, Web Performance & Multi-Tenant SaaS Advisory",
    serviceDescription:
      "90-minute technical diagnostics, Core Web Vitals & technical SEO audits, and hands-on implementation sprints for Cloudflare Edge, TanStack Start, and React 19.",
    serviceType: "Software Engineering Advisory & Technical Audit",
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
  },
};
