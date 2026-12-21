import type { Locale } from "@/i18n/translations";

export interface Skill {
  name: string;
  icon: string;
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export function getSkillCategories(lang: Locale): SkillCategory[] {
  return [
    {
      title: "Frontend & Web",
      skills: [
        { name: "React 19 & TypeScript", icon: "SiReact" },
        { name: "TanStack (Start / Router / Query)", icon: "SiReactquery" },
        { name: "TanStack (Table / Form / Virtual)", icon: "SiTypescript" },
        { name: "Tailwind CSS v4 & Base UI / shadcn", icon: "SiTailwindcss" },
        { name: "Astro (SSG / SSR) & Next.js", icon: "SiAstro" },
        { name: lang === "en" ? "Rich Editors (Tiptap / CodeMirror / Puck)" : "Editores Ricos (Tiptap / CodeMirror / Puck)", icon: "LucideLayers" },
        { name: lang === "en" ? "UI/UX & Design Systems (Figma)" : "UI/UX & Design Systems (Figma)", icon: "SiFigma" },
      ],
    },
    {
      title: "Backend & Edge",
      skills: [
        { name: "Cloudflare Workers, Pages & Workflows", icon: "SiCloudflare" },
        { name: "Durable Objects & WebSockets", icon: "LucideZap" },
        { name: "Hono & Node.js (REST / Edge APIs)", icon: "SiNodedotjs" },
        { name: "Better Auth (Passkeys, OAuth & RBAC)", icon: "LucideShieldCheck" },
        { name: lang === "en" ? "AI Integration (Gemini & Vercel AI SDK)" : "Integração IA (Gemini & Vercel AI SDK)", icon: "SiGooglegemini" },
        { name: "WhatsApp Cloud API (Meta) & Webhooks", icon: "SiWhatsapp" },
        { name: "WebRTC (P2P Audio) & Laravel / PHP", icon: "SiWebrtc" },
      ],
    },
    {
      title: lang === "en" ? "Databases & Storage" : "Bancos & Storage",
      skills: [
        { name: "Cloudflare D1 (Serverless SQL)", icon: "SiCloudflare" },
        { name: "Drizzle ORM & Kit (Multi-Tenant)", icon: "SiDrizzle" },
        { name: "SQLite (Local, Embedded & WAL)", icon: "SiSqlite" },
        { name: "PostgreSQL & MySQL", icon: "SiPostgresql" },
        { name: "Cloudflare R2 (Object Storage)", icon: "SiCloudflare" },
        { name: lang === "en" ? "Redis REST & Edge Queues" : "Redis REST & Filas na Borda", icon: "SiRedis" },
        { name: lang === "en" ? "Workflow Engines (XY Flow)" : "Motores de Workflow (XY Flow)", icon: "LucideWorkflow" },
      ],
    },
    {
      title: lang === "en" ? "Desktop, Quality & DevOps" : "Desktop, Qualidade & DevOps",
      skills: [
        { name: "Tauri 2 (Native Desktop Apps)", icon: "SiTauri" },
        { name: "Rust (System & Core)", icon: "SiRust" },
        { name: lang === "en" ? "E2E Testing (Playwright & Vitest)" : "Testes E2E (Playwright & Vitest)", icon: "LucideTestTube2" },
        { name: lang === "en" ? "Observability (PostHog & Sentry)" : "Observabilidade (PostHog & Sentry)", icon: "LucideActivity" },
        { name: lang === "en" ? "Docker & Containerization" : "Docker & Conteinerização", icon: "SiDocker" },
        { name: "Git, GitHub, Oxlint & CI/CD", icon: "SiGit" },
        { name: lang === "en" ? "Billing (Stripe & Mercado Pago PIX)" : "Pagamentos (Stripe & Mercado Pago PIX)", icon: "LucideCreditCard" },
      ],
    },
  ];
}
