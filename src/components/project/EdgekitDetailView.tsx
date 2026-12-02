import type { EdgekitModule } from "@/data/opensource";
import type { ProjectDetails } from "@/types/project";
import { translations, type Locale } from "@/i18n/translations";
import HeroHeader from "@/components/header";
import Footer from "@/components/footer";
import { Section } from "@/components/Section";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  EdgekitLogo,
  EDGEKIT_MODULE_COLORS,
  type EdgekitModuleId,
} from "@/components/ui/edgekit-logo";
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

interface EdgekitDetailViewProps {
  modules: EdgekitModule[];
  otherProjects: ProjectDetails[];
  lang?: Locale;
  alternateUrl: string;
}

export default function EdgekitDetailView({
  modules,
  otherProjects,
  lang = "pt",
  alternateUrl,
}: EdgekitDetailViewProps) {
  const t = translations[lang];
  const tp = t.projectPage;
  const to = t.sections.opensource;
  const homeUrl = lang === "en" ? "/en" : "/";
  const opensourceSectionUrl = lang === "en" ? "/en#opensource" : "/#opensource";
  const projectBasePath = lang === "en" ? "/en/projects" : "/projetos";

  return (
    <div className="min-h-screen bg-background text-on-surface overflow-x-hidden selection:bg-surface-tint/30">
      <HeroHeader lang={lang} isSubpage alternateUrl={alternateUrl} />

      <main className="relative flex flex-col pt-16">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[900px] glow-bg -z-10 pointer-events-none" />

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
              {tp.homeBreadcrumb}
            </a>
            <span>/</span>
            <a href={opensourceSectionUrl} className="hover:text-foreground transition-colors">
              {tp.opensourceBreadcrumb}
            </a>
            <span>/</span>
            <span className="text-foreground font-medium">Edgekit</span>
          </nav>

          {/* Hero */}
          <header className="space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="size-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                <EdgekitLogo size={24} module="platform" />
              </span>
              <Badge
                variant="outline"
                className="rounded-full bg-surface-tint/10 border-surface-tint/30 text-surface-tint px-3 py-1 text-xs uppercase tracking-wider"
              >
                Open-Source & Cloudflare Edge
              </Badge>
              <time
                dateTime="2026-11-30"
                className="text-xs font-mono text-on-surface-variant"
              >
                {lang === "en" ? "Updated 2026-11-30" : "Atualizado em 2026-11-30"}
              </time>
            </div>

            <div className="space-y-4 max-w-4xl">
              <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
                {to.bannerTitle}
              </h1>
              <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed">
                {to.descriptionIntro}
                <strong className="text-white font-semibold">{to.descriptionEdgekit}</strong>
                {to.descriptionSuffix}
              </p>
              <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                {to.bannerSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button
                size="lg"
                render={
                  <a
                    href="https://github.com/RafaelSFDC/Edgekit-Platform"
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                <FaGithub className="size-4" /> {tp.viewRepository}
              </Button>
              <Button variant="ghost" size="lg" render={<a href={opensourceSectionUrl} />}>
                <ArrowLeft className="size-4" /> {tp.backToPortfolio}
              </Button>
            </div>
          </header>

          {/* Answer-First Executive Architecture Summary */}
          <section
            aria-labelledby="edgekit-summary-heading"
            className="glass-card rounded-xl p-6 md:p-8 border border-white/10 border-l-2 border-l-surface-tint space-y-2.5"
          >
            <h2
              id="edgekit-summary-heading"
              className="text-xs font-mono uppercase tracking-wider text-surface-tint font-semibold"
            >
              {tp.executiveSummaryTitle}
            </h2>
            <p className="text-sm sm:text-base text-on-surface leading-relaxed">
              {lang === "en"
                ? "Edgekit is a modular 5-package open-source Backend-as-a-Service (BaaS) suite engineered by Rafael SFDC on Cloudflare Workers, D1 SQLite, R2 Object Storage, and Durable Objects. Instead of forcing a monolithic server or per-seat SaaS lock-in, each package runs independently with zero idle compute cost: Edgekit Platform (D1 + Drizzle REST Data API & Admin Studio), Edgekit Auth (Better Auth + WebAuthn Passkeys + JWKS), Edgekit Storage (R2 zero-egress + HMAC-SHA256 URLs), Edgekit Queue (Durable Object alarms + DLQ + Upstash Redis REST compatibility), and Edgekit Events (WebSocket Hibernation compatible with pusher-js and Laravel Echo)."
                : "Edgekit é uma suíte modular open-source de 5 pacotes de Backend-as-a-Service (BaaS) projetada por Rafael SFDC sobre Cloudflare Workers, D1 SQLite, R2 Object Storage e Durable Objects. Em vez de impor um servidor monolítico ou lock-in de SaaS proprietário, cada pacote opera de forma independente com custo zero em idle: Edgekit Platform (D1 + Drizzle REST Data API e Admin Studio), Edgekit Auth (Better Auth + Passkeys WebAuthn + JWKS), Edgekit Storage (R2 zero-egress + URLs assinadas HMAC-SHA256), Edgekit Queue (alarmes de Durable Objects + DLQ + compatibilidade Upstash Redis REST) e Edgekit Events (WebSocket Hibernation compatível com pusher-js e Laravel Echo)."}
            </p>
          </section>
        </Section>

        {/* Semantic Module Comparison Table */}
        <Section
          variant="muted"
          spacing="compact"
          aria-labelledby="edgekit-matrix-heading"
          containerClassName="space-y-4"
        >
            <h2 id="edgekit-matrix-heading" className="font-headline-md text-2xl font-bold text-white">
              {lang === "en" ? "Module Matrix & Protocol Compatibility" : "Matriz de Módulos & Compatibilidade"}
            </h2>
            <div className="glass-card rounded-xl border border-white/10 overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="border-b border-white/10 bg-white/[0.02]">
                  <tr>
                    <th className="px-5 py-3 text-[11px] font-mono uppercase tracking-wider text-surface-tint">
                      {lang === "en" ? "Module" : "Módulo"}
                    </th>
                    <th className="px-5 py-3 text-[11px] font-mono uppercase tracking-wider text-surface-tint">
                      {lang === "en" ? "Responsibility" : "Responsabilidade"}
                    </th>
                    <th className="px-5 py-3 text-[11px] font-mono uppercase tracking-wider text-surface-tint">
                      {lang === "en" ? "Core Stack" : "Stack Principal"}
                    </th>
                    <th className="px-5 py-3 text-[11px] font-mono uppercase tracking-wider text-surface-tint">
                      {lang === "en" ? "Repository" : "Repositório"}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-sm">
                  {modules.map((mod) => (
                    <tr key={mod.id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="px-5 py-3.5 font-semibold text-white whitespace-nowrap">
                        <a href={`#${mod.id}`} className="hover:text-surface-tint transition-colors">
                          {mod.name}
                        </a>
                      </td>
                      <td className="px-5 py-3.5 text-on-surface-variant">{mod.tagline}</td>
                      <td className="px-5 py-3.5 font-mono text-xs text-on-surface">
                        {mod.technologies.slice(0, 3).join(" · ")}
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap">
                        <a
                          href={mod.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-mono text-surface-tint hover:underline"
                        >
                          GitHub ↗
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
        </Section>

        {/* Modules Full List (all rendered in static HTML for SEO) */}
        <Section
          variant="default"
          spacing="compact"
          containerClassName="space-y-6"
        >
            <h2 className="font-headline-md text-2xl md:text-3xl font-bold text-white">
              {tp.modulesTitle}
            </h2>

            <div className="grid grid-cols-1 gap-6">
              {modules.map((mod) => {
                const modId = mod.id as EdgekitModuleId;
                const modColor = EDGEKIT_MODULE_COLORS[modId];

                return (
                  <article
                    key={mod.id}
                    id={mod.id}
                    className="glass-card rounded-lg p-6 md:p-8 border transition-all space-y-6"
                    style={{ borderColor: `${modColor}35` }}
                  >
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <span
                          className="size-12 rounded-lg flex items-center justify-center shrink-0 border"
                          style={{
                            backgroundColor: `${modColor}15`,
                            borderColor: `${modColor}35`,
                          }}
                        >
                          <EdgekitLogo size={28} module={modId} />
                        </span>
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h3 className="font-headline-md text-xl md:text-2xl font-bold text-white">
                              {mod.name}
                            </h3>
                            <span
                              className="text-[11px] font-mono px-2.5 py-0.5 rounded-full border"
                              style={{
                                color: modColor,
                                borderColor: `${modColor}40`,
                                backgroundColor: `${modColor}10`,
                              }}
                            >
                              {mod.badge}
                            </span>
                          </div>
                          <p className="text-sm font-medium" style={{ color: modColor }}>
                            {mod.tagline}
                          </p>
                        </div>
                      </div>

                      <Button
                        variant="outline"
                        className="shrink-0"
                        render={
                          <a
                            href={mod.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          />
                        }
                      >
                        <FaGithub className="size-4" /> GitHub{" "}
                        <ExternalLink className="size-3.5" />
                      </Button>
                    </div>

                    <p className="text-on-surface-variant text-sm md:text-base leading-relaxed">
                      {mod.description}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/10">
                      <div className="space-y-3">
                        <h4 className="text-xs uppercase tracking-wider font-semibold text-on-surface-variant">
                          {to.highlightsTitle}
                        </h4>
                        <ul className="space-y-2">
                          {mod.highlights.map((h, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2.5 text-sm text-on-surface"
                            >
                              <CheckCircle2
                                className="size-4 shrink-0 mt-0.5"
                                style={{ color: modColor }}
                              />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-3">
                        <h4 className="text-xs uppercase tracking-wider font-semibold text-on-surface-variant">
                          {to.techTitle}
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {mod.technologies.map((tech) => (
                            <Badge
                              key={tech}
                              variant="outline"
                              className="rounded-full bg-white/5 border-white/15 text-on-surface px-3 py-1 text-xs"
                            >
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
        </Section>

        {/* Other Projects */}
        {otherProjects.length > 0 && (
          <Section
            variant="muted"
            spacing="compact"
            className="border-b-0"
            containerClassName="space-y-6"
          >
              <h2 className="font-headline-md text-2xl font-bold text-white">
                {tp.otherProjectsTitle}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
                {otherProjects.map((other) => (
                  <a
                    key={other.id}
                    href={`${projectBasePath}/${other.id}`}
                    className="glass-card rounded-lg p-6 border border-white/10 hover:border-surface-tint/40 transition-all group flex items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5 min-w-0">
                      <div className="text-xs font-mono text-surface-tint">{other.category}</div>
                      <h3 className="font-bold text-lg text-white group-hover:text-surface-tint transition-colors">
                        {other.title}
                      </h3>
                      <p className="text-sm text-on-surface-variant line-clamp-2">
                        {other.description}
                      </p>
                    </div>
                    <ArrowRight className="size-5 text-on-surface-variant group-hover:text-surface-tint group-hover:translate-x-1 transition-all shrink-0" />
                  </a>
                ))}
              </div>
          </Section>
        )}
      </main>

      <Footer lang={lang} />
    </div>
  );
}
