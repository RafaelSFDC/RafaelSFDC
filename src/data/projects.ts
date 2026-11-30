import type { ProjectDetails } from "@/types/project";
import type { Locale } from "@/i18n/translations";

export const projectsPt: ProjectDetails[] = [
  {
    id: "kataly",
    type: "saas",
    title: "Kataly",
    tagline: "Plataforma Multi-Tenant de E-commerce, CRM e Vendas no WhatsApp na Edge",
    description:
      "SaaS multi-workspace para lojistas brasileiros que unifica storefront visual (Puck CMS), pedidos, CRM, checkout split (Mercado Pago) e agente de vendas no WhatsApp Cloud API sobre Cloudflare Workers.",
    longDescription:
      "Kataly é uma plataforma SaaS multi-tenant para e-commerce e vendas via WhatsApp construída sobre Cloudflare Workers, D1, R2 e Durable Objects. Reúne construtor visual de vitrines com Puck CMS, gestão unificada de pedidos e CRM, checkout transparente com split via Mercado Pago, cálculo de frete SuperFrete, exportação para Bling ERP, 14 automações pré-configuradas e três agentes Gemini especializados com autenticação de clientes por OTP.",
    image: "/optimized-app.webp",
    images: [
      "/optimized-app.webp",
      "/kataly-dashboard.webp",
      "/kataly-page-builder.webp",
      "/kataly-personalize.webp",
    ],
    status: "public",
    technologies: [
      { name: "TanStack Start" },
      { name: "React 19" },
      { name: "Cloudflare Workers & D1" },
      { name: "Durable Objects & R2" },
      { name: "Drizzle ORM" },
      { name: "Better Auth" },
      { name: "Puck CMS" },
      { name: "WhatsApp Cloud API" },
      { name: "Google Gemini AI" },
      { name: "Mercado Pago & Stripe" },
    ],
    demoUrl: "https://kataly.com.br",
    caseStudy: {
      executiveSummary:
        "Kataly é uma plataforma SaaS multi-tenant de e-commerce e vendas via WhatsApp arquitetada ponta a ponta sobre Cloudflare Workers, D1 (SQLite distribuído), R2 e Durable Objects, com frontend em TanStack Start e React 19. O sistema resolve a fragmentação entre vitrine, CRM, atendimento, checkout split (Mercado Pago), frete (SuperFrete) e ERP (Bling) para lojistas PME — suportando até 50 workspaces por conta e 20 membros por workspace. Em produção, resolve workspace, RBAC (29 permissões) e plano em 1 SQL JOIN memoizado por requisição, isola rajadas do WhatsApp em Actors Durable Objects com debounce de 1500 ms e mantém 53 tabelas D1, 90 rotas, 250 testes Vitest e 50 specs Playwright E2E.",
      role: "Autor & Engenheiro Full-Stack (0→1)",
      operationStatus: "Em produção · Arquitetura v1 entregue e autônoma",
      context: {
        problem:
          "Lojistas PME costumam operar com ferramentas desconectadas entre vitrine, CRM, atendimento no WhatsApp, checkout, frete e ERP — gerando estoque dessincronizado, perda de contexto no atendimento e custo operacional alto.",
        audience:
          "Pequenos e médios lojistas brasileiros com operações de catálogo online, vendas assistidas por WhatsApp e equipes distribuídas (suporte a até 50 workspaces por conta e até 20 membros por workspace).",
      },
      scope: [
        {
          label: "Persistência",
          value: "53 tabelas D1 + 4 DO",
          detail: "48 migrações SQL com Drizzle ORM",
        },
        {
          label: "Superfície",
          value: "90 rotas · 50 actions",
          detail: "54 schemas Zod e 64 hooks de API",
        },
        {
          label: "Edge & IA",
          value: "2 Durable Objects · 3 agentes",
          detail: "26 skills de cliente no WhatsApp",
        },
        {
          label: "Qualidade",
          value: "250 Vitest + 50 E2E",
          detail: "SQLite local, Miniflare e Playwright",
        },
      ],
      capabilities: [
        {
          title: "Storefront & Puck CMS",
          summary: "Construtor visual desacoplado do runtime público para carregamento rápido na borda.",
          items: [
            "Modos loja e vitrine com whitelist de 56 blocos Puck, 38 temas CSS carregados sob demanda e 4 presets visuais.",
            "Roteamento multi-tenant por /loja/$slug, subdomínios (*.kataly.com.br) e domínios customizados verificados.",
            "Portal do cliente, busca no catálogo, favoritos, confirmação HMAC-signed e acompanhamento de pedidos.",
          ],
        },
        {
          title: "Pedidos, CRM & Operação Financeira",
          summary: "Única fonte de verdade entre vendas, atendimento e faturamento.",
          items: [
            "Modelo unificado em sales e orderItems com visão em tabela e Kanban de 6 colunas para fulfillment.",
            "CRM normalizado (customers, endereços, tags), cupons, avaliações de produtos e programa de afiliados.",
            "Controle de despesas, biblioteca de arquivos em R2/local e feed XML pronto para Google Shopping.",
          ],
        },
        {
          title: "WhatsApp Cloud API & 3 Agentes Gemini",
          summary: "Atendimento transacional via Cloudflare AI Gateway com isolamento estrito por tenant.",
          items: [
            "Webhook multi-tenant roteado por phone_number_id (sem fallback) com validação x-hub-signature-256 e inbox unificado.",
            "Agente da loja com 26 skills (catálogo, carrinho, frete, checkout, status/estorno) e OTP por e-mail de 6 dígitos (CSPRNG).",
            "Copiloto interno no painel (7 ferramentas) e agente XML para geração e edição assistida de páginas Puck.",
          ],
        },
        {
          title: "Checkout Split, Logística & Automações",
          summary: "Fluxos comerciais prontos para produção no mercado brasileiro.",
          items: [
            "Checkout transparente via Mercado Pago OAuth com split automático de marketplaceFee por plano (2%, 1% ou 0,5%).",
            "Cotações e geração de etiquetas via SuperFrete, exportação OAuth2 para Bling ERP e cobrança SaaS via Stripe e PIX.",
            "14 gatilhos pré-configurados (receita, status, retenção e operação) com cancelamento automático e idempotência.",
          ],
        },
      ],
      architecture: {
        summary:
          "Aplicação full-stack em TanStack Start e React 19 rodando em Cloudflare Workers com Smart Placement. Contexto de workspace, papel (29 capacidades RBAC) e plano são resolvidos em 1 SQL JOIN memoizado por requisição via AsyncLocalStorage, com persistência dual (D1 + R2 em produção; better-sqlite3 + storage local em dev/testes).",
        decisions: [
          {
            title: "Limite de 100 binds no D1 e bug de batch no Drizzle",
            problem:
              "O SQLite local aceita 999+ parâmetros por query, mas o D1 em produção falha acima de 100 binds e o drizzle-orm@0.45.4 quebrava quando .get() dentro de db.batch() retornava 0 linhas.",
            discarded:
              "Migrar toda a persistência para PostgreSQL externo gerenciado com pooler TCP, o que adicionaria latência de rede entre a borda e a região do banco e custo fixo mensal em idle.",
            solution:
              "Implementação de chunkIds(90), chunkRows e executeBatch() para fatiamento seguro, além de patch em D1PreparedQuery.prototype.mapGetResult no bootstrap do banco.",
          },
          {
            title: "Rajadas no WhatsApp e orçamento de latência da IA",
            problem:
              "Clientes enviam múltiplas mensagens seguidas e Workers impõem janelas rígidas de execução para chamadas externas de LLM.",
            discarded:
              "Processar cada webhook de forma síncrona e stateless no Worker ou expor todas as 26 skills em uma única chamada irrestrita ao modelo.",
            solution:
              "WhatsAppConversationDurableObject serializa cada conversa como Actor com debounce de 1500 ms, inflight_buffer contra falhas e DLQ; roteadores determinísticos limitam ferramentas a ≤10 por turno sob timeout de 18s com fallback.",
          },
          {
            title: "Tamanho de bundle no Worker e cache de storefronts",
            problem:
              "O runtime completo do @puckeditor/core, SDKs de pagamento e bibliotecas PDF inflam o bundle SSR e penalizam páginas públicas.",
            discarded:
              "Compartilhar o mesmo bundle editor+runtime entre o painel administrativo e as vitrines públicas dos lojistas.",
            solution:
              "Vitrines públicas usam StorefrontPuckRender (zero @puckeditor/core) atrás de cache em 2 camadas (Map em memória de 500 entradas + caches.default por build ID com purge seletivo), enquanto o Vite faz stub de libs browser-only no SSR.",
          },
          {
            title: "Substituição de grafos livres por automações determinísticas",
            problem:
              "Editores livres em nós aumentavam atrito de configuração e modelos separados de pedidos/vendas geravam divergência de estado.",
            discarded:
              "Manter construtor livre em grafo de nós (estilo canvas arbitrário) e tabelas separadas para pedidos de storefront e vendas internas.",
            solution:
              "Substituição por 14 automações orientadas a eventos com travas de cancelamento por mudança de status e unificação completa em sales + orderItems.",
          },
        ],
      },
      techGroups: [
        {
          category: "Frontend & Estado",
          items: ["TanStack Start & Router", "React 19", "TypeScript 7", "Tailwind CSS v4", "Base UI + shadcn/ui", "Puck CMS"],
        },
        {
          category: "Cloudflare Edge & Dados",
          items: ["Cloudflare Workers", "Cloudflare D1", "Cloudflare R2", "Drizzle ORM", "RealtimeDurableObject", "WhatsAppConversationDO"],
        },
        {
          category: "Auth, Pagamentos & APIs",
          items: ["Better Auth", "Meta WhatsApp Cloud API", "Google Gemini (AI Gateway)", "Mercado Pago OAuth Split", "Stripe & PIX", "SuperFrete & Bling ERP"],
        },
        {
          category: "Qualidade & Tooling",
          items: ["Vite 8", "Vitest (250 specs)", "Playwright (50 E2E)", "Zod", "Oxlint & Oxfmt"],
        },
      ],
    },
    year: 2026,
    category: "SaaS / E-commerce & WhatsApp Commerce",
  },
  {
    id: "cadenty",
    type: "saas",
    title: "Cadenty",
    tagline: "Gestão de Projetos, Aprovações Formais e Automação Operacional em Tempo Real",
    description:
      "Plataforma SaaS B2B para agências e equipes de serviço com 5 pilares operacionais, 6 visões sincronizadas, aprovações com trava de conclusão, alertas no WhatsApp oficial e cobrança fixa em Reais.",
    longDescription:
      "Cadenty é uma plataforma SaaS B2B construída sobre Cloudflare Workers, D1, R2 e Durable Objects para agências, consultorias e squads de entrega. Organiza a operação em 5 pilares fixos e 6 visões sincronizadas (incluindo Gantt com detecção anti-ciclo por DFS), aprovações formais com trava de conclusão, formulários públicos de briefing, regras de automação com limite de cascata, alertas via Meta WhatsApp Cloud API, integração GitHub PR-to-task e assistente Gemini opt-in sem retenção de dados.",
    image: "/cadenty-home.webp",
    images: ["/cadenty-home.webp", "/cadenty-features.webp", "/cadenty-pricing.webp"],
    status: "demo-only",
    technologies: [
      { name: "TanStack Start" },
      { name: "React 19" },
      { name: "Cloudflare Workers & D1" },
      { name: "Durable Objects & R2" },
      { name: "Drizzle ORM" },
      { name: "Better Auth" },
      { name: "Meta WhatsApp Cloud API" },
      { name: "Google Gemini AI" },
      { name: "Stripe Billing" },
    ],
    demoUrl: "https://cadenty.app/",
    caseStudy: {
      executiveSummary:
        "Cadenty é uma plataforma SaaS B2B de gestão de projetos e aprovações formais construída sobre Cloudflare Workers, D1, R2 e Durable Objects com TanStack Start e React 19. Projetada para agências e squads de entrega (3 a 25+ membros), unifica 5 pilares operacionais e 6 visões sincronizadas (incluindo Gantt com detecção anti-ciclo por DFS), travas de aprovação formal, alertas via Meta WhatsApp Cloud API, sync com GitHub PRs e assistente Gemini opt-in sem retenção. A arquitetura opera com 44 tabelas D1, 18 permissões RBAC, WebSockets hibernáveis com ACL sem leitura de banco e suíte com 112 testes Vitest (incluindo orçamentos executáveis de queries SQL) + 47 specs Playwright.",
      role: "Autor & Engenheiro Full-Stack (0→1)",
      operationStatus: "Demo pública ativa · Arquitetura v1 concluída",
      context: {
        problem:
          "Agências e equipes de serviço perdem histórico entre planilhas, quadros Kanban desconectados e aprovações informais em mensageiros — enquanto ferramentas globais cobram em dólar por assento, inclusive para clientes convidados.",
        audience:
          "Agências digitais, consultorias, estúdios e squads operacionais brasileiros (3 a 25+ membros) que colaboram com clientes externos sem custo adicional para perfis viewer.",
      },
      scope: [
        {
          label: "Persistência",
          value: "44 tabelas D1 + 2 DO",
          detail: "31 migrações SQL com Drizzle ORM",
        },
        {
          label: "Superfície",
          value: "39 rotas · 23 actions",
          detail: "28 schemas Zod e 8 rotas de API",
        },
        {
          label: "Governança & Fluxo",
          value: "5 áreas · 6+1 visões · 18 RBAC",
          detail: "Trilha completa em audit_log",
        },
        {
          label: "Qualidade",
          value: "112 Vitest + 47 E2E",
          detail: "Testes com teto explícito de queries SQL",
        },
      ],
      capabilities: [
        {
          title: "5 Pilares & Visões Sincronizadas",
          summary: "Estrutura previsível para adoção imediata sem configuração complexa.",
          items: [
            "Navegação fixa em 5 áreas (Início, Minhas Tarefas, Caixa de Entrada, Projetos, Equipes) e console administrativo do workspace.",
            "6 visões sobre o mesmo estado: Lista, Kanban com limites de WIP, Calendário, Gantt (zoom 14d/30d/90d e conflitos), Painel e Arquivos, além da aba Atividade por projeto.",
            "Validação DAG no servidor (DFS com visited + inStack) bloqueando ciclos diretos e transitivos antes de gravar dependências.",
          ],
        },
        {
          title: "Aprovações Formais, Briefings & Regras",
          summary: "Controle de entrega ponta a ponta sem retrabalho manual.",
          items: [
            "Fluxo de aprovação formal (pending, approved, rejected, changes_requested) com trava rígida que impede concluir tarefa pendente.",
            "Formulários públicos de briefing (/f/$workspaceSlug/$formSlug) vinculados a campos customizados e rate limit de 20 req/60s.",
            "Motor de automações com 6 gatilhos, 5 operadores e 7 ações, limite de cascata <= 3, coalescência de UPDATE e deduplicação SHA-256.",
          ],
        },
        {
          title: "Integrações & Assistente de IA Opt-In",
          summary: "Conexões verificadas com governança explícita de dados.",
          items: [
            "Notificações de saída e alertas de aprovação via Meta WhatsApp Cloud API (Graph v20.0) com verificação HMAC-SHA256 de status no webhook.",
            "GitHub App webhook que interpreta referências CAD-123 / task-<id> em branches e PRs para mover etapas e concluir tarefas no merge.",
            "Assistente Gemini 2.0 Flash desativado por padrão: exige opt-in registrado em audit_log, zero_retention, cota mensal de tokens e atua apenas por sugestão.",
          ],
        },
        {
          title: "RBAC Granular, Portabilidade & Billing BRL",
          summary: "Segurança multi-tenant, conformidade e previsibilidade de custo.",
          items: [
            "RBAC em 3 níveis (Workspace com 18 permissões, Equipe e Projeto) com herança de acesso, headers HTTP rígidos e trilha de auditoria.",
            "Importação CSV com inferência e pré-visualização de colunas e exportação completa em CSV e JSON.",
            "Planos em Reais via Stripe (Free, Essential R$ 149/mês, Pro R$ 249/mês, Enterprise) com grace period de 24h e clientes/viewers isentos de cota.",
          ],
        },
      ],
      architecture: {
        summary:
          "TanStack Start com React 19 (React Compiler) em Cloudflare Workers. Rotas principais usam ssr: 'data-only' para hidratar sessão e coleções em 1 passo no Worker, enquanto rotas filhas operam client-first com prefetch por intenção e RealtimeDurableObject hibernável com ACLs avaliadas na borda.",
        decisions: [
          {
            title: "Sincronia atômica de Kanban e posicionamento O(1)",
            problem:
              "Mover cards entre colunas do Kanban precisa atualizar o status canônico da tarefa sem race conditions nem reordenação em massa da tabela.",
            discarded:
              "Persistir ordem por índice inteiro sequencial (exigindo UPDATE em lote de todas as linhas da coluna a cada drag-and-drop).",
            solution:
              "Índice único parcial (project_section_project_mapped_status_unique) mantém coluna e task.status sincronizados em uma única operação, aliado a posicionamento fracionário por ponto médio.",
          },
          {
            title: "ACLs em WebSocket hibernável e navegação instantânea",
            problem:
              "Projetos restritos não podem vazar eventos em broadcast, e consultar o banco a cada evento ou transição de rota penaliza a latência.",
            discarded:
              "Consultar o D1 a cada broadcast de WebSocket para validar permissão do membro conectado.",
            solution:
              "RealtimeDurableObject persiste identidade e papel via serializeAttachment durante a hibernação para filtrar eventos sem ler o D1, mantendo HotEventRing (50 eventos/canal) e supressão de eco por clientId da aba.",
          },
          {
            title: "Orçamentos executáveis de queries SQL",
            problem:
              "Regressões silenciosas de N+1 degradam rapidamente endpoints multi-tenant em SQLite distribuído.",
            discarded:
              "Confiar apenas em revisão manual de código e logs reativos em produção para identificar N+1.",
            solution:
              "Suíte backend-perf.test.ts intercepta better-sqlite3.prepare para validar tetos estritos de statements nos caminhos críticos (getSession <= 2 e +0 em cache, switchActiveWorkspace <= 2, createWorkspace <= 4).",
          },
          {
            title: "Peculiaridades do D1 e empacotamento dual-runtime",
            problem:
              "O D1 em produção limita binds a 100 parâmetros e falhava em .get() vazio dentro de batches, enquanto libs de PDF/diagramas quebram o build SSR.",
            discarded:
              "Decompor o sistema em múltiplos serviços Node separados apenas para acomodar bibliotecas de cliente no build.",
            solution:
              "Helpers chunkIds(90), chunkRows, executeBatch() com patch para .get() vazio e aliases no Vite para isolar dependências exclusivamente browser do runtime Workers.",
          },
        ],
      },
      techGroups: [
        {
          category: "Frontend & Estado",
          items: ["TanStack Start, Router, Query & Table", "React 19 (Compiler)", "Tailwind CSS v4", "Base UI + shadcn/ui", "TipTap & dnd-kit", "Recharts"],
        },
        {
          category: "Cloudflare Edge & Dados",
          items: ["Cloudflare Workers", "Cloudflare D1", "Cloudflare R2", "Drizzle ORM", "RealtimeDurableObject", "Edge Cache (caches.default)"],
        },
        {
          category: "Auth, Integrações & Billing",
          items: ["Better Auth", "Meta WhatsApp Cloud API", "GitHub App Webhooks", "Gemini 2.0 Flash (Opt-in)", "Stripe Billing (BRL)"],
        },
        {
          category: "Qualidade & Tooling",
          items: ["Vite 8", "Vitest (112 specs + SQL budgets)", "Playwright (47 E2E)", "Zod"],
        },
      ],
    },
    year: 2026,
    category: "SaaS B2B / Gestão de Projetos & Operações",
  },
];

export const projectsEn: ProjectDetails[] = [
  {
    id: "kataly",
    type: "saas",
    title: "Kataly",
    tagline: "Edge-Native Multi-Tenant E-Commerce, CRM & WhatsApp Sales Platform",
    description:
      "Multi-workspace SaaS for Brazilian SMB merchants unifying a Puck CMS storefront builder, order fulfillment, CRM, Mercado Pago split checkout, and a WhatsApp Cloud API sales agent on Cloudflare Workers.",
    longDescription:
      "Kataly is a multi-tenant e-commerce and WhatsApp commerce SaaS built on Cloudflare Workers, D1, R2, and Durable Objects. It brings together a Puck CMS storefront builder, unified order fulfillment and CRM, transparent split checkout via Mercado Pago, SuperFrete shipping, Bling ERP sync, 14 preset event-driven store automations, and three specialized Gemini agents with OTP-authenticated customer actions.",
    image: "/optimized-app.webp",
    images: [
      "/optimized-app.webp",
      "/kataly-dashboard.webp",
      "/kataly-page-builder.webp",
      "/kataly-personalize.webp",
    ],
    status: "public",
    technologies: [
      { name: "TanStack Start" },
      { name: "React 19" },
      { name: "Cloudflare Workers & D1" },
      { name: "Durable Objects & R2" },
      { name: "Drizzle ORM" },
      { name: "Better Auth" },
      { name: "Puck CMS" },
      { name: "WhatsApp Cloud API" },
      { name: "Google Gemini AI" },
      { name: "Mercado Pago & Stripe" },
    ],
    demoUrl: "https://kataly.com.br",
    caseStudy: {
      executiveSummary:
        "Kataly is a multi-tenant e-commerce and WhatsApp commerce SaaS architected end-to-end on Cloudflare Workers, D1 (distributed SQLite), R2, and Durable Objects with a TanStack Start and React 19 frontend. Built for SMB retail merchants (up to 50 workspaces per account and 20 members per workspace), it unifies a Puck CMS storefront builder, order fulfillment, CRM, Mercado Pago split checkout, SuperFrete shipping, Bling ERP sync, and 3 Gemini AI agents. In production, active workspace, 29 RBAC capabilities, and plan resolve in 1 memoized SQL JOIN per request, WhatsApp message bursts serialize inside per-conversation Durable Objects with a 1500 ms debounce, and the codebase is verified by 53 D1 tables, 90 routes, 250 Vitest specs, and 50 Playwright E2E tests.",
      role: "Creator & Full-Stack Engineer (0→1)",
      operationStatus: "In production · v1 architecture shipped",
      context: {
        problem:
          "SMB retail merchants typically stitch together disconnected storefront, CRM, WhatsApp support, checkout split, shipping, and ERP tools — causing inventory drift, lost sales context, and high operational overhead.",
        audience:
          "Brazilian small and mid-sized retail merchants managing online catalogs, WhatsApp-assisted sales, and multi-member teams (supporting up to 50 workspaces per account and 20 members per workspace).",
      },
      scope: [
        {
          label: "Persistence",
          value: "53 D1 + 4 DO tables",
          detail: "48 SQL migrations via Drizzle ORM",
        },
        {
          label: "App Surface",
          value: "90 routes · 50 actions",
          detail: "54 Zod schemas and 64 API hook modules",
        },
        {
          label: "Edge & AI",
          value: "2 Durable Objects · 3 agents",
          detail: "26 WhatsApp customer skills",
        },
        {
          label: "Test Suite",
          value: "250 Vitest + 50 E2E",
          detail: "Local SQLite, Miniflare & Playwright",
        },
      ],
      capabilities: [
        {
          title: "Storefront & Puck CMS",
          summary: "Visual editor decoupled from the public storefront runtime for fast edge delivery.",
          items: [
            "Store and showcase modes with a 56-block Puck whitelist, 38 on-demand CSS themes, and 4 style presets.",
            "Multi-tenant routing over /loja/$slug, subdomains (*.kataly.com.br), and verified custom domains.",
            "Catalog search, favorites, customer portal, HMAC-signed order confirmation, and public order tracking.",
          ],
        },
        {
          title: "Orders, CRM & Financial Ops",
          summary: "Single source of truth shared across storefront checkout, fulfillment, and CRM.",
          items: [
            "Unified sales and orderItems schema powering table views and a 6-column fulfillment Kanban board.",
            "Normalized CRM (customers, addresses, tags), coupons, product reviews, and affiliate commission tracking.",
            "Expense ledger, R2/local asset library, and Google Shopping XML product feed generation.",
          ],
        },
        {
          title: "WhatsApp Cloud API & 3 Gemini Agents",
          summary: "Transactional conversational commerce routed via Cloudflare AI Gateway with strict tenant isolation.",
          items: [
            "Multi-tenant webhook resolved by phone_number_id (zero fallback) with x-hub-signature-256 verification and shared inbox.",
            "Store WhatsApp agent with 26 skills (catalog, cart, shipping, checkout, order status/refund) gated by CSPRNG 6-digit email OTP.",
            "Internal dashboard copilot (7-tool router) and Puck XML agent for schema-validated page generation and editing.",
          ],
        },
        {
          title: "Split Checkout, Shipping & Automations",
          summary: "Production commerce integrations tailored for Brazilian payment and logistics rails.",
          items: [
            "Mercado Pago OAuth transparent split checkout calculating marketplaceFee per owner plan (2%, 1%, or 0.5%).",
            "SuperFrete shipping quotes and label lifecycle, Bling ERP OAuth2 order export, and Stripe/PIX SaaS billing.",
            "14 preset event-driven store automations (revenue, status, retention, ops) with status-change cancellation and idempotency.",
          ],
        },
      ],
      architecture: {
        summary:
          "Full-stack TanStack Start and React 19 application running on Cloudflare Workers with Smart Placement. Active workspace, role (29 RBAC capabilities), and subscription resolve in 1 SQL JOIN memoized per request via AsyncLocalStorage, backed by dual persistence (D1 + R2 in production; better-sqlite3 + local storage in dev/tests).",
        decisions: [
          {
            title: "D1 100-Bind Parameter Limit & Drizzle Batch Bug",
            problem:
              "Local SQLite permits 999+ bind variables while production Cloudflare D1 fails above 100, and drizzle-orm@0.45.4 crashed when .get() inside db.batch() returned zero rows.",
            discarded:
              "Migrating persistence to an external managed Postgres cluster over TCP, which would introduce cross-region edge-to-DB hop latency and fixed idle hosting costs.",
            solution:
              "Built chunkIds(90), chunkRows, and executeBatch() helpers for safe chunking, and patched D1PreparedQuery.prototype.mapGetResult during database initialization.",
          },
          {
            title: "WhatsApp Message Bursts & AI Latency Budget",
            problem:
              "Customers send rapid multi-message bursts while Workers enforce tight execution and upstream LLM timeout limits.",
            discarded:
              "Handling every webhook statelessly in the main Worker or exposing all 26 tools to an unrestricted single-turn LLM prompt.",
            solution:
              "WhatsAppConversationDurableObject acts as a per-conversation Actor with a 1500 ms alarm debounce, crash-safe inflight_buffer, and DLQ; deterministic tool routers cap calls at <=10 tools/turn under an 18s timeout with transient fallback.",
          },
          {
            title: "Workers Bundle Budget & Storefront Edge Caching",
            problem:
              "Shipping the full @puckeditor/core runtime, payment SDKs, and PDF libraries in SSR inflates Worker bundles and slows public storefronts.",
            discarded:
              "Sharing one monolithic editor + admin bundle across public merchant storefronts.",
            solution:
              "Public storefronts render through a zero-editor-runtime StorefrontPuckRender behind a 2-tier cache (500-entry isolate Map + build-keyed caches.default with targeted purge), while Vite stubs browser-only libs in SSR.",
          },
          {
            title: "Replacing Node Graphs & Split Order Entities",
            problem:
              "Freeform node workflow builders created merchant onboarding friction, and separate order/sale entities caused state drift.",
            discarded:
              "Keeping a freeform node-graph automation canvas and maintaining separate storefront order vs. internal sale tables.",
            solution:
              "Replaced the node canvas with 14 high-intent preset store automations and consolidated fulfillment onto sales + orderItems with synchronized query invalidation.",
          },
        ],
      },
      techGroups: [
        {
          category: "Frontend & State",
          items: ["TanStack Start & Router", "React 19", "TypeScript 7", "Tailwind CSS v4", "Base UI + shadcn/ui", "Puck CMS"],
        },
        {
          category: "Cloudflare Edge & Data",
          items: ["Cloudflare Workers", "Cloudflare D1", "Cloudflare R2", "Drizzle ORM", "RealtimeDurableObject", "WhatsAppConversationDO"],
        },
        {
          category: "Auth, Payments & APIs",
          items: ["Better Auth", "Meta WhatsApp Cloud API", "Google Gemini (AI Gateway)", "Mercado Pago OAuth Split", "Stripe & PIX", "SuperFrete & Bling ERP"],
        },
        {
          category: "Quality & Tooling",
          items: ["Vite 8", "Vitest (250 specs)", "Playwright (50 E2E)", "Zod", "Oxlint & Oxfmt"],
        },
      ],
    },
    year: 2026,
    category: "SaaS / E-Commerce & WhatsApp Commerce",
  },
  {
    id: "cadenty",
    type: "saas",
    title: "Cadenty",
    tagline: "Real-Time Project Management, Formal Approvals & Operational Automation",
    description:
      "B2B SaaS for agencies and service teams featuring 5 operational pillars, 6 synchronized views, completion-locked formal approvals, official WhatsApp alerts, and fixed BRL team pricing.",
    longDescription:
      "Cadenty is a B2B SaaS platform built on Cloudflare Workers, D1, R2, and Durable Objects for agencies, consultancies, and delivery squads. It organizes execution across 5 fixed workspace areas and 6 synchronized views (including a Gantt timeline with DFS anti-cycle validation), completion-locked formal approvals, public briefing intake forms, cascade-bounded automation rules, Meta WhatsApp Cloud API outbound notifications, GitHub PR-to-task sync, and an opt-in zero-retention Gemini assistant.",
    image: "/cadenty-home.webp",
    images: ["/cadenty-home.webp", "/cadenty-features.webp", "/cadenty-pricing.webp"],
    status: "demo-only",
    technologies: [
      { name: "TanStack Start" },
      { name: "React 19" },
      { name: "Cloudflare Workers & D1" },
      { name: "Durable Objects & R2" },
      { name: "Drizzle ORM" },
      { name: "Better Auth" },
      { name: "Meta WhatsApp Cloud API" },
      { name: "Google Gemini AI" },
      { name: "Stripe Billing" },
    ],
    demoUrl: "https://cadenty.app/",
    caseStudy: {
      executiveSummary:
        "Cadenty is a B2B SaaS platform for project operations and formal client approvals built on Cloudflare Workers, D1, R2, and Durable Objects with TanStack Start and React 19. Engineered for agencies and delivery squads (3–25+ members), it unifies 5 fixed operational pillars and 6 synchronized views (including a Gantt timeline with server-side DFS cycle detection), completion-locked approvals, Meta WhatsApp Cloud API alerts, GitHub PR-to-task sync, and an opt-in zero-retention Gemini assistant. The system runs across 44 D1 tables, 18 RBAC permissions, hibernatable WebSockets with zero-DB-read ACLs, and 112 Vitest specs (including executable SQL query budgets) plus 47 Playwright E2E tests.",
      role: "Creator & Full-Stack Engineer (0→1)",
      operationStatus: "Live public demo · v1 architecture shipped",
      context: {
        problem:
          "Agencies and service squads lose operational context across spreadsheets, disconnected Kanban boards, and informal chat sign-offs — while global tools charge per seat in USD, including external client guests.",
        audience:
          "Brazilian digital agencies, consultancies, studios, and product/ops teams (3–25+ active members) collaborating with external stakeholders whose viewer seats remain excluded from paid quotas.",
      },
      scope: [
        {
          label: "Persistence",
          value: "44 D1 + 2 DO tables",
          detail: "31 SQL migrations via Drizzle ORM",
        },
        {
          label: "App Surface",
          value: "39 routes · 23 actions",
          detail: "28 Zod schemas and 8 API routes",
        },
        {
          label: "Governance & Flow",
          value: "5 areas · 6+1 views · 18 RBAC",
          detail: "Full audit_log trail",
        },
        {
          label: "Test Suite",
          value: "112 Vitest + 47 E2E",
          detail: "Includes executable SQL query budgets",
        },
      ],
      capabilities: [
        {
          title: "5 Fixed Pillars & Synchronized Views",
          summary: "Opinionated structure built for day-one adoption without setup bloat.",
          items: [
            "5 fixed operational pillars (Home, My Tasks, Inbox, Projects, Teams) plus a dedicated workspace governance console.",
            "6 synchronized task views on one state graph: List, Kanban with WIP limits, Calendar, Gantt (14d/30d/90d zoom & conflict detection), Dashboard, and Files, plus a project Activity tab.",
            "Server-side DAG validation (DFS with visited + inStack) rejecting direct and transitive dependency cycles before insert.",
          ],
        },
        {
          title: "Formal Approvals, Briefing Forms & Rules",
          summary: "Structured delivery gates from client intake to verified completion.",
          items: [
            "Formal task approvals (pending, approved, rejected, changes_requested) with a completion hard-lock in both task updates and Kanban moves.",
            "Public shareable briefing forms (/f/$workspaceSlug/$formSlug) bound to custom field schemas with 20 req/60s rate limiting.",
            "Rule engine with 6 triggers, 5 operators, and 7 actions enforcing max cascade depth <= 3, single-UPDATE coalescing, and SHA-256 idempotency.",
          ],
        },
        {
          title: "Integrations & Opt-In AI Assistant",
          summary: "Event-driven integrations with explicit data governance.",
          items: [
            "Meta WhatsApp Cloud API (Graph v20.0) outbound task/approval notifications and HMAC-SHA256 verified webhook status tracking.",
            "GitHub App webhook parsing CAD-123 / task-<id> references in branches and PRs to advance stages and close tasks on merge.",
            "Opt-in Gemini 2.0 Flash assistant (off by default, audit-logged consent, zero_retention, monthly token cap) returning reviewable suggestions only.",
          ],
        },
        {
          title: "Granular RBAC, Portability & BRL Billing",
          summary: "Multi-tenant security controls and predictable local-currency pricing.",
          items: [
            "3-tier RBAC (Workspace with 18 atomic permissions, Team, Project) with team inheritance, strict security headers, and audit_log.",
            "Column-inferred CSV import with pre-commit preview alongside full CSV and JSON project exports.",
            "Stripe BRL billing (Free, Essential R$ 149/mo, Pro R$ 249/mo, Enterprise) with 24h grace period and non-destructive downgrades.",
          ],
        },
      ],
      architecture: {
        summary:
          "TanStack Start and React 19 (React Compiler) deployed on Cloudflare Workers with Smart Placement. Core dashboard routes use ssr: 'data-only' to dehydrate session and collections in one Worker pass, while child routes navigate client-first via intent prefetching and a hibernatable RealtimeDurableObject.",
        decisions: [
          {
            title: "Atomic Kanban-Status Sync & O(1) Positioning",
            problem:
              "Moving tasks across Kanban columns must keep canonical task status and completion timestamps consistent without rewriting row positions.",
            discarded:
              "Storing dense sequential integer ranks that require multi-row UPDATE sweeps on every drag-and-drop reorder.",
            solution:
              "A partial unique index (project_section_project_mapped_status_unique) keeps section transitions atomically coupled to task.status, paired with float midpoint fractional indexing.",
          },
          {
            title: "Hibernatable WebSocket ACLs & Zero-Echo Sync",
            problem:
              "Restricted project events cannot leak across workspace members, and hitting D1 on every broadcast or route switch hurts latency.",
            discarded:
              "Querying D1 on every WebSocket broadcast to re-verify each connected member's project permissions.",
            solution:
              "RealtimeDurableObject restores member identity and role via serializeAttachment across DO hibernation for zero-DB-read ACL filtering, backed by a HotEventRing (50 events/channel) and tab clientId self-echo suppression.",
          },
          {
            title: "Executable SQL Query Budgets",
            problem:
              "Silent N+1 queries degrade latency unpredictably on distributed edge SQLite under multi-tenant load.",
            discarded:
              "Relying only on manual code review and reactive production logs to catch N+1 query regressions.",
            solution:
              "Automated tests in backend-perf.test.ts wrap better-sqlite3.prepare to enforce strict statement ceilings on hot paths (getSession <= 2 then +0 cached, switchActiveWorkspace <= 2, createWorkspace <= 4).",
          },
          {
            title: "D1 Batch Limits & Dual-Runtime Packaging",
            problem:
              "Production D1 caps queries at 100 bind parameters and breaks on empty .get() results inside batches, while browser-only libraries break SSR builds.",
            discarded:
              "Splitting the application into separate Node microservices purely to isolate browser-only client dependencies.",
            solution:
              "Implemented chunkIds(90), chunkRows, executeBatch() with an empty-.get() batch patch, and Vite SSR stubs isolating client-only dependencies from Worker bundles.",
          },
        ],
      },
      techGroups: [
        {
          category: "Frontend & State",
          items: ["TanStack Start, Router, Query & Table", "React 19 (Compiler)", "Tailwind CSS v4", "Base UI + shadcn/ui", "TipTap & dnd-kit", "Recharts"],
        },
        {
          category: "Cloudflare Edge & Data",
          items: ["Cloudflare Workers", "Cloudflare D1", "Cloudflare R2", "Drizzle ORM", "RealtimeDurableObject", "Edge Cache (caches.default)"],
        },
        {
          category: "Auth, Integrations & Billing",
          items: ["Better Auth", "Meta WhatsApp Cloud API", "GitHub App Webhooks", "Gemini 2.0 Flash (Opt-in)", "Stripe Billing (BRL)"],
        },
        {
          category: "Quality & Tooling",
          items: ["Vite 8", "Vitest (112 specs + SQL budgets)", "Playwright (47 E2E)", "Zod"],
        },
      ],
    },
    year: 2026,
    category: "B2B SaaS / Project & Operations Management",
  },
];

export function getProjects(lang: Locale = "pt"): ProjectDetails[] {
  return lang === "en" ? projectsEn : projectsPt;
}

export const projects: ProjectDetails[] = projectsPt;
