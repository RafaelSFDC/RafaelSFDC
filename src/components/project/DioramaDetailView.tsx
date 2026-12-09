import {
  DIORAMA_HUB_URL_EN,
  DIORAMA_HUB_URL_PT,
  getDioramaApps,
} from "@/data/diorama";
import { getProjects } from "@/data/projects";
import { translations, type Locale } from "@/i18n/translations";
import HeroHeader from "@/components/header";
import Footer from "@/components/footer";
import { Section } from "@/components/Section";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DioramaLogo,
  DIORAMA_APP_COLORS,
} from "@/components/ui/diorama-logo";
import {
  ArrowLeft,
  Clock,
  Globe,
} from "lucide-react";
import {
  ArrowRight,
  CheckCircle2,
  Download,
  ExternalLink,
} from "@/components/ui/sprite-icon";

interface DioramaDetailViewProps {
  lang?: Locale;
  alternateUrl: string;
}

export default function DioramaDetailView({
  lang = "pt",
  alternateUrl,
}: DioramaDetailViewProps) {
  const apps = getDioramaApps(lang);
  const otherProjects = getProjects(lang);
  const t = translations[lang];
  const tp = t.projectPage;
  const td = t.sections.diorama;
  const homeUrl = lang === "en" ? "/en" : "/";
  const dioramaSectionUrl = lang === "en" ? "/en#diorama" : "/#diorama";
  const projectBasePath = lang === "en" ? "/en/projects" : "/projetos";
  const hubUrl = lang === "en" ? DIORAMA_HUB_URL_EN : DIORAMA_HUB_URL_PT;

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
            <a href={dioramaSectionUrl} className="hover:text-foreground transition-colors">
              {tp.dioramaBreadcrumb}
            </a>
            <span>/</span>
            <span className="text-foreground font-medium">Diorama</span>
          </nav>

          {/* Hero */}
          <header className="space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="size-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                <DioramaLogo size={24} app="desktop" />
              </span>
              <Badge
                variant="outline"
                className="rounded-full bg-surface-tint/10 border-surface-tint/30 text-surface-tint px-3 py-1 text-xs uppercase tracking-wider"
              >
                Windows 10 & 11 · Tauri 2 + Rust
              </Badge>
              <time
                dateTime="2026-12-06"
                className="text-xs font-mono text-on-surface-variant"
              >
                {lang === "en" ? "Updated 2026-12-06" : "Atualizado em 2026-12-06"}
              </time>
            </div>

            <div className="space-y-4 max-w-4xl">
              <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
                {td.bannerTitle}
              </h1>
              <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed">
                {td.descriptionIntro}
                <strong className="text-white font-semibold">{td.descriptionDiorama}</strong>
                {td.descriptionSuffix}
              </p>
              <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                {td.bannerSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button
                size="lg"
                render={
                  <a
                    href={hubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                <Globe className="size-4" aria-hidden="true" /> {td.subdomainLabel}
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </Button>
              <Button variant="ghost" size="lg" render={<a href={dioramaSectionUrl} />}>
                <ArrowLeft className="size-4" aria-hidden="true" /> {tp.backToPortfolio}
              </Button>
            </div>
          </header>

          {/* Answer-First Executive Architecture Summary */}
          <section
            aria-labelledby="diorama-summary-heading"
            className="glass-card rounded-xl p-6 md:p-8 border border-white/10 border-l-2 border-l-surface-tint space-y-2.5"
          >
            <h2
              id="diorama-summary-heading"
              className="text-xs font-mono uppercase tracking-wider text-surface-tint font-semibold"
            >
              {tp.executiveSummaryTitle}
            </h2>
            <p className="text-sm sm:text-base text-on-surface leading-relaxed">
              {lang === "en"
                ? "Diorama is a 5-app native Windows 10/11 desktop ecosystem built by Rafael SFDC on Tauri 2, Rust, React 19, and bundled SQLite. Every tool operates 100% locally with zero cloud accounts, zero ads, and zero telemetry, distributed through the Microsoft Store: Diorama Gallery (parallel Rust media gallery & oxipng/MaxRects asset pipeline), Diorama Updater (winget SHA-256 package manager), Diorama Rig (SetupAPI drivers, gaming runtimes & PE DLL diagnostics), Diorama Care (9-check Windows diagnostics, safe cleanup & SFC/DISM/CHKDSK), and Diorama Desktop (4K/60fps live wallpapers, icon boxes, TipTap notes & widgets)."
                : "Diorama é um ecossistema de 5 aplicativos nativos para Windows 10 e 11 desenvolvido por Rafael SFDC sobre Tauri 2, Rust, React 19 e SQLite embarcado. Cada utilitário opera 100% localmente, sem contas na nuvem, sem anúncios e sem telemetria, com distribuição oficial pela Microsoft Store: Diorama Gallery (galeria em Rust paralelo e pipeline oxipng/MaxRects), Diorama Updater (gerenciador winget com verificação SHA-256), Diorama Rig (drivers SetupAPI, runtimes de jogos e diagnóstico PE de DLLs), Diorama Care (9 verificações nativas, limpeza segura e reparo SFC/DISM/CHKDSK) e Diorama Desktop (papéis de parede 4K/60fps, caixas organizadoras, notas TipTap e widgets)."}
            </p>
          </section>
        </Section>

        {/* Semantic App Matrix Table */}
        <Section
          variant="muted"
          spacing="compact"
          aria-labelledby="diorama-matrix-heading"
          containerClassName="space-y-4"
        >
          <h2 id="diorama-matrix-heading" className="font-headline-md text-2xl font-bold text-white">
            {lang === "en" ? "Application Matrix & Distribution Links" : "Matriz de Aplicativos & Links"}
          </h2>
          <div className="glass-card rounded-xl border border-white/10 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="border-b border-white/10 bg-white/[0.02]">
                <tr>
                  <th className="px-5 py-3 text-[11px] font-mono uppercase tracking-wider text-surface-tint">
                    {lang === "en" ? "App" : "Aplicativo"}
                  </th>
                  <th className="px-5 py-3 text-[11px] font-mono uppercase tracking-wider text-surface-tint">
                    {lang === "en" ? "Focus" : "Proposta"}
                  </th>
                  <th className="px-5 py-3 text-[11px] font-mono uppercase tracking-wider text-surface-tint">
                    {lang === "en" ? "Core Stack" : "Stack Principal"}
                  </th>
                  <th className="px-5 py-3 text-[11px] font-mono uppercase tracking-wider text-surface-tint">
                    {td.productPage}
                  </th>
                  <th className="px-5 py-3 text-[11px] font-mono uppercase tracking-wider text-surface-tint">
                    {td.storeAvailable}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-sm">
                {apps.map((app) => (
                  <tr key={app.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-5 py-3.5 font-semibold text-white whitespace-nowrap">
                      <a href={`#${app.id}`} className="hover:text-surface-tint transition-colors">
                        {app.name}
                      </a>
                    </td>
                    <td className="px-5 py-3.5 text-on-surface-variant">{app.tagline}</td>
                    <td className="px-5 py-3.5 font-mono text-xs text-on-surface">
                      {app.technologies.slice(0, 3).join(" · ")}
                    </td>
                    <td className="px-5 py-3.5 whitespace-nowrap">
                      <a
                        href={app.productPageUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-mono text-surface-tint hover:underline"
                      >
                        diorama ↗
                      </a>
                    </td>
                    <td className="px-5 py-3.5 whitespace-nowrap">
                      {app.storeUrl ? (
                        <a
                          href={app.storeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-mono text-emerald-300 hover:underline"
                        >
                          Store ↗
                        </a>
                      ) : (
                        <span className="text-xs font-mono text-on-surface-variant">
                          {td.comingSoon}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        {/* Full List of Diorama Apps */}
        <Section
          variant="default"
          spacing="compact"
          containerClassName="space-y-6"
        >
          <h2 className="font-headline-md text-2xl md:text-3xl font-bold text-white">
            {tp.dioramaAppsTitle}
          </h2>

          <div className="grid grid-cols-1 gap-6">
            {apps.map((app) => {
              const appColor = DIORAMA_APP_COLORS[app.id];

              return (
                <article
                  key={app.id}
                  id={app.id}
                  className="glass-card rounded-lg p-6 md:p-8 border transition-all space-y-6"
                  style={{ borderColor: `${appColor}35` }}
                >
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <span
                        className="size-12 rounded-lg flex items-center justify-center shrink-0 border"
                        style={{
                          backgroundColor: `${appColor}15`,
                          borderColor: `${appColor}35`,
                        }}
                      >
                        <DioramaLogo size={28} app={app.id} />
                      </span>
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="font-headline-md text-xl md:text-2xl font-bold text-white">
                            {app.name}
                          </h3>
                          <span
                            className="text-[11px] font-mono px-2.5 py-0.5 rounded-full border"
                            style={{
                              color: appColor,
                              borderColor: `${appColor}40`,
                              backgroundColor: `${appColor}10`,
                            }}
                          >
                            {app.badge}
                          </span>
                          <span
                            className={`text-[11px] font-mono px-2.5 py-0.5 rounded-full border ${
                              app.storeUrl
                                ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                                : "border-white/15 bg-white/5 text-on-surface-variant"
                            }`}
                          >
                            {app.storeUrl ? td.storeAvailable : td.comingSoon}
                          </span>
                        </div>
                        <p className="text-sm font-medium" style={{ color: appColor }}>
                          {app.tagline}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                      <Button
                        variant="outline"
                        render={
                          <a
                            href={app.productPageUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          />
                        }
                      >
                        <Globe className="size-4" aria-hidden="true" /> {td.productPage}{" "}
                        <ExternalLink className="size-3.5" aria-hidden="true" />
                      </Button>

                      {app.storeUrl ? (
                        <Button
                          render={
                            <a
                              href={app.storeUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                            />
                          }
                        >
                          <Download className="size-4" aria-hidden="true" /> {td.storeAvailable}{" "}
                          <ExternalLink className="size-3.5" aria-hidden="true" />
                        </Button>
                      ) : (
                        <Button
                          type="button"
                          variant="outline"
                          disabled
                          className="opacity-70 cursor-not-allowed"
                        >
                          <Clock className="size-4" aria-hidden="true" /> {td.storeAvailable} · {td.comingSoon}
                        </Button>
                      )}
                    </div>
                  </div>

                  <p className="text-on-surface-variant text-sm md:text-base leading-relaxed">
                    {app.description}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/10">
                    <div className="space-y-3">
                      <h4 className="text-xs uppercase tracking-wider font-semibold text-on-surface-variant">
                        {td.highlightsTitle}
                      </h4>
                      <ul className="space-y-2">
                        {app.highlights.map((h, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-sm text-on-surface"
                          >
                            <CheckCircle2
                              className="size-4 shrink-0 mt-0.5"
                              style={{ color: appColor }}
                            />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-3">
                      <h4 className="text-xs uppercase tracking-wider font-semibold text-on-surface-variant">
                        {td.techTitle}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {app.technologies.map((tech) => (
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
