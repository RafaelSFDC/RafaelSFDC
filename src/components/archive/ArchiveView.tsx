import HeroHeader from "@/components/header";
import Footer from "@/components/footer";
import { Section } from "@/components/Section";
import { Badge } from "@/components/ui/badge";
import { getProjects } from "@/data/projects";
import { getSites } from "@/data/sites";
import { sistemas } from "@/data/sistemas";
import type { Locale } from "@/i18n/translations";
import { ArrowLeft, ExternalLink } from "lucide-react";

interface ArchiveViewProps {
  lang: Locale;
  alternateUrl: string;
}

interface ArchiveRow {
  year: number;
  title: string;
  category: string;
  context: string;
  stack: string[];
  linkLabel: string;
  href: string;
  external?: boolean;
}

export default function ArchiveView({ lang, alternateUrl }: ArchiveViewProps) {
  const isEn = lang === "en";
  const homeUrl = isEn ? "/en" : "/";
  const advisoryUrl = isEn ? "/en/advisory" : "/servicos";
  const projectBase = isEn ? "/en/projects" : "/projetos";

  const saasRows: ArchiveRow[] = getProjects(lang).map((p) => ({
    year: p.year,
    title: p.title,
    category: p.category,
    context: p.description,
    stack: p.technologies.slice(0, 4).map((t) => t.name),
    linkLabel: isEn ? "Case Study →" : "Detalhes →",
    href: `${projectBase}/${p.id}`,
  }));

  const edgekitRow: ArchiveRow = {
    year: 2026,
    title: "Edgekit (5 Modules)",
    category: "Open-Source BaaS",
    context: isEn
      ? "Modular serverless BaaS suite on Cloudflare Edge (Platform, Auth, Storage, Queue, Events)."
      : "Suíte modular de BaaS serverless na Cloudflare Edge (Platform, Auth, Storage, Queue, Events).",
    stack: ["Cloudflare Workers", "D1 SQLite", "Durable Objects", "R2"],
    linkLabel: isEn ? "Suite Hub →" : "Ver Suíte →",
    href: `${projectBase}/edgekit`,
  };

  const dioramaRow: ArchiveRow = {
    year: 2026,
    title: isEn ? "Diorama (5 Desktop Apps)" : "Diorama (5 Apps Desktop)",
    category: isEn ? "Windows Desktop Suite" : "Suíte Desktop Windows",
    context: isEn
      ? "Native, local-first Windows 10/11 desktop suite built with Tauri 2 + Rust (Gallery, Updater, Rig, Care, Desktop)."
      : "Suíte nativa e local-first para Windows 10/11 em Tauri 2 + Rust (Gallery, Updater, Rig, Care, Desktop).",
    stack: ["Tauri 2", "Rust", "React 19", "SQLite"],
    linkLabel: isEn ? "Suite Hub →" : "Ver Suíte →",
    href: `${projectBase}/diorama`,
  };

  const systemsRows: ArchiveRow[] = sistemas.map((s) => ({
    year: s.year,
    title: s.title,
    category: s.category,
    context: s.description,
    stack: s.technologies.slice(0, 4).map((t) => t.name),
    linkLabel: s.codeUrl ? "GitHub ↗" : isEn ? "Advisory →" : "Serviços →",
    href: s.codeUrl || advisoryUrl,
    external: Boolean(s.codeUrl),
  }));

  const clientRows: ArchiveRow[] = getSites(lang).map((s) => ({
    year: s.year,
    title: s.title,
    category: s.category,
    context: s.description,
    stack: s.technologies.slice(0, 4).map((t) => t.name),
    linkLabel: s.demoUrl ? (isEn ? "Live ↗" : "Visitar ↗") : isEn ? "Advisory →" : "Serviços →",
    href: s.demoUrl || advisoryUrl,
    external: Boolean(s.demoUrl),
  }));

  const rows: ArchiveRow[] = [
    ...saasRows,
    dioramaRow,
    edgekitRow,
    ...systemsRows,
    ...clientRows,
  ].sort((a, b) => b.year - a.year);

  return (
    <div className="min-h-screen bg-background text-on-surface overflow-x-hidden selection:bg-surface-tint/30">
      <HeroHeader lang={lang} isSubpage alternateUrl={alternateUrl} />

      <main className="relative flex flex-col pt-16">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[700px] glow-bg -z-10 pointer-events-none" />

        <Section
          variant="default"
          spacing="compact"
          className="pt-12 md:pt-16"
          containerClassName="space-y-8"
        >
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-on-surface-variant"
          >
            <a href={homeUrl} className="hover:text-foreground transition-colors">
              {isEn ? "Home" : "Início"}
            </a>
            <span>/</span>
            <span className="text-foreground font-medium">{isEn ? "Archive" : "Arquivo"}</span>
          </nav>

          <header className="space-y-4 max-w-3xl">
            <Badge
              variant="outline"
              className="rounded-full bg-surface-tint/10 border-surface-tint/30 text-surface-tint px-3 py-1 text-xs uppercase tracking-wider"
            >
              {isEn ? "Complete Project Index" : "Índice Completo de Projetos"}
            </Badge>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
              {isEn ? "Project & Systems Archive" : "Arquivo de Projetos & Sistemas"}
            </h1>
            <p className="text-base text-on-surface-variant leading-relaxed">
              {isEn
                ? "Chronological record of SaaS platforms, open-source infrastructure, white-label systems, and client deliveries."
                : "Registro cronológico de plataformas SaaS, infraestrutura open-source, sistemas white-label e entregas comerciais para clientes."}
            </p>
            <div className="pt-1">
              <a
                href={homeUrl}
                className="inline-flex items-center gap-2 text-sm text-on-surface-variant hover:text-surface-tint transition-colors"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                <span>{isEn ? "Back to Featured Work" : "Voltar aos Destaques"}</span>
              </a>
            </div>
          </header>
        </Section>

        <Section variant="muted" spacing="compact" className="border-b-0">
          <div className="glass-card rounded-xl border border-white/10 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="border-b border-white/10 bg-white/[0.02]">
                <tr>
                  <th className="px-5 py-3.5 text-[11px] font-mono uppercase tracking-wider text-surface-tint">
                    {isEn ? "Year" : "Ano"}
                  </th>
                  <th className="px-5 py-3.5 text-[11px] font-mono uppercase tracking-wider text-surface-tint">
                    {isEn ? "Project" : "Projeto"}
                  </th>
                  <th className="px-5 py-3.5 text-[11px] font-mono uppercase tracking-wider text-surface-tint">
                    {isEn ? "Category" : "Categoria"}
                  </th>
                  <th className="px-5 py-3.5 text-[11px] font-mono uppercase tracking-wider text-surface-tint hidden lg:table-cell">
                    {isEn ? "Built With" : "Stack"}
                  </th>
                  <th className="px-5 py-3.5 text-[11px] font-mono uppercase tracking-wider text-surface-tint">
                    {isEn ? "Link" : "Acesso"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-sm">
                {rows.map((row) => (
                  <tr key={row.title} className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-5 py-4 font-mono text-xs text-on-surface-variant whitespace-nowrap">
                      {row.year}
                    </td>
                    <td className="px-5 py-4">
                      <div className="font-semibold text-white">{row.title}</div>
                      <div className="text-xs text-on-surface-variant mt-0.5 max-w-md">
                        {row.context}
                      </div>
                    </td>
                    <td className="px-5 py-4 font-mono text-xs text-on-surface-variant whitespace-nowrap">
                      {row.category}
                    </td>
                    <td className="px-5 py-4 hidden lg:table-cell">
                      <div className="flex flex-wrap gap-1.5">
                        {row.stack.map((tech) => (
                          <span
                            key={tech}
                            className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-on-surface"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap">
                      <a
                        href={row.href}
                        target={row.external ? "_blank" : undefined}
                        rel={row.external ? "noopener noreferrer" : undefined}
                        className="inline-flex items-center gap-1 text-xs font-mono text-surface-tint hover:underline"
                      >
                        <span>{row.linkLabel}</span>
                        {row.external && <ExternalLink className="size-3" aria-hidden="true" />}
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
      </main>

      <Footer lang={lang} />
    </div>
  );
}
