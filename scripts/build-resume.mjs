import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const publicDir = path.join(rootDir, "public");

const CHROME_CANDIDATES = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
];

function findBrowser() {
  for (const candidate of CHROME_CANDIDATES) {
    if (fs.existsSync(candidate)) return candidate;
  }
  throw new Error("No headless Chromium/Edge executable found.");
}

const CONTACT = {
  name: "RAFAEL SILVA FERREIRA DE CARVALHO",
  phoneDisplay: "(21) 97967-4045",
  phoneHref: "https://wa.me/5521979674045",
  email: "rafaelsfcarvalho@outlook.com",
  portfolioDisplay: "rafaelsfcarvalho.com",
  portfolioHref: "https://rafaelsfcarvalho.com/",
  githubDisplay: "github.com/RafaelSFDC",
  githubHref: "https://github.com/RafaelSFDC",
  linkedinDisplay: "linkedin.com/in/rafael-silva-ferreira-de-carvalho",
  linkedinHref: "https://www.linkedin.com/in/rafael-silva-ferreira-de-carvalho",
};

const resumes = {
  pt: {
    lang: "pt-BR",
    pdfName: "Curriculo_Rafael_Carvalho.pdf",
    headline: "Desenvolvedor Full-Stack | React 19, TanStack Start, Next.js & Cloudflare Edge",
    location: "Rio de Janeiro, RJ (Remoto / Híbrido)",
    sections: {
      summary: "RESUMO PROFISSIONAL",
      experience: "EXPERIÊNCIA PROFISSIONAL",
      projects: "PRODUTOS EM PRODUÇÃO & OPEN-SOURCE",
      skills: "HABILIDADES TÉCNICAS",
    },
    summary:
      "Desenvolvedor Full-Stack com 5+ anos de experiência arquitetando e entregando aplicações web escaláveis, produtos SaaS multi-tenant e sistemas em nuvem de ponta a ponta. Especialista no ecossistema React/TypeScript (React 19, TanStack Start, Next.js) e arquitetura serverless edge (Cloudflare Workers, D1, R2, Durable Objects). Histórico de 30+ projetos entregues combinando baixa latência, SEO técnico, Core Web Vitals, pagamentos (Stripe/PIX) e automação com IA.",
    experience: [
      {
        role: "Desenvolvedor Full-Stack & Arquiteto SaaS",
        company: "Autônomo / Freelance",
        period: "2021 – Presente",
        bullets: [
          "Projetei e implantei 30+ aplicações web comerciais, incluindo plataformas SaaS multi-tenant, e-commerces, APIs REST e landing pages de alta conversão.",
          "Arquitetei backends serverless distribuídos na Cloudflare Edge (Workers, D1 SQLite, R2, Durable Objects), alcançando latência sub-100ms e custo operacional zero em idle.",
          "Integrei gateways de pagamento (Mercado Pago via PIX BACEN CRC-16, Stripe), webhooks, Meta WhatsApp Cloud API oficial e agentes de IA com Google Gemini SDK.",
        ],
      },
      {
        role: "Desenvolvedor Full-Stack (Freelancer)",
        company: "Alucamp Máquinas",
        period: "Fev 2024 – Mar 2024",
        bullets: [
          "Construí painel operacional e CRM completo em Next.js e TypeScript para centralização de catálogo de máquinas, clientes corporativos e geração de orçamentos.",
          "Implementei autenticação segura com controle de acesso baseado em papéis (RBAC) e módulos de relatórios analíticos para acompanhamento de vendas.",
        ],
      },
      {
        role: "Desenvolvedor Front-End (Freelancer)",
        company: "Rede Trade",
        period: "Ago 2023 – Jan 2024",
        bullets: [
          "Refatorei e expandi módulos de dashboard corporativo em React.js e TypeScript, otimizando o tempo de renderização e a responsividade entre telas.",
          "Integrei APIs REST de backend e participei do refinamento técnico de fluxos críticos junto ao time de produto.",
        ],
      },
    ],
    projects: [
      {
        name: "Kataly — SaaS Multi-Tenant de E-Commerce & WhatsApp Commerce",
        url: "https://kataly.com.br",
        stack: "TanStack Start · React 19 · Cloudflare Edge · Drizzle ORM",
        bullets: [
          "Arquitetei SaaS multi-workspace para lojistas (53 tabelas D1) com storefronts via Puck CMS, CRM, Kanban de pedidos, checkout split Mercado Pago, SuperFrete, Bling ERP e 14 automações pré-configuradas.",
          "Implementei 2 Durable Objects (Realtime + Actor WhatsApp com debounce/DLQ) e 3 agentes Gemini (incluindo agente de vendas via Meta Cloud API com 26 skills e OTP por e-mail).",
        ],
      },
      {
        name: "Cadenty — Gestão de Projetos B2B & Aprovações Formais",
        url: "https://cadenty.app/",
        stack: "TanStack Start · React 19 · Cloudflare D1/R2 · Stripe",
        bullets: [
          "Desenvolvi plataforma B2B com 5 pilares fixos, 6 visões sincronizadas (Lista, Kanban WIP, Calendário, Gantt anti-ciclo por DFS, Painel e Arquivos) e formulários públicos de briefing.",
          "Implementei aprovações formais com trava de conclusão, alertas via Meta WhatsApp Cloud API (webhook HMAC), GitHub PR-to-task, motor de regras determinístico e IA Gemini opt-in.",
        ],
      },
      {
        name: "Edgekit — Suíte Open-Source Serverless BaaS na Cloudflare Edge",
        url: "https://github.com/RafaelSFDC",
        stack: "Cloudflare Workers · Hono · Durable Objects · Better Auth",
        bullets: [
          {
            html: `Construí ecossistema modular com custo zero em idle: <a href="https://github.com/RafaelSFDC/Edgekit-Platform">Platform</a> (D1 SQLite + Drizzle + REST API), <a href="https://github.com/RafaelSFDC/Edgekit-Auth">Auth</a> (Passkeys FIDO2/WebAuthn, 2FA e JWKS) e <a href="https://github.com/RafaelSFDC/Edgekit-Storage">Storage</a> (R2 com URLs assinadas HMAC-SHA256).`,
            md: `Construí ecossistema modular com custo zero em idle: [Platform](https://github.com/RafaelSFDC/Edgekit-Platform) (D1 SQLite + Drizzle + REST API), [Auth](https://github.com/RafaelSFDC/Edgekit-Auth) (Passkeys FIDO2/WebAuthn, 2FA e JWKS) e [Storage](https://github.com/RafaelSFDC/Edgekit-Storage) (R2 com URLs assinadas HMAC-SHA256).`,
          },
          {
            html: `Implementei infraestrutura assíncrona e realtime via Durable Objects: <a href="https://github.com/RafaelSFDC/Edgekit-Queue">Queue</a> (filas com retries/DLQ e Redis REST) e <a href="https://github.com/RafaelSFDC/Edgekit-Events">Events</a> (WebSockets Hibernation compatível com pusher-js e Laravel Echo).`,
            md: `Implementei infraestrutura assíncrona e realtime via Durable Objects: [Queue](https://github.com/RafaelSFDC/Edgekit-Queue) (filas com retries/DLQ e Redis REST) e [Events](https://github.com/RafaelSFDC/Edgekit-Events) (WebSockets Hibernation compatível com pusher-js e Laravel Echo).`,
          },
        ],
      },
    ],
    skills: [
      {
        label: "Frontend & UI",
        value:
          "React 19, TanStack (Start, Router, Query), Next.js (App Router, SSR/SSG), TypeScript, Astro, Tailwind CSS, Shadcn UI, Core Web Vitals, SEO Técnico",
      },
      {
        label: "Backend, Edge & IA",
        value:
          "Cloudflare Workers, Durable Objects, Hono, Node.js, Express, PHP, Laravel, REST APIs, Webhooks, WebSockets, WebRTC, Better Auth, Google Gemini / AI SDK",
      },
      {
        label: "Bancos & Storage",
        value: "Cloudflare D1 (Serverless SQL), Cloudflare R2, PostgreSQL, MySQL, SQLite, Drizzle ORM, Prisma ORM, Redis",
      },
      {
        label: "Desktop, Pagamentos & DevOps",
        value:
          "Tauri 2 (Desktop), Rust, Multi-tenant SaaS, RBAC, Passkeys (FIDO2), Stripe, PIX (BACEN), Docker, Git & GitHub Actions (CI/CD), Figma",
      },
      {
        label: "Idiomas",
        value: "Português (Nativo) | Inglês (Avançado)",
      },
    ],
  },
  en: {
    lang: "en",
    pdfName: "Rafael_Carvalho_Resume_EN.pdf",
    headline: "Full-Stack Developer | React 19, TanStack Start, Next.js & Cloudflare Edge",
    location: "Rio de Janeiro, Brazil (Remote / Hybrid)",
    sections: {
      summary: "PROFESSIONAL SUMMARY",
      experience: "PROFESSIONAL EXPERIENCE",
      projects: "FEATURED PRODUCTS & OPEN-SOURCE",
      skills: "TECHNICAL SKILLS",
    },
    summary:
      "Full-Stack Developer with 5+ years of experience architecting and shipping scalable web applications, multi-tenant SaaS products, and edge-native cloud systems. Specialized in the modern React/TypeScript ecosystem (React 19, TanStack Start, Next.js) and serverless edge architectures (Cloudflare Workers, D1, R2, Durable Objects). Proven track record of 30+ delivered projects combining sub-100ms latency, technical SEO, Core Web Vitals, payments (Stripe/PIX), and AI automation.",
    experience: [
      {
        role: "Full-Stack Developer & SaaS Architect",
        company: "Self-Employed / Freelance",
        period: "2021 – Present",
        bullets: [
          "Architected and shipped 30+ commercial web applications, including multi-tenant SaaS platforms, e-commerce storefronts, REST APIs, and high-conversion landing pages.",
          "Engineered distributed serverless backends on Cloudflare Edge (Workers, D1 SQLite, R2, Durable Objects), achieving sub-100ms latency and zero idle compute cost.",
          "Integrated payment gateways (Stripe, Mercado Pago PIX), webhooks, official Meta WhatsApp Cloud API, and autonomous AI workflows using Google Gemini SDK.",
        ],
      },
      {
        role: "Full-Stack Developer (Freelance)",
        company: "Alucamp Máquinas",
        period: "Feb 2024 – Mar 2024",
        bullets: [
          "Built an operational management dashboard and CRM in Next.js and TypeScript to centralize machinery inventory, B2B clients, and real-time quote workflows.",
          "Implemented secure authentication with Role-Based Access Control (RBAC) and analytical reporting views for sales tracking.",
        ],
      },
      {
        role: "Front-End Developer (Freelance)",
        company: "Rede Trade",
        period: "Aug 2023 – Jan 2024",
        bullets: [
          "Refactored and expanded corporate dashboard modules in React.js and TypeScript, improving rendering performance and responsive navigation.",
          "Integrated backend REST APIs and collaborated with product stakeholders on technical refinement of core business flows.",
        ],
      },
    ],
    projects: [
      {
        name: "Kataly — Multi-Tenant E-Commerce & WhatsApp Commerce SaaS",
        url: "https://kataly.com.br",
        stack: "TanStack Start · React 19 · Cloudflare Edge · Drizzle ORM",
        bullets: [
          "Architected a multi-workspace retail SaaS (53 D1 tables) with Puck CMS storefronts, CRM, order Kanban, Mercado Pago split checkout, SuperFrete shipping, Bling ERP sync, and 14 preset automations.",
          "Engineered 2 Durable Objects (Realtime + WhatsApp Actor with debounce/DLQ) and 3 Gemini AI agents (including a Meta Cloud API store agent with 26 skills and email OTP auth).",
        ],
      },
      {
        name: "Cadenty — B2B Project Management & Formal Approvals",
        url: "https://cadenty.app/",
        stack: "TanStack Start · React 19 · Cloudflare D1/R2 · Stripe",
        bullets: [
          "Built a B2B SaaS with 5 fixed areas, 6 synchronized views (List, WIP Kanban, Calendar, DFS anti-cycle Gantt, Dashboard, Files), and public intake briefing forms.",
          "Implemented completion-locked formal approvals, Meta WhatsApp Cloud API alerts (HMAC status webhook), GitHub PR-to-task sync, deterministic automation rules, and opt-in Gemini AI.",
        ],
      },
      {
        name: "Edgekit — Open-Source Serverless BaaS Suite on Cloudflare Edge",
        url: "https://github.com/RafaelSFDC",
        stack: "Cloudflare Workers · Hono · Durable Objects · Better Auth",
        bullets: [
          {
            html: `Built a zero-idle-cost modular suite: <a href="https://github.com/RafaelSFDC/Edgekit-Platform">Platform</a> (D1 SQLite + Drizzle + REST API), <a href="https://github.com/RafaelSFDC/Edgekit-Auth">Auth</a> (FIDO2/WebAuthn Passkeys, 2FA, JWKS), and <a href="https://github.com/RafaelSFDC/Edgekit-Storage">Storage</a> (R2 with HMAC-SHA256 signed URLs).`,
            md: `Built a zero-idle-cost modular suite: [Platform](https://github.com/RafaelSFDC/Edgekit-Platform) (D1 SQLite + Drizzle + REST API), [Auth](https://github.com/RafaelSFDC/Edgekit-Auth) (FIDO2/WebAuthn Passkeys, 2FA, JWKS), and [Storage](https://github.com/RafaelSFDC/Edgekit-Storage) (R2 with HMAC-SHA256 signed URLs).`,
          },
          {
            html: `Engineered async and realtime infrastructure on Durable Objects: <a href="https://github.com/RafaelSFDC/Edgekit-Queue">Queue</a> (retries/DLQ + Redis REST) and <a href="https://github.com/RafaelSFDC/Edgekit-Events">Events</a> (WebSocket Hibernation compatible with pusher-js and Laravel Echo).`,
            md: `Engineered async and realtime infrastructure on Durable Objects: [Queue](https://github.com/RafaelSFDC/Edgekit-Queue) (retries/DLQ + Redis REST) and [Events](https://github.com/RafaelSFDC/Edgekit-Events) (WebSocket Hibernation compatible with pusher-js and Laravel Echo).`,
          },
        ],
      },
    ],
    skills: [
      {
        label: "Frontend & UI",
        value:
          "React 19, TanStack (Start, Router, Query), Next.js (App Router, SSR/SSG), TypeScript, Astro, Tailwind CSS, Shadcn UI, Core Web Vitals, Technical SEO",
      },
      {
        label: "Backend, Edge & AI",
        value:
          "Cloudflare Workers, Durable Objects, Hono, Node.js, Express, PHP, Laravel, REST APIs, Webhooks, WebSockets, WebRTC, Better Auth, Google Gemini / AI SDK",
      },
      {
        label: "Databases & Storage",
        value: "Cloudflare D1 (Serverless SQL), Cloudflare R2, PostgreSQL, MySQL, SQLite, Drizzle ORM, Prisma ORM, Redis",
      },
      {
        label: "Desktop, Payments & DevOps",
        value:
          "Tauri 2 (Desktop), Rust, Multi-tenant SaaS, RBAC, Passkeys (FIDO2), Stripe, PIX, Docker, Git & GitHub Actions (CI/CD), Figma",
      },
      {
        label: "Languages",
        value: "Portuguese (Native) | English (Advanced)",
      },
    ],
  },
};

function renderBulletHtml(bullet) {
  return typeof bullet === "string" ? bullet : bullet.html;
}

function renderBulletMd(bullet) {
  return typeof bullet === "string" ? bullet : bullet.md;
}

function renderHtml(data) {
  return `<!doctype html>
<html lang="${data.lang}">
<head>
  <meta charset="UTF-8" />
  <title>${CONTACT.name} - Resume</title>
  <style>
    @page {
      size: A4;
      margin: 0;
    }
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    body {
      font-family: "Inter", "Segoe UI", -apple-system, BlinkMacSystemFont, Roboto, Arial, sans-serif;
      color: #18181b;
      background: #ffffff;
      font-size: 9.1pt;
      line-height: 1.36;
      padding: 10.5mm 13mm;
      width: 210mm;
      height: 297mm;
      overflow: hidden;
    }
    a {
      color: inherit;
      text-decoration: none;
    }
    a.link-accent {
      color: #27272a;
      text-decoration: underline;
      text-decoration-color: #d4d4d8;
      text-underline-offset: 2px;
    }
    .header {
      margin-bottom: 8.5px;
      border-bottom: 1.5px solid #e4e4e7;
      padding-bottom: 7.5px;
    }
    .name {
      font-size: 16.5pt;
      font-weight: 800;
      letter-spacing: -0.02em;
      color: #09090b;
      line-height: 1.1;
    }
    .headline {
      font-size: 9.7pt;
      font-weight: 700;
      color: #27272a;
      margin-top: 2px;
    }
    .contact {
      margin-top: 4px;
      font-size: 8.2pt;
      color: #52525b;
      line-height: 1.35;
    }
    .contact a {
      color: #3f3f46;
    }
    .section {
      margin-top: 8.5px;
    }
    .section-title {
      font-size: 9.1pt;
      font-weight: 800;
      letter-spacing: 0.04em;
      color: #09090b;
      border-left: 3px solid #fd4e27;
      padding-left: 6px;
      margin-bottom: 4.5px;
      line-height: 1.15;
    }
    .summary {
      font-size: 8.85pt;
      color: #27272a;
      line-height: 1.38;
    }
    .item {
      margin-bottom: 6px;
    }
    .item:last-child {
      margin-bottom: 0;
    }
    .item-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 8px;
    }
    .item-title {
      font-size: 9.15pt;
      font-weight: 700;
      color: #09090b;
    }
    .item-meta {
      font-size: 8.1pt;
      color: #52525b;
      white-space: nowrap;
      font-weight: 500;
    }
    .bullets {
      list-style: none;
      margin-top: 2.5px;
    }
    .bullets li {
      position: relative;
      padding-left: 10px;
      margin-bottom: 2px;
      font-size: 8.65pt;
      color: #27272a;
      line-height: 1.33;
    }
    .bullets li:last-child {
      margin-bottom: 0;
    }
    .bullets li::before {
      content: "•";
      position: absolute;
      left: 0;
      color: #fd4e27;
      font-weight: 700;
    }
    .bullets li a {
      color: #09090b;
      font-weight: 600;
      text-decoration: underline;
      text-decoration-color: #d4d4d8;
      text-underline-offset: 1.5px;
    }
    .skills-grid {
      display: table;
      width: 100%;
      border-collapse: collapse;
    }
    .skill-row {
      display: table-row;
    }
    .skill-label {
      display: table-cell;
      width: 155px;
      font-weight: 700;
      font-size: 8.5pt;
      color: #09090b;
      padding: 1.5px 8px 1.5px 0;
      vertical-align: top;
    }
    .skill-value {
      display: table-cell;
      font-size: 8.5pt;
      color: #27272a;
      padding: 1.5px 0;
      line-height: 1.32;
      vertical-align: top;
    }
  </style>
</head>
<body>
  <header class="header">
    <h1 class="name">${CONTACT.name}</h1>
    <div class="headline">${data.headline}</div>
    <div class="contact">
      ${data.location} &bull;
      <a href="${CONTACT.phoneHref}">${CONTACT.phoneDisplay}</a> &bull;
      <a href="mailto:${CONTACT.email}">${CONTACT.email}</a> &bull;
      <a class="link-accent" href="${CONTACT.portfolioHref}">${CONTACT.portfolioDisplay}</a> &bull;
      <a class="link-accent" href="${CONTACT.githubHref}">${CONTACT.githubDisplay}</a> &bull;
      <a class="link-accent" href="${CONTACT.linkedinHref}">${CONTACT.linkedinDisplay}</a>
    </div>
  </header>

  <section class="section">
    <h2 class="section-title">${data.sections.summary}</h2>
    <p class="summary">${data.summary}</p>
  </section>

  <section class="section">
    <h2 class="section-title">${data.sections.experience}</h2>
    ${data.experience
      .map(
        (exp) => `
      <div class="item">
        <div class="item-header">
          <div class="item-title">${exp.role} | ${exp.company}</div>
          <div class="item-meta">${exp.period}</div>
        </div>
        <ul class="bullets">
          ${exp.bullets.map((b) => `<li>${renderBulletHtml(b)}</li>`).join("")}
        </ul>
      </div>`
      )
      .join("")}
  </section>

  <section class="section">
    <h2 class="section-title">${data.sections.projects}</h2>
    ${data.projects
      .map(
        (proj) => `
      <div class="item">
        <div class="item-header">
          <div class="item-title"><a class="link-accent" href="${proj.url}">${proj.name}</a></div>
          <div class="item-meta">${proj.stack}</div>
        </div>
        <ul class="bullets">
          ${proj.bullets.map((b) => `<li>${renderBulletHtml(b)}</li>`).join("")}
        </ul>
      </div>`
      )
      .join("")}
  </section>

  <section class="section">
    <h2 class="section-title">${data.sections.skills}</h2>
    <div class="skills-grid">
      ${data.skills
        .map(
          (skill) => `
        <div class="skill-row">
          <div class="skill-label">${skill.label}:</div>
          <div class="skill-value">${skill.value}</div>
        </div>`
        )
        .join("")}
    </div>
  </section>
</body>
</html>`;
}

function renderMarkdown(data) {
  const lines = [
    `# ${CONTACT.name}`,
    `**${data.headline}**  `,
    `${data.location} | [${CONTACT.phoneDisplay}](${CONTACT.phoneHref}) | [${CONTACT.email}](mailto:${CONTACT.email})  `,
    `[Portfólio](${CONTACT.portfolioHref}) | [GitHub](${CONTACT.githubHref}) | [LinkedIn](${CONTACT.linkedinHref})`,
    ``,
    `## ${data.sections.summary}`,
    data.summary,
    ``,
    `## ${data.sections.experience}`,
  ];

  for (const exp of data.experience) {
    lines.push(`### ${exp.role} | ${exp.company} (${exp.period})`);
    for (const b of exp.bullets) {
      lines.push(`- ${renderBulletMd(b)}`);
    }
    lines.push(``);
  }

  lines.push(`## ${data.sections.projects}`);
  for (const proj of data.projects) {
    lines.push(`### [${proj.name}](${proj.url}) — *${proj.stack}*`);
    for (const b of proj.bullets) {
      lines.push(`- ${renderBulletMd(b)}`);
    }
    lines.push(``);
  }

  lines.push(`## ${data.sections.skills}`);
  for (const skill of data.skills) {
    lines.push(`- **${skill.label}:** ${skill.value}`);
  }

  return lines.join("\n") + "\n";
}

function main() {
  const browser = findBrowser();

  for (const key of ["pt", "en"]) {
    const data = resumes[key];
    const tmpHtmlPath = path.join(__dirname, `.tmp-resume-${key}.html`);
    const outPdfPath = path.join(publicDir, data.pdfName);

    fs.writeFileSync(tmpHtmlPath, renderHtml(data), "utf8");
    try {
      execFileSync(
        browser,
        [
          "--headless=new",
          "--disable-gpu",
          "--no-pdf-header-footer",
          `--print-to-pdf=${outPdfPath}`,
          pathToFileURL(tmpHtmlPath).href,
        ],
        { stdio: "pipe" }
      );
    } finally {
      if (fs.existsSync(tmpHtmlPath)) {
        fs.unlinkSync(tmpHtmlPath);
      }
    }
    console.log(`Generated ${outPdfPath}`);
  }

  const mdPath = path.join(publicDir, "Curriculo_Rafael_Carvalho.md");
  fs.writeFileSync(mdPath, renderMarkdown(resumes.pt), "utf8");
  console.log(`Generated ${mdPath}`);
}

main();
