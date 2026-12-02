import HeroHeader from "@/components/header";
import Footer from "@/components/footer";
import { Section } from "@/components/Section";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Locale } from "@/i18n/translations";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileSearch,
  Mail,
  MessageCircle,
  Wrench,
} from "lucide-react";

interface AdvisoryViewProps {
  lang: Locale;
  alternateUrl: string;
}

const ADVISORY_CONTENT = {
  pt: {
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
        icon: Clock,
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
        icon: FileSearch,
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
        icon: Wrench,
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
        icon: Clock,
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
        icon: FileSearch,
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
        icon: Wrench,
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
} as const;

export default function AdvisoryView({ lang, alternateUrl }: AdvisoryViewProps) {
  const c = ADVISORY_CONTENT[lang];
  const homeUrl = lang === "en" ? "/en" : "/";
  const archiveUrl = lang === "en" ? "/en/archive" : "/arquivo";
  const mailtoHref = `mailto:rafaelsfcarvalho@outlook.com?subject=${encodeURIComponent(c.mailtoSubject)}`;

  return (
    <div className="min-h-screen bg-background text-on-surface overflow-x-hidden selection:bg-surface-tint/30">
      <HeroHeader lang={lang} isSubpage alternateUrl={alternateUrl} />

      <main className="relative flex flex-col pt-16">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[900px] glow-bg -z-10 pointer-events-none" />

        {/* Breadcrumb & Header */}
        <Section
          variant="default"
          spacing="compact"
          className="pt-12 md:pt-16"
          containerClassName="space-y-10"
        >
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-on-surface-variant"
          >
            <a href={homeUrl} className="hover:text-foreground transition-colors">
              {c.breadcrumbHome}
            </a>
            <span>/</span>
            <span className="text-foreground font-medium">{c.breadcrumbCurrent}</span>
          </nav>

          {/* Header */}
          <header className="space-y-6 max-w-4xl">
            <Badge
              variant="outline"
              className="rounded-full bg-surface-tint/10 border-surface-tint/30 text-surface-tint px-3 py-1 text-xs uppercase tracking-wider"
            >
              {c.badge}
            </Badge>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white text-balance">
              {c.h1}
            </h1>
            <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed">
              {c.lead}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button size="lg" render={<a href={mailtoHref} />}>
                <Mail className="size-4" aria-hidden="true" />
                {c.primaryCta}
              </Button>
              <Button
                variant="outline"
                size="lg"
                render={
                  <a
                    href="https://api.whatsapp.com/send?phone=5521979674045&text=Ol%C3%A1%20Rafael!%20Gostaria%20de%20conversar%20sobre%20consultoria%20t%C3%A9cnica."
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                {c.secondaryCta}
              </Button>
              <Button variant="ghost" size="lg" render={<a href={homeUrl} />}>
                <ArrowLeft className="size-4" aria-hidden="true" />
                {c.backHome}
              </Button>
            </div>
          </header>
        </Section>

        {/* Engagement Formats */}
        <Section
          variant="muted"
          spacing="compact"
          aria-labelledby="formats-heading"
          containerClassName="space-y-6"
        >
            <div className="space-y-2 max-w-2xl">
              <h2 id="formats-heading" className="font-headline-md text-2xl md:text-3xl font-bold text-white">
                {c.formatsTitle}
              </h2>
              <p className="text-sm sm:text-base text-on-surface-variant">{c.formatsSubtitle}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter">
              {c.formats.map((format) => {
                const Icon = format.icon;
                return (
                  <article
                    key={format.title}
                    className="glass-card rounded-xl p-6 md:p-8 border border-white/10 flex flex-col justify-between gap-6"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-3">
                        <span className="size-10 rounded-lg bg-surface-tint/10 border border-surface-tint/25 flex items-center justify-center text-surface-tint">
                          <Icon className="size-5" aria-hidden="true" />
                        </span>
                        <span className="text-[11px] font-mono uppercase tracking-wider text-surface-tint px-2.5 py-1 rounded-full bg-white/5 border border-white/10">
                          {format.tag}
                        </span>
                      </div>
                      <h3 className="font-bold text-xl text-white">{format.title}</h3>
                      <p className="text-sm text-on-surface-variant leading-relaxed">
                        {format.description}
                      </p>
                    </div>

                    <ul className="space-y-2.5 pt-4 border-t border-white/10">
                      {format.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-on-surface">
                          <CheckCircle2 className="size-4 text-surface-tint shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
        </Section>

        {/* How I Work */}
        <Section
          variant="default"
          spacing="compact"
          aria-labelledby="how-heading"
          containerClassName="space-y-6"
        >
            <h2 id="how-heading" className="font-headline-md text-2xl font-bold text-white">
              {c.howIWorkTitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
              {c.howIWorkItems.map((item) => (
                <div
                  key={item.title}
                  className="glass-card rounded-xl p-6 border border-white/10 border-l-2 border-l-surface-tint space-y-2"
                >
                  <h3 className="font-bold text-base text-white">{item.title}</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
        </Section>

        {/* Selected Client Work & Testimonials */}
        <Section
          variant="muted"
          spacing="compact"
          aria-labelledby="clients-heading"
          containerClassName="space-y-8"
        >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <h2 id="clients-heading" className="font-headline-md text-2xl md:text-3xl font-bold text-white">
                  {c.clientsTitle}
                </h2>
                <p className="text-sm sm:text-base text-on-surface-variant">{c.clientsSubtitle}</p>
              </div>
              <a
                href={archiveUrl}
                className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-surface-tint hover:underline shrink-0"
              >
                {c.archiveLinkLabel} <ArrowRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
              {c.deliveries.map((item) => (
                <article
                  key={item.client}
                  className="glass-card rounded-xl p-6 md:p-7 border border-white/10 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs font-mono">
                      <span className="text-surface-tint">{item.period}</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-white">{item.client}</h3>
                      <p className="text-xs font-medium text-on-surface mt-0.5">{item.role}</p>
                    </div>
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      {item.summary}
                    </p>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-white/10">
                    <div className="flex flex-wrap gap-1.5">
                      {item.stack.map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-on-surface"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    {"href" in item && item.href && (
                      <a
                        href={item.href}
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-surface-tint hover:underline"
                      >
                        {item.ctaLabel} <ArrowRight className="size-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
        </Section>

        {/* FAQs */}
        <Section
          variant="default"
          spacing="compact"
          aria-labelledby="faq-heading"
          containerClassName="space-y-6"
        >
            <h2 id="faq-heading" className="font-headline-md text-2xl font-bold text-white">
              {c.faqsTitle}
            </h2>
            <div className="space-y-3">
              {c.faqs.map((faq) => (
                <details
                  key={faq.q}
                  className="glass-card rounded-xl border border-white/10 group"
                >
                  <summary className="flex items-center justify-between gap-4 p-5 cursor-pointer list-none font-semibold text-white">
                    <span>{faq.q}</span>
                    <ChevronDown
                      className="size-4 text-surface-tint shrink-0 transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="px-5 pb-5 text-sm text-on-surface-variant leading-relaxed border-t border-white/10 pt-4">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
        </Section>

        {/* CTA */}
        <Section variant="muted" spacing="compact" className="border-b-0">
          <div className="glass-card rounded-xl p-8 md:p-12 border border-white/10 text-center space-y-6">
            <div className="space-y-3 max-w-2xl mx-auto">
              <h2 className="font-headline-md text-2xl md:text-3xl font-bold text-white">
                {c.ctaTitle}
              </h2>
              <p className="text-on-surface-variant">{c.ctaBody}</p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <Button size="lg" render={<a href={mailtoHref} />}>
                <Mail className="size-4" aria-hidden="true" />
                rafaelsfcarvalho@outlook.com
              </Button>
            </div>
          </div>
        </Section>
      </main>

      <Footer lang={lang} />
    </div>
  );
}
