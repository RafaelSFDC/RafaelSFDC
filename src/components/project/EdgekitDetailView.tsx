import type { EdgekitModule } from "@/data/opensource";
import type { ProjectDetails } from "@/types/project";
import { translations, type Locale } from "@/i18n/translations";
import HeroHeader from "@/components/header";
import Footer from "@/components/footer";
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
  const opensourceSectionUrl = lang === "en" ? "/en/#opensource" : "/#opensource";
  const projectBasePath = lang === "en" ? "/en/projects" : "/projetos";

  return (
    <div className="min-h-screen bg-background text-on-surface overflow-x-hidden selection:bg-surface-tint/30">
      <HeroHeader lang={lang} isSubpage alternateUrl={alternateUrl} />

      <main className="relative pt-28 pb-20 md:pt-32 md:pb-section-gap">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[900px] glow-bg -z-10 pointer-events-none" />

        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop space-y-14">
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

          {/* Modules Full List (all rendered in static HTML for SEO) */}
          <section className="space-y-6">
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
          </section>

          {/* Other Projects */}
          {otherProjects.length > 0 && (
            <section className="space-y-6 pt-4">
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
            </section>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
