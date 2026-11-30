import type { Locale } from "@/i18n/translations";
import type { ProjectDetails } from "@/types/project";

export const DEFAULT_SITE_URL = "https://rafaelsfcarvalho.com";

export function getSiteUrl(raw?: string): string {
  return (raw || DEFAULT_SITE_URL).replace(/\/+$/, "");
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function getPersonSummary(siteUrl: string) {
  return {
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: "Rafael SFDC",
    alternateName: "Rafael Silva Ferreira de Carvalho",
    url: siteUrl,
  };
}

export interface BaseGraphOptions {
  siteUrl: string;
  canonicalUrl: string;
  title: string;
  htmlLang: string;
  jobTitle: string;
  isProfilePage?: boolean;
}

export function buildBaseGraph({
  siteUrl,
  canonicalUrl,
  title,
  htmlLang,
  jobTitle,
  isProfilePage = false,
}: BaseGraphOptions) {
  const websiteId = `${siteUrl}/#website`;
  const personId = `${siteUrl}/#person`;

  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebSite",
      "@id": websiteId,
      name: "Rafael SFDC",
      url: siteUrl,
      inLanguage: htmlLang,
    },
    {
      "@type": "Person",
      "@id": personId,
      name: "Rafael SFDC",
      alternateName: "Rafael Silva Ferreira de Carvalho",
      jobTitle,
      url: siteUrl,
      email: "mailto:rafaelsfcarvalho@outlook.com",
      sameAs: [
        "https://github.com/RafaelSFDC",
        "https://www.linkedin.com/in/rafael-silva-ferreira-de-carvalho",
      ],
      hasOccupation: {
        "@type": "Occupation",
        name: jobTitle,
        occupationalCategory: "Software Engineer",
        skills:
          "React 19, TanStack Start, TypeScript, Astro, Cloudflare Workers, Cloudflare D1, Cloudflare R2, Durable Objects, Tauri, Rust, Technical SEO, Multi-Tenant SaaS",
      },
      knowsAbout: [
        "Full-Stack Development",
        "TanStack Start",
        "React 19",
        "TypeScript",
        "Astro",
        "Cloudflare Workers",
        "Cloudflare D1",
        "Cloudflare R2",
        "Cloudflare Durable Objects",
        "Tauri",
        "Rust",
        "Technical SEO",
        "Multi-Tenant SaaS Architecture",
        "Backend-as-a-Service",
      ],
    },
  ];

  if (isProfilePage) {
    graph.push({
      "@type": "ProfilePage",
      "@id": `${canonicalUrl}#profile`,
      url: canonicalUrl,
      name: title,
      inLanguage: htmlLang,
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": personId },
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export interface ProjectGraphOptions {
  siteUrl: string;
  canonicalPath: string;
  lang: Locale;
  kind: "project" | "edgekit";
  pageTitle: string;
  pageDescription: string;
  projectImageUrl: string;
  project: ProjectDetails | null;
  homePath: string;
  sectionPath: string;
  homeLabel: string;
  sectionLabel: string;
  datePublished: string;
  dateModified: string;
}

export function buildProjectPageGraph({
  siteUrl,
  canonicalPath,
  lang,
  kind,
  pageTitle,
  pageDescription,
  projectImageUrl,
  project,
  homePath,
  sectionPath,
  homeLabel,
  sectionLabel,
  datePublished,
  dateModified,
}: ProjectGraphOptions) {
  const canonicalUrl = new URL(canonicalPath, siteUrl).toString();
  const websiteId = `${siteUrl}/#website`;
  const softwareId = `${canonicalUrl}#software`;
  const articleId = `${canonicalUrl}#article`;
  const inLanguage = lang === "pt" ? "pt-BR" : "en-US";
  const author = getPersonSummary(siteUrl);

  const breadcrumbNode = {
    "@type": "BreadcrumbList",
    "@id": `${canonicalUrl}#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: homeLabel,
        item: new URL(homePath, siteUrl).toString(),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: sectionLabel,
        item: new URL(sectionPath, siteUrl).toString(),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: kind === "edgekit" ? "Edgekit" : project!.title,
        item: canonicalUrl,
      },
    ],
  };

  const featureList =
    kind === "project" && project
      ? project.caseStudy
        ? project.caseStudy.capabilities.flatMap((c) => c.items)
        : project.features
      : undefined;

  const softwareNode =
    kind === "edgekit"
      ? {
          "@type": "SoftwareSourceCode",
          "@id": softwareId,
          name: "Edgekit",
          description: pageDescription,
          codeRepository: "https://github.com/RafaelSFDC/Edgekit-Platform",
          programmingLanguage: ["TypeScript"],
          runtimePlatform: "Cloudflare Workers",
          inLanguage,
          url: canonicalUrl,
          author,
        }
      : {
          "@type": "SoftwareApplication",
          "@id": softwareId,
          name: project!.title,
          applicationCategory: project!.category,
          operatingSystem: "Web",
          inLanguage,
          description: project!.longDescription || project!.description,
          url: project!.demoUrl || canonicalUrl,
          mainEntityOfPage: canonicalUrl,
          image: projectImageUrl,
          keywords: project!.technologies.map((t) => t.name).join(", "),
          ...(featureList && featureList.length > 0 ? { featureList } : {}),
          author,
        };

  const articleNode = {
    "@type": "TechArticle",
    "@id": articleId,
    headline: pageTitle,
    description: pageDescription,
    inLanguage,
    image: projectImageUrl,
    datePublished,
    dateModified,
    isPartOf: { "@id": websiteId },
    about: { "@id": softwareId },
    mainEntityOfPage: canonicalUrl,
    author,
  };

  return {
    "@context": "https://schema.org",
    "@graph": [breadcrumbNode, softwareNode, articleNode],
  };
}
