import { getDioramaApps } from "@/data/diorama";
import { getEdgekitModules } from "@/data/opensource";
import { getProjects } from "@/data/projects";
import type { Locale } from "@/i18n/translations";

function toUrl(siteUrl: string, path: string): string {
  return new URL(path, siteUrl).toString();
}

export function buildLlmsIndex(siteUrl: string, lang: Locale): string {
  const projects = getProjects(lang);
  const dioramaApps = getDioramaApps(lang);
  const edgekitModules = getEdgekitModules(lang);

  if (lang === "pt") {
    const projectLinks = projects
      .map(
        (p) =>
          `- [${p.title} — Estudo de Caso](${toUrl(siteUrl, `/projetos/${p.id}`)}): ${p.description}`
      )
      .join("\n");

    const dioramaLinks = dioramaApps
      .map(
        (app) =>
          `- [${app.name}](${app.productPageUrl}): ${app.tagline}${app.storeUrl ? ` ([Microsoft Store](${app.storeUrl}))` : " (Em breve)"}`
      )
      .join("\n");

    const moduleLinks = edgekitModules
      .map((m) => `- [${m.name}](${m.githubUrl}): ${m.tagline}`)
      .join("\n");

    return [
      "# Rafael SFDC — Portfólio & Perfil Profissional",
      "",
      "> Engenheiro Full-Stack especializado em TanStack Start, React 19, TypeScript, Cloudflare Edge (Workers, D1, R2, Durable Objects), Astro, Tauri/Rust, performance web e SEO técnico.",
      "",
      "## Idiomas & Versões",
      `- [Versão Principal em Inglês (llms.txt)](${toUrl(siteUrl, "/llms.txt")}): Índice canônico em inglês`,
      `- [Documentação Técnica Completa (llms-full.txt)](${toUrl(siteUrl, "/llms-full.txt")}): Arquitetura detalhada do Edgekit e estudos de caso SaaS`,
      "",
      "## Resumo Profissional",
      "- Nome: Rafael Silva Ferreira de Carvalho (Rafael SFDC)",
      "- Especialidade: Engenharia Full-Stack, SaaS Multi-Tenant, Cloudflare Edge e SEO Técnico",
      "- Localização: Rio de Janeiro, Brasil (UTC-3)",
      "- E-mail: rafaelsfcarvalho@outlook.com",
      `- [Portfólio (PT-BR)](${toUrl(siteUrl, "/")})`,
      `- [Portfolio (EN)](${toUrl(siteUrl, "/en")})`,
      "- [GitHub](https://github.com/RafaelSFDC)",
      "- [LinkedIn](https://www.linkedin.com/in/rafael-silva-ferreira-de-carvalho)",
      `- [Currículo em Markdown](${toUrl(siteUrl, "/Curriculo_Rafael_Carvalho.md")})`,
      `- [Currículo em PDF](${toUrl(siteUrl, "/Curriculo_Rafael_Carvalho.pdf")})`,
      "",
      "## Estudos de Caso & Produtos SaaS",
      projectLinks,
      "",
      "## Apps Desktop — Família Diorama",
      `- [Diorama — Visão Geral & Aplicativos](${toUrl(siteUrl, "/projetos/diorama")}): Suíte nativa para Windows 10/11 em Tauri 2 + Rust (https://diorama.rafaelsfcarvalho.com/).`,
      dioramaLinks,
      "",
      "## Open-Source — Ecossistema Edgekit",
      `- [Edgekit — Visão Geral & Arquitetura](${toUrl(siteUrl, "/projetos/edgekit")}): Suíte modular de Backend-as-a-Service (BaaS) serverless na Cloudflare Edge com custo zero em idle.`,
      moduleLinks,
      "",
      "## Seções & Páginas",
      `- [Produtos](${toUrl(siteUrl, "/#projetos")})`,
      `- [Diorama](${toUrl(siteUrl, "/#diorama")})`,
      `- [Open-Source](${toUrl(siteUrl, "/#opensource")})`,
      `- [Serviços & Entregas de Clientes](${toUrl(siteUrl, "/servicos")})`,
      `- [Arquivo de Projetos](${toUrl(siteUrl, "/arquivo")})`,
      `- [Habilidades Técnicas](${toUrl(siteUrl, "/#habilidades")})`,
      `- [Sobre](${toUrl(siteUrl, "/#sobre")})`,
      `- [Contato](${toUrl(siteUrl, "/#contato")})`,
      "",
    ].join("\n");
  }

  const projectLinks = projects
    .map(
      (p) =>
        `- [${p.title} — Case Study](${toUrl(siteUrl, `/en/projects/${p.id}`)}): ${p.description}`
    )
    .join("\n");

  const dioramaLinks = dioramaApps
    .map(
      (app) =>
        `- [${app.name}](${app.productPageUrl}): ${app.tagline}${app.storeUrl ? ` ([Microsoft Store](${app.storeUrl}))` : " (Coming soon)"}`
    )
    .join("\n");

  const moduleLinks = edgekitModules
    .map((m) => `- [${m.name}](${m.githubUrl}): ${m.tagline}`)
    .join("\n");

  return [
    "# Rafael SFDC — Engineering Portfolio & Technical Profile",
    "",
    "> Full-Stack & Edge Systems Engineer specializing in TanStack Start, React 19, TypeScript, Cloudflare Edge (Workers, D1, R2, Durable Objects), Astro, Tauri/Rust, web performance, and technical SEO.",
    "",
    "## Languages & Extended Documentation",
    `- [Portuguese Index (llms-pt.txt)](${toUrl(siteUrl, "/llms-pt.txt")}): Versão em português (PT-BR)`,
    `- [Full Technical Context (llms-full.txt)](${toUrl(siteUrl, "/llms-full.txt")}): Detailed Edgekit module specifications and SaaS engineering decisions`,
    "",
    "## Professional Profile",
    "- Name: Rafael Silva Ferreira de Carvalho (Rafael SFDC)",
    "- Focus: Multi-Tenant SaaS Architecture, Cloudflare Edge Systems, Web Performance & Technical SEO",
    "- Location: Rio de Janeiro, Brazil (UTC-3, daily overlap with US Eastern & Pacific hours)",
    "- Email: rafaelsfcarvalho@outlook.com",
    `- [Portfolio (EN)](${toUrl(siteUrl, "/en")})`,
    `- [Portfólio (PT-BR)](${toUrl(siteUrl, "/")})`,
    "- [GitHub](https://github.com/RafaelSFDC)",
    "- [LinkedIn](https://www.linkedin.com/in/rafael-silva-ferreira-de-carvalho)",
    `- [Resume PDF (EN / ATS)](${toUrl(siteUrl, "/Rafael_Carvalho_Resume_EN.pdf")})`,
    `- [Resume Markdown (PT-BR)](${toUrl(siteUrl, "/Curriculo_Rafael_Carvalho.md")})`,
    "",
    "## SaaS Case Studies",
    projectLinks,
    "",
    "## Desktop Apps — Diorama Ecosystem",
    `- [Diorama — Overview & Apps](${toUrl(siteUrl, "/en/projects/diorama")}): Native Windows 10/11 suite built with Tauri 2 + Rust (https://diorama.rafaelsfcarvalho.com/en).`,
    dioramaLinks,
    "",
    "## Open-Source — Edgekit Ecosystem",
    `- [Edgekit — Architecture Overview](${toUrl(siteUrl, "/en/projects/edgekit")}): Modular serverless Backend-as-a-Service (BaaS) suite on Cloudflare Edge with zero idle compute cost.`,
    moduleLinks,
    "",
    "## Portfolio Pages & Sections",
    `- [Products](${toUrl(siteUrl, "/en#projects")})`,
    `- [Diorama](${toUrl(siteUrl, "/en#diorama")})`,
    `- [Open-Source](${toUrl(siteUrl, "/en#opensource")})`,
    `- [Advisory & Client Work](${toUrl(siteUrl, "/en/advisory")})`,
    `- [Project Archive](${toUrl(siteUrl, "/en/archive")})`,
    `- [Technical Skills](${toUrl(siteUrl, "/en#skills")})`,
    `- [About](${toUrl(siteUrl, "/en#about")})`,
    `- [Contact](${toUrl(siteUrl, "/en#contact")})`,
    "",
  ].join("\n");
}

export function buildLlmsFull(siteUrl: string): string {
  const projects = getProjects("en");
  const dioramaApps = getDioramaApps("en");
  const edgekitModules = getEdgekitModules("en");

  const projectSections = projects.map((project) => {
    const cs = project.caseStudy;
    const lines: string[] = [
      `## ${project.title} (${project.year})`,
      `- Canonical Case Study (EN): ${toUrl(siteUrl, `/en/projects/${project.id}`)}`,
      `- Estudo de Caso (PT-BR): ${toUrl(siteUrl, `/projetos/${project.id}`)}`,
      ...(project.demoUrl ? [`- Live URL: ${project.demoUrl}`] : []),
      `- Category: ${project.category}`,
      `- Summary: ${project.longDescription}`,
    ];

    if (cs) {
      lines.push("", "### Context & Constraints");
      lines.push(`- Problem: ${cs.context.problem}`);
      lines.push(`- Audience: ${cs.context.audience}`);

      if (cs.scope && cs.scope.length > 0) {
        lines.push("", "### Verified Scope & Metrics");
        for (const item of cs.scope) {
          lines.push(`- ${item.label}: ${item.value}${item.detail ? ` (${item.detail})` : ""}`);
        }
      }

      lines.push("", "### Architecture & Engineering Decisions");
      lines.push(cs.architecture.summary);
      for (const dec of cs.architecture.decisions) {
        lines.push(`- **${dec.title}** — Problem: ${dec.problem} Solution: ${dec.solution}`);
      }

      if (cs.techGroups && cs.techGroups.length > 0) {
        lines.push("", "### Technology Stack");
        for (const group of cs.techGroups) {
          lines.push(`- ${group.category}: ${group.items.join(", ")}`);
        }
      }
    }

    lines.push("");
    return lines.join("\n");
  });

  const dioramaSections = dioramaApps.map((app) =>
    [
      `### ${app.name} (${app.badge})`,
      `- Product Page: ${app.productPageUrl}`,
      `- Microsoft Store: ${app.storeUrl ?? "Coming soon"}`,
      `- Tagline: ${app.tagline}`,
      `- Description: ${app.description}`,
      `- Technologies: ${app.technologies.join(", ")}`,
      "- Key Capabilities:",
      ...app.highlights.map((h) => `  - ${h}`),
      "",
    ].join("\n")
  );

  const edgekitSections = edgekitModules.map((mod) =>
    [
      `### ${mod.name} (${mod.badge})`,
      `- Repository: ${mod.githubUrl}`,
      `- Tagline: ${mod.tagline}`,
      `- Description: ${mod.description}`,
      `- Technologies: ${mod.technologies.join(", ")}`,
      "- Key Capabilities:",
      ...mod.highlights.map((h) => `  - ${h}`),
      "",
    ].join("\n")
  );

  return [
    "# Rafael SFDC — Full Technical Context & Edgekit Documentation",
    "",
    "> Authoritative technical summary of Rafael Silva Ferreira de Carvalho's production SaaS platforms and the Edgekit open-source Cloudflare Edge BaaS suite.",
    "",
    ...projectSections,
    "## Diorama — Native Windows Desktop Suite (Tauri 2 + Rust)",
    `- Overview Page (EN): ${toUrl(siteUrl, "/en/projects/diorama")}`,
    `- Visão Geral (PT-BR): ${toUrl(siteUrl, "/projetos/diorama")}`,
    `- Official Subdomain: https://diorama.rafaelsfcarvalho.com/en`,
    "",
    ...dioramaSections,
    "## Edgekit — Open-Source Cloudflare Edge BaaS Suite",
    `- Overview Page (EN): ${toUrl(siteUrl, "/en/projects/edgekit")}`,
    `- Visão Geral (PT-BR): ${toUrl(siteUrl, "/projetos/edgekit")}`,
    "",
    ...edgekitSections,
  ].join("\n");
}
