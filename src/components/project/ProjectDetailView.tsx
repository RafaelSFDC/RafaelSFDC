import { useState, useCallback } from "react";
import type { ProjectCaseStudy, ProjectDetails } from "@/types/project";
import type { OptimizedImageMap } from "@/lib/optimized-images";
import { translations, type Locale, type Translations } from "@/i18n/translations";
import HeroHeader from "@/components/header";
import Footer from "@/components/footer";
import { Section } from "@/components/Section";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code,
  Cpu,
  Database,
  Download,
  ExternalLink,
  FileText,
  Github,
  Layers,
  Layout as LayoutIcon,
  MessageCircle,
  Smartphone,
  Sparkles,
  Tag,
  Target,
  Users,
  Zap,
} from "lucide-react";

const ICON_MAP: Record<string, React.ElementType> = {
  brain: Sparkles,
  layout: LayoutIcon,
  layers: Layers,
  tag: Tag,
  smartphone: Smartphone,
  "file-text": FileText,
  database: Database,
  github: Github,
  code: Code,
  users: Users,
  zap: Zap,
  sparkles: Sparkles,
};

const getWhatsAppUrl = (projectTitle: string, lang: Locale) => {
  const phone = "5521979674045";
  const text =
    lang === "en"
      ? `Hi Rafael! I saw your project "${projectTitle}" on your portfolio and would like to talk about building something similar.`
      : `Olá Rafael! Vi o seu projeto "${projectTitle}" no seu portfólio e gostaria de conversar sobre um projeto parecido.`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
};

function ProjectGallery({
  images,
  imageAlts,
  title,
  galleryTitle,
  lang,
  imageMap,
}: {
  images: string[];
  imageAlts?: string[];
  title: string;
  galleryTitle: string;
  lang: Locale;
  imageMap?: OptimizedImageMap;
}) {
  const [current, setCurrent] = useState(0);
  const hasMultiple = images.length > 1;

  const prev = useCallback(
    () => setCurrent((c) => (c - 1 + images.length) % images.length),
    [images.length]
  );
  const next = useCallback(
    () => setCurrent((c) => (c + 1) % images.length),
    [images.length]
  );

  const prevLabel = lang === "en" ? "Previous screenshot" : "Captura anterior";
  const nextLabel = lang === "en" ? "Next screenshot" : "Próxima captura";
  const selectLabel = (idx: number) =>
    lang === "en" ? `Select screenshot ${idx + 1}` : `Selecionar captura ${idx + 1}`;

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-xs font-mono uppercase tracking-wider text-on-surface-variant">
          {galleryTitle}
        </h2>
        {hasMultiple && (
          <span className="text-xs font-mono text-on-surface-variant">
            {String(current + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
          </span>
        )}
      </div>

      <div
        className="relative w-full overflow-hidden rounded-xl border border-white/10 bg-black/40"
        style={{ aspectRatio: "16/9" }}
      >
        <div
          className="flex h-full transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {images.map((src, i) => {
            const opt = src ? imageMap?.[src] : undefined;
            return (
              <div key={src + i} className="relative h-full w-full shrink-0">
                <img
                  src={opt?.src ?? (src || "/placeholder.svg")}
                  srcSet={opt?.srcSet || undefined}
                  sizes={opt ? "(max-width: 1023px) calc(100vw - 2.5rem), 1152px" : undefined}
                  alt={imageAlts?.[i] || `${title} — ${galleryTitle} (${i + 1})`}
                  width={opt?.width}
                  height={opt?.height}
                  loading={i === 0 ? "eager" : "lazy"}
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            );
          })}
        </div>

        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label={prevLabel}
              className="absolute left-3 top-1/2 -translate-y-1/2 size-10 rounded-full bg-black/75 border border-white/15 text-white flex items-center justify-center hover:bg-black/90 transition-colors cursor-pointer"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label={nextLabel}
              className="absolute right-3 top-1/2 -translate-y-1/2 size-10 rounded-full bg-black/75 border border-white/15 text-white flex items-center justify-center hover:bg-black/90 transition-colors cursor-pointer"
            >
              <ChevronRight className="size-5" />
            </button>
          </>
        )}
      </div>

      {hasMultiple && (
        <div className="flex items-center justify-center gap-2 pt-1">
          {images.map((src, i) => (
            <button
              key={src + i}
              type="button"
              onClick={() => setCurrent(i)}
              aria-label={selectLabel(i)}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                i === current ? "w-8 bg-surface-tint" : "w-2 bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}

function CaseStudySections({
  caseStudy,
  project,
  tp,
}: {
  caseStudy: ProjectCaseStudy;
  project: ProjectDetails;
  tp: Translations["projectPage"];
}) {
  return (
    <>
      {/* Engineering Scope & Footprint (Semantic HTML Table) */}
      {caseStudy.scope && caseStudy.scope.length > 0 && (
        <section aria-labelledby="scope-heading" className="space-y-3">
          <h2
            id="scope-heading"
            className="text-xs font-mono uppercase tracking-wider text-on-surface-variant"
          >
            {tp.scopeTitle}
          </h2>
          <div className="glass-card rounded-xl border border-white/10 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="border-b border-white/10 bg-white/[0.02]">
                <tr>
                  <th className="px-5 py-3 text-[11px] font-mono uppercase tracking-wider text-surface-tint">
                    {tp.scopeMetricCol}
                  </th>
                  <th className="px-5 py-3 text-[11px] font-mono uppercase tracking-wider text-surface-tint">
                    {tp.scopeValueCol}
                  </th>
                  <th className="px-5 py-3 text-[11px] font-mono uppercase tracking-wider text-surface-tint">
                    {tp.scopeDetailCol}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-sm">
                {caseStudy.scope.map((item) => (
                  <tr key={item.label} className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-5 py-3.5 font-mono text-xs text-on-surface-variant whitespace-nowrap">
                      {item.label}
                    </td>
                    <td className="px-5 py-3.5 font-semibold text-white whitespace-nowrap">
                      {item.value}
                    </td>
                    <td className="px-5 py-3.5 text-on-surface-variant">
                      {item.detail || "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Problem & Context */}
      <section aria-labelledby="context-heading" className="space-y-6">
        <h2 id="context-heading" className="font-headline-md text-2xl md:text-3xl font-bold text-white">
          {tp.contextTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
          <div className="glass-card rounded-xl p-6 md:p-8 border border-white/10 space-y-3">
            <div className="flex items-center gap-2.5 text-surface-tint">
              <Target className="size-4 shrink-0" />
              <h3 className="text-xs font-mono uppercase tracking-wider font-semibold">
                {tp.problemLabel}
              </h3>
            </div>
            <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
              {caseStudy.context.problem}
            </p>
          </div>

          <div className="glass-card rounded-xl p-6 md:p-8 border border-white/10 space-y-3">
            <div className="flex items-center gap-2.5 text-surface-tint">
              <Users className="size-4 shrink-0" />
              <h3 className="text-xs font-mono uppercase tracking-wider font-semibold">
                {tp.audienceLabel}
              </h3>
            </div>
            <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
              {caseStudy.context.audience}
            </p>
          </div>
        </div>
      </section>

      {/* Core Capabilities */}
      <section aria-labelledby="capabilities-heading" className="space-y-6">
        <h2
          id="capabilities-heading"
          className="font-headline-md text-2xl md:text-3xl font-bold text-white"
        >
          {tp.capabilitiesTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
          {caseStudy.capabilities.map((group, idx) => (
            <article
              key={group.title}
              className="glass-card rounded-xl p-6 md:p-8 border border-white/10 flex flex-col justify-between gap-5"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-surface-tint">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-bold text-lg md:text-xl text-white">{group.title}</h3>
                </div>
                {group.summary && (
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {group.summary}
                  </p>
                )}
              </div>

              <ul className="space-y-3 pt-4 border-t border-white/10">
                {group.items.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm text-on-surface leading-relaxed"
                  >
                    <CheckCircle2 className="size-4 text-surface-tint shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Architecture & Engineering Decisions */}
      <section aria-labelledby="architecture-heading" className="space-y-6">
        <div className="space-y-4">
          <h2
            id="architecture-heading"
            className="font-headline-md text-2xl md:text-3xl font-bold text-white"
          >
            {tp.architectureTitle}
          </h2>
          <div className="glass-card rounded-xl p-6 md:p-8 border border-white/10 border-l-2 border-l-surface-tint flex items-start gap-4">
            <Cpu className="size-5 text-surface-tint shrink-0 mt-1" />
            <p className="text-sm sm:text-base text-on-surface leading-relaxed">
              {caseStudy.architecture.summary}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter">
          {caseStudy.architecture.decisions.map((decision) => (
            <article
              key={decision.title}
              className="glass-card rounded-xl p-6 md:p-7 border border-white/10 space-y-4"
            >
              <h3 className="font-bold text-base md:text-lg text-white leading-snug">
                {decision.title}
              </h3>

              <div className="space-y-3 text-sm leading-relaxed">
                <div className="space-y-1">
                  <span className="inline-block text-[11px] font-mono uppercase tracking-wider text-on-surface-variant">
                    {tp.decisionProblemLabel}
                  </span>
                  <p className="text-on-surface-variant">{decision.problem}</p>
                </div>

                {decision.discarded && (
                  <div className="space-y-1 pt-3 border-t border-white/10">
                    <span className="inline-block text-[11px] font-mono uppercase tracking-wider text-amber-300/90">
                      {tp.decisionDiscardedLabel}
                    </span>
                    <p className="text-on-surface-variant">{decision.discarded}</p>
                  </div>
                )}

                <div className="space-y-1 pt-3 border-t border-white/10">
                  <span className="inline-block text-[11px] font-mono uppercase tracking-wider text-surface-tint">
                    {tp.decisionSolutionLabel}
                  </span>
                  <p className="text-on-surface">{decision.solution}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Tech Stack */}
      <section aria-labelledby="tech-heading" className="space-y-6">
        <h2 id="tech-heading" className="font-headline-md text-2xl font-bold text-white">
          {tp.techStackTitle}
        </h2>
        {caseStudy.techGroups && caseStudy.techGroups.length > 0 ? (
          <div className="glass-card rounded-xl p-6 md:p-8 border border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {caseStudy.techGroups.map((group) => (
              <div key={group.category} className="space-y-3">
                <h3 className="text-xs font-mono uppercase tracking-wider text-surface-tint font-semibold">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Badge
                      key={item}
                      variant="outline"
                      className="rounded-full bg-white/5 border-white/15 text-on-surface px-3 py-1 text-xs font-medium"
                    >
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="glass-card rounded-xl p-6 md:p-8 border border-white/10 flex flex-wrap gap-2.5">
            {project.technologies.map((tech) => (
              <Badge
                key={tech.name}
                variant="outline"
                className="rounded-full bg-white/5 border-white/15 text-on-surface px-3.5 py-1.5 text-xs sm:text-sm font-medium"
              >
                {tech.name}
              </Badge>
            ))}
          </div>
        )}
      </section>
    </>
  );
}

function LegacyProjectSections({
  project,
  tp,
}: {
  project: ProjectDetails;
  tp: Translations["projectPage"];
}) {
  return (
    <>
      {project.longDescription && (
        <section className="glass-card rounded-xl p-6 md:p-10 border border-white/10 space-y-4">
          <h2 className="font-headline-md text-2xl font-bold text-white">{tp.aboutTitle}</h2>
          <p className="text-on-surface-variant leading-relaxed text-base md:text-lg">
            {project.longDescription}
          </p>
        </section>
      )}

      {project.highlights && project.highlights.length > 0 && (
        <section className="space-y-6">
          <h2 className="font-headline-md text-2xl font-bold text-white">
            {tp.highlightsTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {project.highlights.map((item) => {
              const Icon = (item.icon && ICON_MAP[item.icon]) || Sparkles;
              return (
                <div
                  key={item.title}
                  className="glass-card rounded-xl p-6 border border-white/10 space-y-3"
                >
                  <div className="size-10 rounded-lg bg-surface-tint/10 border border-surface-tint/25 flex items-center justify-center text-surface-tint">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="font-bold text-lg text-white">{item.title}</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {((project.features && project.features.length > 0) ||
        (project.challenges && project.challenges.length > 0)) && (
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-gutter">
          {project.features && project.features.length > 0 && (
            <div className="glass-card rounded-xl p-6 md:p-8 border border-white/10 space-y-5">
              <h2 className="font-headline-md text-xl md:text-2xl font-bold text-white">
                {tp.featuresTitle}
              </h2>
              <ul className="space-y-3">
                {project.features.map((feature, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm md:text-base text-on-surface-variant"
                  >
                    <CheckCircle2 className="size-4 text-surface-tint shrink-0 mt-1" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.challenges && project.challenges.length > 0 && (
            <div className="glass-card rounded-xl p-6 md:p-8 border border-white/10 space-y-5">
              <h2 className="font-headline-md text-xl md:text-2xl font-bold text-white">
                {tp.challengesTitle}
              </h2>
              <ul className="space-y-3">
                {project.challenges.map((challenge, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm md:text-base text-on-surface-variant"
                  >
                    <Zap className="size-4 text-surface-tint shrink-0 mt-1" />
                    <span>{challenge}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      <section className="glass-card rounded-xl p-6 md:p-8 border border-white/10 space-y-4">
        <h2 className="font-headline-md text-xl md:text-2xl font-bold text-white">
          {tp.techStackTitle}
        </h2>
        <div className="flex flex-wrap gap-2.5">
          {project.technologies.map((tech) => (
            <Badge
              key={tech.name}
              variant="outline"
              className="rounded-full bg-white/5 border-white/15 text-on-surface px-3.5 py-1.5 text-xs sm:text-sm font-medium"
            >
              {tech.name}
            </Badge>
          ))}
        </div>
      </section>
    </>
  );
}

interface ProjectDetailViewProps {
  project: ProjectDetails;
  otherProjects: ProjectDetails[];
  lang?: Locale;
  alternateUrl: string;
  imageMap?: OptimizedImageMap;
}

export default function ProjectDetailView({
  project,
  otherProjects,
  lang = "pt",
  alternateUrl,
  imageMap,
}: ProjectDetailViewProps) {
  const t = translations[lang];
  const tp = t.projectPage;
  const homeUrl = lang === "en" ? "/en" : "/";
  const projectsSectionUrl = lang === "en" ? "/en#projects" : "/#projetos";
  const projectBasePath = lang === "en" ? "/en/projects" : "/projetos";
  const galleryImages =
    project.images && project.images.length > 0 ? project.images : [project.image];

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
            <a href={projectsSectionUrl} className="hover:text-foreground transition-colors">
              {tp.projectsBreadcrumb}
            </a>
            <span>/</span>
            <span className="text-foreground font-medium">{project.title}</span>
          </nav>

          {/* Hero */}
          <header className="space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <Badge
                variant="outline"
                className="rounded-full bg-surface-tint/10 border-surface-tint/30 text-surface-tint px-3 py-1 text-xs uppercase tracking-wider"
              >
                {project.category}
              </Badge>
              <span className="text-xs font-mono text-on-surface-variant">{project.year}</span>
              <time
                dateTime="2026-11-30"
                className="text-xs font-mono text-on-surface-variant"
              >
                · {lang === "en" ? "Updated 2026-11-30" : "Atualizado em 2026-11-30"}
              </time>
            </div>

            <div className="space-y-4 max-w-4xl">
              <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
                {project.title}
              </h1>
              {project.tagline && (
                <p className="text-lg sm:text-xl text-surface-tint font-medium">
                  {project.tagline}
                </p>
              )}
              <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed">
                {project.description}
              </p>
            </div>

            {project.caseStudy && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-4xl">
                <div className="rounded-lg border border-white/10 bg-white/[0.02] px-4 py-3">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-surface-tint">
                    {tp.roleLabel}
                  </div>
                  <div className="text-sm font-medium text-white mt-0.5">
                    {project.caseStudy.role}
                  </div>
                </div>
                <div className="rounded-lg border border-white/10 bg-white/[0.02] px-4 py-3">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-surface-tint">
                    {tp.statusLabel}
                  </div>
                  <div className="text-sm font-medium text-white mt-0.5">
                    {project.caseStudy.operationStatus}
                  </div>
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-3 pt-2">
              {project.demoUrl && (
                <Button
                  size="lg"
                  render={<a href={project.demoUrl} target="_blank" rel="noopener noreferrer" />}
                >
                  <ExternalLink className="size-4" /> {tp.visitSite}
                </Button>
              )}
              {project.storeUrl && (
                <Button
                  variant="outline"
                  size="lg"
                  render={<a href={project.storeUrl} target="_blank" rel="noopener noreferrer" />}
                >
                  <Download className="size-4" /> Microsoft Store
                </Button>
              )}
              <Button
                variant="outline"
                size="lg"
                render={
                  <a
                    href={getWhatsAppUrl(project.title, lang)}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                <MessageCircle className="size-4" /> {tp.talkAboutProject}
              </Button>
              <Button variant="ghost" size="lg" render={<a href={projectsSectionUrl} />}>
                <ArrowLeft className="size-4" /> {tp.backToPortfolio}
              </Button>
            </div>
          </header>

          {/* Answer-First Executive Architecture Summary */}
          {project.caseStudy?.executiveSummary && (
            <section
              aria-labelledby="executive-summary-heading"
              className="glass-card rounded-xl p-6 md:p-8 border border-white/10 border-l-2 border-l-surface-tint space-y-2.5"
            >
              <h2
                id="executive-summary-heading"
                className="text-xs font-mono uppercase tracking-wider text-surface-tint font-semibold"
              >
                {tp.executiveSummaryTitle}
              </h2>
              <p className="text-sm sm:text-base text-on-surface leading-relaxed">
                {project.caseStudy.executiveSummary}
              </p>
            </section>
          )}

          {/* Gallery */}
          <ProjectGallery
            images={galleryImages}
            imageAlts={project.imageAlts}
            title={project.title}
            galleryTitle={tp.galleryTitle}
            lang={lang}
            imageMap={imageMap}
          />
        </Section>

        {/* Case Study or Legacy Sections */}
        <Section
          variant="muted"
          spacing="compact"
          containerClassName="space-y-14"
        >
          {project.caseStudy ? (
            <CaseStudySections caseStudy={project.caseStudy} project={project} tp={tp} />
          ) : (
            <LegacyProjectSections project={project} tp={tp} />
          )}
        </Section>

        {/* Bottom CTA */}
        <Section variant="default" spacing="compact">
          <div className="glass-card rounded-xl p-8 md:p-12 border border-surface-tint/20 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h2 className="font-headline-md text-2xl md:text-3xl font-bold text-white">
                {tp.ctaTitle}
              </h2>
              <p className="text-on-surface-variant text-sm md:text-base">
                {tp.ctaDescription}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              {project.demoUrl && (
                <Button
                  variant="outline"
                  size="lg"
                  render={<a href={project.demoUrl} target="_blank" rel="noopener noreferrer" />}
                >
                  <ExternalLink className="size-4" /> {tp.visitSite}
                </Button>
              )}
              {project.storeUrl && (
                <Button
                  variant="outline"
                  size="lg"
                  render={<a href={project.storeUrl} target="_blank" rel="noopener noreferrer" />}
                >
                  <Download className="size-4" /> Microsoft Store
                </Button>
              )}
              <Button
                size="lg"
                render={
                  <a
                    href={getWhatsAppUrl(project.title, lang)}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                <MessageCircle className="size-4" /> {tp.talkAboutProject}
              </Button>
            </div>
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
                    className="glass-card rounded-xl p-6 border border-white/10 hover:border-surface-tint/40 transition-all group flex items-center justify-between gap-4"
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
