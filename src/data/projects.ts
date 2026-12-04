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
    imageAlts: [
      "Painel administrativo do SaaS Kataly exibindo Kanban de pedidos, métricas de vendas e gestão comercial em React 19",
      "Dashboard analítico do Kataly com faturamento por workspace, status de pedidos e automações na Cloudflare Edge",
      "Construtor visual de lojas do Kataly com Puck CMS e blocos modulares para e-commerce multi-tenant",
      "Tela de personalização de vitrine, temas e identidade visual por loja no SaaS Kataly",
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
    imageAlts: [
      "Interface principal do SaaS B2B Cadenty para gestão de projetos, aprovações formais e operação de agências",
      "Visão das 6 interfaces sincronizadas do Cadenty: Lista, Kanban WIP, Calendário, Gantt, Painel e Arquivos",
      "Página de planos com preço fixo em Reais por equipe e clientes gratuitos no Cadenty",
    ],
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
  {
    id: "zigno",
    type: "saas",
    title: "Zigno",
    tagline: "Propostas Comerciais Interativas, Rastreamento em Tempo Real e Assinatura Eletrônica",
    description:
      "Plataforma SaaS B2B multi-tenant para criação, envio e fechamento de propostas comerciais com link interativo, telemetria de leitura, negociação versionada, assinatura eletrônica nativa e PDF selado.",
    longDescription:
      "Zigno é uma plataforma SaaS B2B construída sobre Cloudflare Workers, D1, R2 e Durable Objects para agências, consultorias e equipes comerciais brasileiras. Permite montar propostas ricas em TipTap com itens opcionais e recorrência em Reais, acompanhar visualizações e tempo na seção de preços em tempo real via WebSockets hibernáveis, registrar solicitações de alteração com histórico imutável de versões e concluir o aceite com assinatura eletrônica (MP 2.200-2/2001), hash SHA-256 e PDF selado no servidor.",
    image: "/zigno-home.webp",
    images: ["/zigno-home.webp"],
    imageAlts: [
      "Plataforma SaaS B2B Zigno para criação de propostas comerciais interativas, telemetria de leitura e assinatura eletrônica",
    ],
    status: "public",
    technologies: [
      { name: "TanStack Start" },
      { name: "React 19" },
      { name: "Cloudflare Workers & D1" },
      { name: "Durable Objects & R2" },
      { name: "Drizzle ORM" },
      { name: "Better Auth" },
      { name: "TipTap v3 & pdf-lib" },
      { name: "WhatsApp Cloud API" },
      { name: "Stripe Billing" },
    ],
    demoUrl: "https://zigno.rafaelsfcarvalho.com",
    caseStudy: {
      executiveSummary:
        "Zigno é um SaaS B2B multi-tenant para propostas comerciais interativas e assinatura eletrônica nativa, desenvolvido ponta a ponta sobre Cloudflare Workers, D1, R2 e Durable Objects com TanStack Start e React 19. Projetado para agências, consultorias e times comerciais no Brasil, substitui PDFs estáticos por links interativos (/p/$token) com telemetria de leitura, negociação versionada, domínios customizados (Cloudflare for SaaS) e fechamento jurídico com hash SHA-256 e PDF selado via pdf-lib. Opera com 27 tabelas D1, 49 rotas, 68 arquivos Vitest e 26 specs Playwright E2E.",
      role: "Autor & Engenheiro Full-Stack (0→1)",
      operationStatus: "Em produção · Arquitetura v1 entregue e autônoma",
      context: {
        problem:
          "Agências e consultorias enviam propostas em PDF estático sem saber se o cliente abriu, quanto tempo analisou o preço ou como negociar revisões sem perder o histórico e travar o aceite jurídico.",
        audience:
          "Agências digitais, consultorias, estúdios, freelancers e pequenas/médias equipes comerciais brasileiras operando em PT-BR e Reais (BRL).",
      },
      scope: [
        {
          label: "Persistência",
          value: "27 tabelas D1 + 1 DO",
          detail: "3 migrações SQL com Drizzle ORM",
        },
        {
          label: "Superfície",
          value: "49 rotas · 14 actions",
          detail: "18 schemas Zod e 10 rotas de API",
        },
        {
          label: "Realtime & PDF",
          value: "WebSocket DO · pdf-lib",
          detail: "Rate limit em 16 shards + SHA-256",
        },
        {
          label: "Qualidade",
          value: "68 Vitest + 26 E2E",
          detail: "Orçamentos de queries SQL + axe-core",
        },
      ],
      capabilities: [
        {
          title: "Editor Rico, Catálogo & Precificação Interativa",
          summary: "Autoria ágil com variáveis dinâmicas e seleção pelo comprador.",
          items: [
            "Editor TipTap v3 com slash commands, recorte de logo/banner, variáveis dinâmicas ({{cliente.nome}}, {{proposta.total}}) e biblioteca de templates.",
            "Catálogo reutilizável de serviços, CRM de clientes (PF/PJ com CPF/CNPJ) e itens em centavos com descontos e ciclos (único, mensal, anual).",
            "Itens obrigatórios, opcionais e de escolha exclusiva recalculados em tempo real no link público antes do aceite.",
          ],
        },
        {
          title: "Telemetria ao Vivo, Versões & Aditivos",
          summary: "Visibilidade completa do funil comercial após o envio.",
          items: [
            "Rastreamento em proposal_view com duração da visita e segundos dedicados à seção de preços.",
            "Fluxo de solicitação de alteração pelo cliente, snapshots imutáveis com diff (proposal_version) e aditivos pós-aceite (proposal_amendment).",
            "Presença, invalidação de queries e notificações em tempo real via RealtimeDurableObject com WebSocket Hibernation API.",
          ],
        },
        {
          title: "Assinatura Eletrônica & PDF Selado",
          summary: "Conformidade com MP nº 2.200-2/2001, Lei nº 14.063/2020 e LGPD.",
          items: [
            "Assinatura desenhada em canvas (PNG no R2) ou digitada, capturando CPF/CNPJ, IP, User-Agent e timestamp UTC.",
            "Snapshot JSON canônico com digest SHA-256 via Web Crypto e bloqueio imutável da proposta após aceite.",
            "Geração server-side de PDF selado com certificado de auditoria embutido via pdf-lib.",
          ],
        },
        {
          title: "Multi-Tenancy, Domínios Customizados & Billing BRL",
          summary: "Operação white-label na borda com governança de planos.",
          items: [
            "RBAC por workspace (owner, admin, member), convites por e-mail via Resend, trilha em audit_log e alertas via WhatsApp Cloud API.",
            "Domínios customizados via Cloudflare for SaaS com SSL automático e isolamento estrito de tenant.",
            "Assinaturas em Reais via Stripe (Free, Pro R$ 49/mês, Business R$ 119/mês, assentos extras e trial reverso de 7 dias) com idempotência de webhooks.",
          ],
        },
      ],
      architecture: {
        summary:
          "TanStack Start com React 19 (React Compiler) e Vite 8 sobre Cloudflare Workers. A persistência opera em modo dual (D1 + R2 em produção; better-sqlite3 em WAL/memória + storage local em dev/testes), com rotas públicas pré-renderizadas, cache na borda por build-ID e WebSockets hibernáveis no Durable Object.",
        decisions: [
          {
            title: "Trava atômica de aceite e não-repúdio criptográfico",
            problem:
              "Dois cliques simultâneos ou chamadas concorrentes no link público poderiam gerar aceites duplicados ou assinaturas órfãs no R2.",
            discarded:
              "Verificar o status em um SELECT prévio e atualizar em seguida fora de uma condição atômica.",
            solution:
              "UPDATE condicional atômico (WHERE id = ? AND status = 'published' RETURNING id) com limpeza em background do PNG em conflito, aliado a snapshot canônico SHA-256 e códigos de acesso protegidos com PBKDF2-SHA256 (100k iterações) e cookies HMAC.",
          },
          {
            title: "Isolamento de domínios customizados contra header spoofing",
            problem:
              "Servir propostas white-label em domínios de clientes na mesma aplicação exige mapear hostname -> tenant sem confiar em headers enviados pelo cliente.",
            discarded:
              "Consultar o D1 a cada requisição pública de página ou confiar diretamente em headers encaminhados.",
            solution:
              "Resolução em dois níveis (Map local 60s + caches.default 5min) injetando x-tenant-slug internamente, remoção obrigatória desse header no domínio raiz e validação por proposta em assertProposalMatchesTenantSlug.",
          },
          {
            title: "Orçamentos de queries SQL e fatiamento para o D1",
            problem:
              "O D1 falha acima de 100 parâmetros bindados por query e regressões N+1 degradam endpoints multi-tenant.",
            discarded:
              "Executar queries sem fatiamento ou depender apenas de revisão manual para detectar N+1.",
            solution:
              "Helpers chunkRows/chunkIds(90), executeBatch() dual-runtime, memoização por requisição via AsyncLocalStorage e testes em backend-perf.test.ts impondo tetos de statements preparados.",
          },
        ],
      },
      techGroups: [
        {
          category: "Frontend & Editor",
          items: ["TanStack Start, Router, Query & Table", "React 19 (Compiler)", "Tailwind CSS v4", "Base UI + shadcn/ui", "TipTap v3 & Recharts"],
        },
        {
          category: "Cloudflare Edge & Dados",
          items: ["Cloudflare Workers", "Cloudflare D1 & R2", "Drizzle ORM", "RealtimeDurableObject", "Cloudflare for SaaS"],
        },
        {
          category: "Auth, Documentos & Integrações",
          items: ["Better Auth", "pdf-lib (PDF Selado)", "Stripe Billing (BRL)", "WhatsApp Cloud API", "Resend & PostHog"],
        },
        {
          category: "Qualidade & Tooling",
          items: ["Vite 8", "Vitest (68 specs + SQL budgets)", "Playwright (26 E2E + axe-core)", "Zod v4 & oxlint"],
        },
      ],
    },
    year: 2026,
    category: "SaaS B2B / Propostas Comerciais & Assinatura",
  },
  {
    id: "vistoriz",
    type: "saas",
    title: "Vistoriz",
    tagline: "Checklist Digital, Vistoria Fotográfica com GPS e Pagamento PIX no Guincho",
    description:
      "Plataforma SaaS multi-tenant para empresas de guincho e operadores autônomos com ordens de serviço, vistoria fotográfica em 4 etapas, assinatura em campo, PIX BACEN, checkout Mercado Pago e laudo em PDF.",
    longDescription:
      "Vistoriz é um SaaS multi-tenant construído sobre Cloudflare Workers, D1, R2 e Durable Objects para digitalizar operações de guincho e socorro veicular (com foco em conformidade LC 213/2025 e SUSEP). Substitui blocos carbonados por ordens de serviço sequenciais (GRU-YYYY-NNNNNN), wizard de vistoria em 4 etapas com compressão WebP e correção EXIF no navegador, assinatura na origem e entrega, geração de QR Code PIX padrão BACEN, checkout via Mercado Pago, laudos em PDF white-label e exportação em lote CSV/ZIP.",
    image: "/vistoriz-home.webp",
    images: ["/vistoriz-home.webp"],
    imageAlts: [
      "Sistema SaaS Vistoriz para frotas de guincho com ordens de serviço, vistoria fotográfica em 4 etapas e checkout PIX",
    ],
    status: "public",
    technologies: [
      { name: "TanStack Start" },
      { name: "React 19" },
      { name: "Cloudflare Workers & D1" },
      { name: "Durable Objects & R2" },
      { name: "Drizzle ORM" },
      { name: "Better Auth" },
      { name: "jsPDF & PIX BACEN" },
      { name: "Mercado Pago & Stripe" },
      { name: "OpenStreetMap Nominatim" },
    ],
    demoUrl: "https://vistoriz.rafaelsfcarvalho.com",
    caseStudy: {
      executiveSummary:
        "Vistoriz é um SaaS multi-tenant de gestão operacional e vistoria veicular pericial para guinchos e assistências 24h, arquitetado sobre Cloudflare Workers, D1, R2 e Durable Objects com TanStack Start e React 19. Digitaliza o ciclo completo da ocorrência — da fila de despacho e tarifário dinâmico ao wizard de vistoria em 4 etapas com fotos geolocalizadas, assinatura do cliente/destinatário, QR Code PIX BACEN na beira da pista, laudo PDF white-label e link público revogável (/tow/$token). Opera com 23 tabelas D1 + 1 tabela em DO SQLite, 52 rotas, 72 arquivos Vitest e 28 specs Playwright E2E.",
      role: "Autor & Engenheiro Full-Stack (0→1)",
      operationStatus: "Em produção · Arquitetura v1 entregue e autônoma",
      context: {
        problem:
          "Empresas de guincho e operadores autônomos ainda dependem de papel carbonado e fotos soltas no WhatsApp, sofrendo com contestações de avarias pré-existentes, falta de evidência jurídica e atrasos na cobrança em campo.",
        audience:
          "Operadores autônomos/MEI (Operador Solo, 1 caminhão), frotas locais (3–10 caminhões) e redes de assistência 24h, seguradoras e associações de proteção veicular.",
      },
      scope: [
        {
          label: "Persistência",
          value: "23 tabelas D1 + 1 DO SQLite",
          detail: "Drizzle ORM + RealtimeDurableObject",
        },
        {
          label: "Superfície",
          value: "52 rotas · 16 actions",
          detail: "10 rotas de API + link público /tow/$token",
        },
        {
          label: "Campo & Pagamentos",
          value: "Wizard 4 etapas · PIX/MP",
          detail: "Laudo PDF white-label + ZIP CRC-32",
        },
        {
          label: "Qualidade",
          value: "72 Vitest + 28 E2E",
          detail: "Tetos de SQL preparados em hot paths",
        },
      ],
      capabilities: [
        {
          title: "Ordens de Serviço, Despacho & Tarifário",
          summary: "Controle operacional com snapshots legais imutáveis.",
          items: [
            "Protocolos sequenciais por workspace (GRU-YYYY-NNNNNN) com máquina de estados protegida (draft → assigned → in_progress → completed | cancelled).",
            "Snapshots jurídicos congelados na OS (placa, modelo, cor, cliente/CPF-CNPJ e tarifário) e cálculo Haversine de distância com cache de geocodificação Nominatim de 30 dias no D1.",
            "Fila de despacho, perfis de operadores, catálogos de clientes/veículos, 10 tipos de serviço pré-semeados e RBAC com 4 papéis (owner, admin, member, operator).",
          ],
        },
        {
          title: "Wizard de Vistoria em 4 Etapas",
          summary: "Evidências periciais rápidas mesmo em 4G instável.",
          items: [
            "Etapa 1–4: checklist versionado de avarias + assinatura do cliente em canvas, 4–10 fotos de embarque, 4–10 fotos de entrega e conferência do destinatário.",
            "Auto-save esparso durante o preenchimento e upload em lote com compressão WebP no navegador.",
            "Atualização de presença e notificações ao vivo via RealtimeDurableObject com WebSocket Hibernation.",
          ],
        },
        {
          title: "Laudo PDF White-Label, ZIP & Link Público",
          summary: "Compartilhamento seguro e portabilidade total de evidências.",
          items: [
            "Geração de laudo PDF white-label via jsPDF com logo, fotos, carimbo de GPS/horário e assinaturas opacas.",
            "Link público /tow/$token com token opaco de 256 bits (SHA-256 tokenHash), expiração configurável e revogação imediata.",
            "Exportação client-side em ZIP (builder próprio store-only com CRC-32) e exportação CSV server-side com limite de 5.000 linhas.",
          ],
        },
        {
          title: "Cobrança em Campo (PIX & Mercado Pago) + SaaS",
          summary: "Recebimento imediato pelo serviço e assinaturas em Reais.",
          items: [
            "Gerador de PIX BR Code padrão BACEN (EMV QRCPS-MPM + CRC16-CCITT) na beira da pista sem dependência de gateway externo.",
            "Integração OAuth com Mercado Pago para checkout online por ordem de serviço com webhook de confirmação.",
            "Assinaturas SaaS via Stripe (Operador Solo R$ 59/mês e Frotas & Empresas R$ 169/mês).",
          ],
        },
      ],
      architecture: {
        summary:
          "TanStack Start e React 19 em Cloudflare Workers com Smart Placement. Contexto de workspace, papel RBAC e billing são resolvidos em 1 JOIN de 4 tabelas com memoização por requisição (fail-closed, sem cache entre requisições), enquanto o pipeline de imagens e PDFs roda no cliente para poupar CPU da borda.",
        decisions: [
          {
            title: "Pipeline de imagens EXIF + WebP e PDF sem tainted canvas",
            problem:
              "Fotos de celular em campo chegam pesadas e rotacionadas por tags EXIF, enquanto assinaturas PNG transparentes ficavam com fundo preto ou geravam erro cross-origin no jsPDF.",
            discarded:
              "Processar redimensionamento e geração de PDFs pesados dentro de Cloudflare Workers sob limite estrito de CPU.",
            solution:
              "Leitura de orientação EXIF (0x0112) direto dos bytes via DataView, compressão WebP em Canvas (máx. 1920px) antes do upload e conversão via imageUrlToOpaquePngDataUrl preenchendo fundo #ffffff.",
          },
          {
            title: "Orçamentos executáveis de SQL e cache fail-closed",
            problem:
              "Revogações de acesso precisam ter efeito imediato sem sacrificar latência com queries N+1 em listagens e detalhes de OS.",
            discarded:
              "Cachear sessão, papel RBAC ou status de assinatura entre requisições na memória do isolate.",
            solution:
              "Resolver 4 tabelas em 1 JOIN por requisição via AsyncLocalStorage e validar tetos rígidos de statements em backend-perf.test.ts (<= 4 statements para listar ou detalhar OS, 1 INSERT batched no seed).",
          },
          {
            title: "Isolamento de dependências browser-only no bundle SSR",
            problem:
              "Bibliotecas como jsPDF e jspdf-autotable quebram ou inflam o bundle do Cloudflare Worker durante o build SSR.",
            discarded:
              "Manter um microserviço Node separado apenas para renderizar laudos em PDF.",
            solution:
              "Plugin Vite browserOnlyStubsPlugin substitui essas dependências por stubs no SSR, mantendo o Worker enxuto e a geração de laudos e ZIPs 100% no cliente.",
          },
        ],
      },
      techGroups: [
        {
          category: "Frontend & Campo",
          items: ["TanStack Start, Router, Query & Table", "React 19", "Tailwind CSS v4", "Base UI + shadcn/ui", "Canvas EXIF/WebP & Recharts"],
        },
        {
          category: "Cloudflare Edge & Dados",
          items: ["Cloudflare Workers", "Cloudflare D1 & R2", "Drizzle ORM", "RealtimeDurableObject (DO SQLite)", "Edge Cache"],
        },
        {
          category: "Pagamentos, Documentos & Geo",
          items: ["Better Auth", "jsPDF + ZIP CRC-32", "PIX BACEN EMV", "Mercado Pago OAuth & Stripe", "OSM Nominatim + Resend"],
        },
        {
          category: "Qualidade & Tooling",
          items: ["Vite 8", "Vitest (72 specs + SQL budgets)", "Playwright (28 E2E)", "Zod v4 & oxlint"],
        },
      ],
    },
    year: 2026,
    category: "SaaS B2B / Operações de Guincho & Vistoria",
  },
  {
    id: "pedizz",
    type: "saas",
    title: "Pedizz",
    tagline: "Cardápio Digital Multi-Tenant, Delivery Próprio e Pedidos no WhatsApp na Edge",
    description:
      "Plataforma SaaS multi-tenant para restaurantes e delivery próprio sem comissão, com cardápio digital, cálculo de frete por bairro/raio, Pix automático (Mercado Pago), KDS em tempo real (Durable Objects) e notificações no WhatsApp.",
    longDescription:
      "Pedizz é um SaaS multi-tenant construído sobre Cloudflare Workers, D1, R2 e Durable Objects para restaurantes e operações de delivery venderem direto sem pagar comissão a marketplaces. Reúne cardápio digital responsivo com adicionais, promoções e cupons, checkout com Pix automático via Mercado Pago, cálculo de frete por bairro ou raio/km, painel de cozinha em tempo real via WebSocket (RealtimeDurableObject), impressão térmica, domínios customizados (Cloudflare for SaaS) e mensagens estruturadas no WhatsApp.",
    image: "/pedizz-app.webp",
    images: [
      "/pedizz-app.webp",
      "/pedizz-dashboard.webp",
      "/pedizz-frete.webp",
      "/pedizz-pagamentos.webp",
    ],
    imageAlts: [
      "Cardápio digital responsivo do SaaS Pedizz para pedidos diretos em restaurantes sem comissão de marketplace",
      "Painel operacional e KDS em tempo real via Durable Objects do Pedizz para gestão de pedidos e cozinha",
      "Motor de cálculo de frete por bairro ou raio em quilômetros configurado por restaurante no Pedizz",
      "Configuração de checkout com Pix automático via Mercado Pago integrado no SaaS Pedizz",
    ],
    status: "public",
    technologies: [
      { name: "TanStack Start" },
      { name: "React 19" },
      { name: "Cloudflare Workers & D1" },
      { name: "Durable Objects & R2" },
      { name: "Drizzle ORM" },
      { name: "Better Auth" },
      { name: "Mercado Pago & Stripe" },
      { name: "WhatsApp Cloud API" },
      { name: "Cloudflare for SaaS" },
    ],
    demoUrl: "https://pedizz.rafaelsfcarvalho.com",
    caseStudy: {
      executiveSummary:
        "Pedizz é uma plataforma SaaS multi-tenant de cardápio digital e delivery próprio sem comissão, arquitetada sobre Cloudflare Workers, D1 (SQLite distribuído), R2 e Durable Objects com TanStack Start e React 19. Permite que restaurantes publiquem seu cardápio em minutos, recebam pedidos com Pix automático (Mercado Pago) ou pagamento na entrega, calculem frete por bairro ou raio em km, acompanhem a cozinha em tempo real com alerta sonoro e impressão térmica, e automatizem atualizações via WhatsApp Cloud API. Opera com 30 tabelas no D1, 60 arquivos de rota, 43 suítes Vitest e 14 specs Playwright E2E.",
      role: "Autor & Engenheiro Full-Stack (0→1)",
      operationStatus: "Em produção · Arquitetura v1 entregue e autônoma",
      context: {
        problem:
          "Restaurantes perdem margem pagando comissões elevadas a marketplaces de delivery e sofrem com pedidos desorganizados no WhatsApp, sem cálculo automático de frete nem confirmação instantânea de Pix.",
        audience:
          "Hamburguerias, pizzarias, restaurantes e operações de delivery próprio que querem canal direto com marca própria, sem comissão por pedido.",
      },
      scope: [
        {
          label: "Persistência",
          value: "30 tabelas D1 + DO SQLite",
          detail: "Drizzle ORM + RealtimeDurableObject",
        },
        {
          label: "Superfície",
          value: "60 rotas · SSR + Edge Cache",
          detail: "Cardápio público + Painel KDS",
        },
        {
          label: "Pagamentos & Entrega",
          value: "Pix Mercado Pago · Frete km",
          detail: "Zonas por bairro/raio + Stripe SaaS",
        },
        {
          label: "Qualidade",
          value: "43 Vitest + 14 E2E",
          detail: "Orçamentos de SQL e dual-runtime",
        },
      ],
      capabilities: [
        {
          title: "Cardápio Digital, Adicionais & Promoções",
          summary: "Experiência mobile-first sem precisar baixar aplicativo.",
          items: [
            "Categorias, itens com grupos de adicionais (com controle de estoque por opção), observações, cupons de desconto e horários de funcionamento.",
            "Identidade visual personalizável (logo, banner, cores) e suporte a domínio próprio via Cloudflare for SaaS ou rota dedicada.",
            "Páginas públicas otimizadas com Edge Cache e invalidação seletiva ao atualizar produtos ou configurações da loja.",
          ],
        },
        {
          title: "Checkout, Pix Automático & Cálculo de Frete",
          summary: "Conversão direta com confirmação imediata de pagamento.",
          items: [
            "Integração OAuth com Mercado Pago para geração e confirmação automática de Pix via webhook, além de pagamento na entrega (dinheiro/cartão).",
            "Motor de frete configurável por bairros ou por faixas de distância (raio em km) com pedido mínimo por região.",
            "Assinaturas SaaS da plataforma gerenciadas via Stripe com controle de planos, limites e entitlements por workspace.",
          ],
        },
        {
          title: "Cozinha em Tempo Real (KDS) & WhatsApp",
          summary: "Operação sincronizada da entrada do pedido até a entrega.",
          items: [
            "Atualização instantânea de novos pedidos e mudanças de status via RealtimeDurableObject com WebSocket, alerta sonoro e impressão térmica.",
            "Envio de resumo estruturado do pedido e atualizações automáticas de status pelo WhatsApp Cloud API.",
            "Gestão multi-workspace com RBAC por membro, catálogo de clientes, histórico de pedidos e relatórios operacionais.",
          ],
        },
      ],
      architecture: {
        summary:
          "TanStack Start e React 19 rodando na borda com Cloudflare Workers, D1, R2 e RealtimeDurableObject. O painel administrativo adota fluxo clientside-first com cache em memória (0ms de transição entre abas), enquanto a vitrine pública combina SSR, Edge Cache seletivo e resolução multi-tenant por host ou slug.",
        decisions: [
          {
            title: "Isolamento multi-tenant e roteamento híbrido (subdomínio, domínio próprio e path)",
            problem:
              "Restaurantes precisam de URLs próprias amigáveis, mas ambientes em subdomínio de plataforma (4º nível) esbarram no limite de cobertura do Universal SSL gratuito.",
            discarded:
              "Forçar subdomínios em todos os ambientes ou manter código duplicado para rotas de loja.",
            solution:
              "Camada única de resolução em domain.ts e server.ts suportando custom domains (Cloudflare for SaaS), subdomínios e fallback automático por path (/restaurantes/$slug) controlado por variável de ambiente.",
          },
          {
            title: "Dual-runtime SQLite local vs. Cloudflare D1/R2/DO",
            problem:
              "Testes rápidos e desenvolvimento local com emuladores lentos reduzem a velocidade de iteração e dificultam testes determinísticos.",
            discarded:
              "Depender exclusivamente de wrangler dev remoto para rodar testes unitários e E2E.",
            solution:
              "Abstração em src/server/env.ts que executa localmente 100% sobre better-sqlite3 (WAL) e filesystem, mantendo paridade de schema Drizzle com D1, R2 e Durable Objects em produção.",
          },
        ],
      },
      techGroups: [
        {
          category: "Frontend & UX",
          items: ["TanStack Start, Router, Query & Form", "React 19", "Tailwind CSS v4", "Base UI + shadcn/ui", "Recharts & Tiptap"],
        },
        {
          category: "Cloudflare Edge & Dados",
          items: ["Cloudflare Workers", "Cloudflare D1 & R2", "Drizzle ORM", "RealtimeDurableObject (WebSocket)", "Edge Cache"],
        },
        {
          category: "Pagamentos, Auth & Mensageria",
          items: ["Better Auth", "Mercado Pago OAuth & Pix", "Stripe Billing", "WhatsApp Cloud API", "Resend"],
        },
        {
          category: "Qualidade & Tooling",
          items: ["Vite 8", "Vitest (43 suítes)", "Playwright (14 E2E)", "Zod v4, oxlint & oxfmt"],
        },
      ],
    },
    year: 2026,
    category: "SaaS B2B / Cardápio Digital & Delivery",
  },
  {
    id: "tiqx",
    type: "saas",
    title: "Tiqx",
    tagline: "Bilheteria Digital Multi-Tenant, Split Mercado Pago e Check-in Antifraude na Edge",
    description:
      "Plataforma SaaS multi-tenant de venda de ingressos com taxa de 4,9%, split automático via Mercado Pago, ingressos nominais com QR Code antifraude, portaria em tempo real (Durable Objects) e páginas de eventos e organizadores.",
    longDescription:
      "Tiqx é um SaaS multi-tenant construído sobre Cloudflare Workers, D1, R2 e Durable Objects para produtores de eventos venderem ingressos com taxa competitiva (4,9%) e recebimento direto via split no Mercado Pago. Inclui gestão de lotes e setores, emissão de ingressos nominais com QR Code antifraude, aplicativo/painel de portaria com validação em tempo real (<100ms), páginas públicas para eventos (/e/$slug) e organizadores (/o/$slug), gestão de equipe com RBAC e notificações transacionais.",
    image: "/tiqx-app.webp",
    images: [
      "/tiqx-app.webp",
      "/tiqx-dashboard.webp",
      "/tiqx-pagamentos.webp",
      "/tiqx-venda.webp",
    ],
    imageAlts: [
      "Plataforma de venda de ingressos Tiqx exibindo página pública de evento e emissão de QR Code nominal antifraude",
      "Painel administrativo do produtor de eventos no Tiqx com métricas de lotes, setores e check-in em tempo real",
      "Configuração de recebimento direto via split no Mercado Pago com taxa de 4,9% no SaaS Tiqx",
      "Fluxo de checkout e seleção de lotes de ingressos na plataforma Tiqx",
    ],
    status: "public",
    technologies: [
      { name: "TanStack Start" },
      { name: "React 19" },
      { name: "Cloudflare Workers & D1" },
      { name: "Durable Objects & R2" },
      { name: "Drizzle ORM" },
      { name: "Better Auth" },
      { name: "Mercado Pago Split" },
      { name: "Stripe Billing" },
      { name: "QR Code Antifraude" },
    ],
    demoUrl: "https://tiqx.rafaelsfcarvalho.com",
    caseStudy: {
      executiveSummary:
        "Tiqx é uma plataforma SaaS multi-tenant de bilheteria digital e gestão de portaria para produtores de eventos, arquitetada sobre Cloudflare Workers, D1 (SQLite distribuído), R2 e Durable Objects com TanStack Start e React 19. Permite publicar eventos em minutos, vender ingressos com taxa de 4,9% e repasse direto via split no Mercado Pago, emitir QR Codes nominais antifraude e operar check-in simultâneo na portaria via WebSockets em Durable Objects. Opera com 23 tabelas D1 + 1 DO SQLite, 46 arquivos de rota, 34 suítes Vitest e 13 specs Playwright E2E.",
      role: "Autor & Engenheiro Full-Stack (0→1)",
      operationStatus: "Em produção · Arquitetura v1 entregue e autônoma",
      context: {
        problem:
          "Produtores de eventos pagam taxas abusivas em plataformas tradicionais de ingressos, enfrentam retenção prolongada de repasses e sofrem com fraudes de QR Code ou lentidão na portaria.",
        audience:
          "Produtores de shows, festivais, casas de espetáculo, conferências e eventos locais que precisam de bilheteria própria com repasse rápido e portaria confiável.",
      },
      scope: [
        {
          label: "Persistência",
          value: "23 tabelas D1 + DO SQLite",
          detail: "Drizzle ORM + RealtimeDurableObject",
        },
        {
          label: "Superfície",
          value: "46 rotas · SSR + Edge Cache",
          detail: "Páginas /e/$slug e /o/$slug",
        },
        {
          label: "Pagamentos & Portaria",
          value: "Split MP · Check-in <100ms",
          detail: "QR Code nominal + Stripe SaaS",
        },
        {
          label: "Qualidade",
          value: "34 Vitest + 13 E2E",
          detail: "Dual-runtime SQLite + D1",
        },
      ],
      capabilities: [
        {
          title: "Eventos, Lotes & Vitrine Pública",
          summary: "Publicação rápida com páginas dedicadas por evento e organizador.",
          items: [
            "Páginas públicas otimizadas para SEO e conversão (/e/$slug para eventos e /o/$slug para portfólio do organizador).",
            "Configuração de múltiplos tipos de ingresso, lotes com virada por quantidade ou data, taxas configuráveis e cupons promocionais.",
            "Painel multi-workspace com RBAC para equipe de produção, financeiro e operadores de portaria.",
          ],
        },
        {
          title: "Checkout com Split Mercado Pago & SaaS",
          summary: "Repasse direto para o organizador sem retenções.",
          items: [
            "Integração OAuth com Mercado Pago utilizando split automático na venda: o valor líquido cai direto na conta do produtor e a taxa da plataforma é separada na transação.",
            "Processamento idempotente de webhooks de pagamento e emissão automática de comprovantes e ingressos por e-mail (Resend).",
            "Planos SaaS da plataforma gerenciados via Stripe com controle de limites e recursos por workspace.",
          ],
        },
        {
          title: "QR Code Antifraude & Check-in em Tempo Real",
          summary: "Validação instantânea na portaria sem duplicidade.",
          items: [
            "Geração de ingressos nominais com QR Code único e validação atômica no servidor para impedir reutilização ou prints duplicados.",
            "Sincronização em tempo real do painel de portaria e alertas de vendas via RealtimeDurableObject com WebSockets.",
            "Histórico completo de check-ins, filtros por lote/participante e métricas de comparecimento em tempo real.",
          ],
        },
      ],
      architecture: {
        summary:
          "TanStack Start e React 19 na Cloudflare Edge com D1, R2 e RealtimeDurableObject. O modelo multi-tenant isola eventos, lotes, pedidos e ingressos por workspace, com cache clientside-first no painel administrativo e execução dual-runtime (SQLite local em desenvolvimento/testes e D1/R2/DO em produção).",
        decisions: [
          {
            title: "Check-in atômico e sincronização de portaria via Durable Objects",
            problem:
              "Múltiplos operadores validando ingressos simultaneamente na entrada de um evento não podem validar o mesmo QR Code duas vezes nem depender de polling pesado no banco.",
            discarded:
              "Polling periódico no D1 a cada segundo por todos os dispositivos da portaria.",
            solution:
              "Transição atômica de check-in no D1 combinada com broadcast em tempo real via RealtimeDurableObject para atualizar contadores e status em todos os dispositivos conectados.",
          },
          {
            title: "Split de pagamentos nativo no checkout",
            problem:
              "Receber 100% na conta da plataforma e fazer repasses manuais gera passivo contábil, risco de chargeback centralizado e atraso para o produtor.",
            discarded:
              "Custódia manual de valores com transferência agendada após o evento.",
            solution:
              "Fluxo OAuth do Mercado Pago com application_fee automático por transação, mantendo o repasse líquido direto na conta do organizador.",
          },
        ],
      },
      techGroups: [
        {
          category: "Frontend & UX",
          items: ["TanStack Start, Router, Query & Table", "React 19", "Tailwind CSS v4", "Base UI + shadcn/ui", "react-qr-code & Recharts"],
        },
        {
          category: "Cloudflare Edge & Dados",
          items: ["Cloudflare Workers", "Cloudflare D1 & R2", "Drizzle ORM", "RealtimeDurableObject (WebSocket)", "Edge Cache"],
        },
        {
          category: "Pagamentos, Auth & E-mail",
          items: ["Better Auth", "Mercado Pago Split OAuth", "Stripe Billing", "Resend"],
        },
        {
          category: "Qualidade & Tooling",
          items: ["Vite 8", "Vitest (34 suítes)", "Playwright (13 E2E)", "Zod v4, oxlint & oxfmt"],
        },
      ],
    },
    year: 2026,
    category: "SaaS B2B / Bilheteria & Eventos",
  },
  {
    id: "diorama-gallery",
    type: "desktop",
    title: "Diorama Gallery",
    tagline: "Galeria de fotos e mídia para Windows rápida, offline e privada",
    description:
      "Aplicativo desktop da família Diorama para Windows 10 e 11 focado em visualização rápida e organização local de fotos e mídias — 100% offline, sem contas, sem anúncios e sem coleta de dados, publicado oficialmente na Microsoft Store.",
    longDescription:
      "Diorama Gallery é um aplicativo de galeria de mídia e gerenciamento de imagens para desktop Windows (x64), rápido, offline e focado em privacidade. Parte da família de aplicativos leves Diorama, permite navegar, organizar e gerenciar fotos e arquivos de mídia localmente no computador — sem logins obrigatórios, sem anúncios e sem telemetria — com instalação segura e atualizações automáticas via Microsoft Store.",
    image: "/diorama-gallery-1.webp",
    images: ["/diorama-gallery-1.webp", "/diorama-gallery-2.webp"],
    imageAlts: [
      "Interface principal do Diorama Gallery no Windows exibindo galeria local de fotos e mídias",
      "Visualização detalhada e organização de imagens locais no aplicativo desktop Diorama Gallery",
    ],
    status: "public",
    operatingSystem: "Windows 10, Windows 11",
    technologies: [
      { name: "Windows 10 & 11 (x64)" },
      { name: "Microsoft Store" },
      { name: "Local-First" },
      { name: "Offline-First" },
      { name: "Desktop App" },
    ],
    demoUrl: "https://diorama.rafaelsfcarvalho.com",
    storeUrl: "https://apps.microsoft.com/detail/9NKL4KRHZGR7",
    features: [
      "Visualização rápida e organização local de fotos e arquivos de mídia",
      "100% offline e local-first: sem anúncios, sem contas e sem coleta de dados",
      "Distribuição oficial pela Microsoft Store com instalação segura e atualizações automáticas",
      "Compatível com Windows 10 e Windows 11 (64 bits) e suporte a Português (Brasil) e Inglês",
    ],
    highlights: [
      {
        title: "Desempenho Local",
        description:
          "Navegação fluida e visualização instantânea de fotos e arquivos de mídia diretamente do armazenamento local no Windows.",
        icon: "zap",
      },
      {
        title: "Privacidade por Padrão",
        description:
          "Operação 100% offline sem logins obrigatórios, sem anúncios e sem telemetria — seus arquivos permanecem no seu PC.",
        icon: "database",
      },
      {
        title: "Distribuição Oficial",
        description:
          "Publicado na Microsoft Store (9NKL4KRHZGR7) com instalação verificada e atualizações automáticas pelo Windows.",
        icon: "layers",
      },
      {
        title: "Ecossistema Diorama",
        description:
          "Primeiro aplicativo publicado da família Diorama de utilitários leves e focados para área de trabalho Windows.",
        icon: "layout",
      },
    ],
    results: [
      { label: "Distribuição", value: "Microsoft Store" },
      { label: "Privacidade", value: "100% Offline" },
      { label: "Plataforma", value: "Windows 10/11 x64" },
      { label: "Licença", value: "Gratuito" },
    ],
    targetAudience:
      "Usuários de Windows 10 e 11 que buscam uma galeria local rápida, leve e privada para organizar fotos e mídias sem depender de nuvem ou contas.",
    year: 2026,
    category: "App Desktop / Galeria Local & Privacidade",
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
    imageAlts: [
      "Kataly SaaS admin panel displaying a 6-column order Kanban board, sales metrics, and CRM workflows in React 19",
      "Kataly analytics dashboard showing multi-workspace revenue, order fulfillment status, and Cloudflare Edge automations",
      "Kataly visual storefront builder powered by Puck CMS with modular blocks for multi-tenant e-commerce",
      "Storefront branding, theme, and layout customization screen inside the Kataly SaaS platform",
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
    imageAlts: [
      "Cadenty B2B SaaS workspace interface for agency project management, formal approvals, and client collaboration",
      "Cadenty 6 synchronized project views: List, WIP Kanban, Calendar, DFS cycle-free Gantt, Overview, and Files",
      "Cadenty fixed-rate team pricing page with unlimited free client seats",
    ],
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
  {
    id: "zigno",
    type: "saas",
    title: "Zigno",
    tagline: "Interactive Commercial Proposals, Real-Time Tracking & Electronic Signatures",
    description:
      "Multi-tenant B2B SaaS for creating, sending, and closing commercial proposals with interactive links, reading telemetry, versioned negotiation, native electronic signatures, and sealed PDFs.",
    longDescription:
      "Zigno is a multi-tenant B2B SaaS built on Cloudflare Workers, D1, R2, and Durable Objects for Brazilian agencies, consultancies, and sales teams. It enables authoring rich TipTap proposals with buyer-selectable options and BRL billing cycles, tracking views and time spent on pricing in real time via hibernating WebSockets, handling client change requests with immutable version diffs, and closing deals with native electronic signatures, SHA-256 digests, and server-sealed PDFs.",
    image: "/zigno-home.webp",
    images: ["/zigno-home.webp"],
    imageAlts: [
      "Zigno B2B SaaS interface for interactive commercial proposals, reading telemetry, and native electronic signatures",
    ],
    status: "public",
    technologies: [
      { name: "TanStack Start" },
      { name: "React 19" },
      { name: "Cloudflare Workers & D1" },
      { name: "Durable Objects & R2" },
      { name: "Drizzle ORM" },
      { name: "Better Auth" },
      { name: "TipTap v3 & pdf-lib" },
      { name: "WhatsApp Cloud API" },
      { name: "Stripe Billing" },
    ],
    demoUrl: "https://zigno.rafaelsfcarvalho.com",
    caseStudy: {
      executiveSummary:
        "Zigno is a multi-tenant B2B SaaS for interactive commercial proposals and native electronic signatures, engineered end-to-end on Cloudflare Workers, D1, R2, and Durable Objects with TanStack Start and React 19. Built for agencies, consultancies, and sales teams, it replaces static PDFs with interactive links (/p/$token) featuring reading telemetry, versioned negotiation, custom white-label domains (Cloudflare for SaaS), and legal closing with SHA-256 digests and server-sealed PDFs via pdf-lib. It runs on 27 D1 tables, 49 routes, 68 Vitest test files, and 26 Playwright E2E specs.",
      role: "Author & Full-Stack Engineer (0→1)",
      operationStatus: "In production · v1 architecture delivered and autonomous",
      context: {
        problem:
          "Agencies and consultancies send static PDF proposals with zero visibility into whether a client opened them, how long they spent on pricing, or how to negotiate revisions without losing audit history.",
        audience:
          "Digital agencies, consultancies, studios, freelancers, and SMB sales teams operating in Portuguese (PT-BR) and Brazilian Reais (BRL).",
      },
      scope: [
        {
          label: "Persistence",
          value: "27 D1 tables + 1 DO",
          detail: "3 SQL migrations with Drizzle ORM",
        },
        {
          label: "Surface",
          value: "49 routes · 14 actions",
          detail: "18 Zod schemas and 10 API routes",
        },
        {
          label: "Realtime & PDF",
          value: "DO WebSockets · pdf-lib",
          detail: "16-shard rate limit + SHA-256",
        },
        {
          label: "Quality",
          value: "68 Vitest + 26 E2E",
          detail: "SQL query budgets + axe-core",
        },
      ],
      capabilities: [
        {
          title: "Rich Authoring, Catalog & Interactive Pricing",
          summary: "Fast proposal creation with dynamic variables and buyer-selectable options.",
          items: [
            "TipTap v3 rich-text editor with slash commands, logo/banner cropping, dynamic variable interpolation, and reusable proposal templates.",
            "Reusable service catalog, customer CRM (PF/PJ with CPF/CNPJ), and line items in cents with discounts and one-time, monthly, or yearly billing.",
            "Required, optional, and mutually exclusive choice items recalculated live on the public link before acceptance.",
          ],
        },
        {
          title: "Live Telemetry, Versioning & Amendments",
          summary: "Full visibility into post-send engagement and negotiation.",
          items: [
            "Engagement tracking in proposal_view capturing visit duration and seconds spent on the pricing section.",
            "Client change requests, immutable version snapshots with diffs (proposal_version), and post-acceptance amendments (proposal_amendment).",
            "Real-time presence, query invalidation, and notifications via RealtimeDurableObject using the WebSocket Hibernation API.",
          ],
        },
        {
          title: "Electronic Signatures & Sealed PDFs",
          summary: "Aligned with Brazilian MP 2.200-2/2001, Law 14.063/2020, and LGPD.",
          items: [
            "Canvas-drawn (PNG stored in R2) or typed signature capturing CPF/CNPJ, IP, User-Agent, and UTC timestamp.",
            "Canonical JSON snapshot with Web Crypto SHA-256 digest and immutable proposal locking upon acceptance.",
            "Server-side sealed PDF generation with an embedded audit certificate via pdf-lib.",
          ],
        },
        {
          title: "Multi-Tenancy, Custom Domains & BRL Billing",
          summary: "White-label edge delivery with plan governance.",
          items: [
            "Workspace RBAC (owner, admin, member), Resend email invitations, audit_log trail, and WhatsApp Cloud API alerts.",
            "Custom white-label domains via Cloudflare for SaaS with automatic SSL and strict tenant isolation.",
            "Stripe subscriptions in BRL (Free, Pro R$ 49/mo, Business R$ 119/mo, extra seats, and 7-day Pro reverse trial) with webhook idempotency.",
          ],
        },
      ],
      architecture: {
        summary:
          "TanStack Start with React 19 (React Compiler) and Vite 8 on Cloudflare Workers. Persistence runs in dual mode (D1 + R2 in production; better-sqlite3 in WAL/memory + local storage in dev/tests), with prerendered marketing routes, build-ID edge caching, and hibernating DO WebSockets.",
        decisions: [
          {
            title: "Atomic acceptance locking & cryptographic non-repudiation",
            problem:
              "Concurrent clicks or race conditions on the public proposal link could cause duplicate acceptances or orphaned signature PNGs in R2.",
            discarded:
              "Checking status in a separate SELECT before issuing an unconditional UPDATE.",
            solution:
              "Atomic conditional UPDATE (WHERE id = ? AND status = 'published' RETURNING id) with background cleanup on conflict, paired with canonical SHA-256 snapshots and PBKDF2-SHA256 (100k iterations) + HMAC-signed access cookies.",
          },
          {
            title: "Custom-domain tenant isolation against header spoofing",
            problem:
              "Serving white-label proposals on customer domains requires mapping hostname to tenant without trusting client-supplied headers.",
            discarded:
              "Querying D1 on every public page request or trusting forwarded tenant headers.",
            solution:
              "Two-tier resolution (60s in-memory Map + 5-min caches.default) injecting x-tenant-slug internally, stripping client-supplied x-tenant-slug on the apex domain, and enforcing assertProposalMatchesTenantSlug.",
          },
          {
            title: "Executable SQL query budgets & D1 bind-limit chunking",
            problem:
              "Production D1 fails above 100 bound parameters per query and silent N+1 regressions degrade multi-tenant endpoints.",
            discarded:
              "Running unchunked bulk queries or relying solely on manual code review for N+1 detection.",
            solution:
              "chunkRows/chunkIds(90) helpers, dual-runtime executeBatch(), AsyncLocalStorage request memoization, and backend-perf.test.ts enforcing prepared SQL statement ceilings.",
          },
        ],
      },
      techGroups: [
        {
          category: "Frontend & Editor",
          items: ["TanStack Start, Router, Query & Table", "React 19 (Compiler)", "Tailwind CSS v4", "Base UI + shadcn/ui", "TipTap v3 & Recharts"],
        },
        {
          category: "Cloudflare Edge & Data",
          items: ["Cloudflare Workers", "Cloudflare D1 & R2", "Drizzle ORM", "RealtimeDurableObject", "Cloudflare for SaaS"],
        },
        {
          category: "Auth, Documents & Integrations",
          items: ["Better Auth", "pdf-lib (Sealed PDF)", "Stripe Billing (BRL)", "WhatsApp Cloud API", "Resend & PostHog"],
        },
        {
          category: "Quality & Tooling",
          items: ["Vite 8", "Vitest (68 specs + SQL budgets)", "Playwright (26 E2E + axe-core)", "Zod v4 & oxlint"],
        },
      ],
    },
    year: 2026,
    category: "B2B SaaS / Commercial Proposals & E-Signature",
  },
  {
    id: "vistoriz",
    type: "saas",
    title: "Vistoriz",
    tagline: "Digital Tow-Truck Inspections, GPS Photo Evidence & Roadside PIX Payments",
    description:
      "Multi-tenant SaaS for towing fleets and solo operators with service orders, a 4-step photographic inspection wizard, field signatures, BACEN PIX QR codes, Mercado Pago checkout, and white-label PDF reports.",
    longDescription:
      "Vistoriz is a multi-tenant SaaS built on Cloudflare Workers, D1, R2, and Durable Objects to digitize towing operations and forensic vehicle inspections (targeting LC 213/2025 & SUSEP compliance). It replaces paper carbon-copy forms with sequential service orders (GRU-YYYY-NNNNNN), a 4-step inspection wizard with browser-side EXIF-aware WebP compression, origin/delivery signatures, BACEN-standard PIX QR codes, Mercado Pago checkout, white-label PDF reports, and batch CSV/ZIP exports.",
    image: "/vistoriz-home.webp",
    images: ["/vistoriz-home.webp"],
    imageAlts: [
      "Vistoriz SaaS interface for towing fleets featuring service orders, 4-step photo inspection, and PIX checkout",
    ],
    status: "public",
    technologies: [
      { name: "TanStack Start" },
      { name: "React 19" },
      { name: "Cloudflare Workers & D1" },
      { name: "Durable Objects & R2" },
      { name: "Drizzle ORM" },
      { name: "Better Auth" },
      { name: "jsPDF & PIX BACEN" },
      { name: "Mercado Pago & Stripe" },
      { name: "OpenStreetMap Nominatim" },
    ],
    demoUrl: "https://vistoriz.rafaelsfcarvalho.com",
    caseStudy: {
      executiveSummary:
        "Vistoriz is a multi-tenant operational and forensic vehicle inspection SaaS for towing companies and 24h roadside assistance networks, architected on Cloudflare Workers, D1, R2, and Durable Objects with TanStack Start and React 19. It digitizes the full dispatch-to-delivery lifecycle—from dispatch queue and dynamic tariffs to a 4-step inspection wizard with GPS-stamped photos, client/recipient signatures, roadside BACEN PIX QR codes, white-label PDF reports, and revocable public share links (/tow/$token). Runs on 23 D1 tables + 1 DO SQLite table, 52 routes, 72 Vitest files, and 28 Playwright E2E specs.",
      role: "Author & Full-Stack Engineer (0→1)",
      operationStatus: "In production · v1 architecture delivered and autonomous",
      context: {
        problem:
          "Towing companies and independent operators still rely on carbon-copy paper forms and loose WhatsApp photos, leading to pre-existing damage disputes, weak legal evidence, and delayed roadside payments.",
        audience:
          "Independent/MEI tow operators (Operador Solo, 1 truck), local towing fleets (3–10 trucks), 24h assistance networks, insurers, and vehicle protection associations.",
      },
      scope: [
        {
          label: "Persistence",
          value: "23 D1 tables + 1 DO SQLite",
          detail: "Drizzle ORM + RealtimeDurableObject",
        },
        {
          label: "Surface",
          value: "52 routes · 16 actions",
          detail: "10 API routes + /tow/$token share link",
        },
        {
          label: "Field & Payments",
          value: "4-step wizard · PIX/MP",
          detail: "White-label PDF + CRC-32 ZIP",
        },
        {
          label: "Quality",
          value: "72 Vitest + 28 E2E",
          detail: "Prepared SQL ceilings on hot paths",
        },
      ],
      capabilities: [
        {
          title: "Service Orders, Dispatch & Tariffs",
          summary: "Operational control with immutable legal snapshots.",
          items: [
            "Per-workspace sequential protocols (GRU-YYYY-NNNNNN) with a guarded state machine (draft → assigned → in_progress → completed | cancelled).",
            "Frozen legal snapshots on each order (plate, model, color, customer/CPF-CNPJ, tariff) and Haversine distance calculation with 30-day D1-cached Nominatim geocoding.",
            "Unassigned dispatch queue, operator profiles, customer/vehicle catalogs, 10 seeded service types, and 4-role RBAC (owner, admin, member, operator).",
          ],
        },
        {
          title: "4-Step Field Inspection Wizard",
          summary: "Fast forensic evidence capture even on unstable 4G.",
          items: [
            "Steps 1–4: versioned damage checklist + client canvas signature, 4–10 pickup photos, 4–10 delivery photos, and recipient verification.",
            "Sparse autosave during field entry and batched XHR uploads with browser-side WebP compression.",
            "Live presence and real-time notifications via RealtimeDurableObject with WebSocket Hibernation.",
          ],
        },
        {
          title: "White-Label PDF Reports, ZIP & Share Links",
          summary: "Secure sharing and full evidence portability.",
          items: [
            "White-label PDF report generation via jsPDF with workspace logo, photos, GPS/time stamps, and opaque signatures.",
            "Public /tow/$token share pages backed by 256-bit opaque tokens (SHA-256 tokenHash), configurable expiry, and instant revocation.",
            "Client-side ZIP export (custom store-only builder with CRC-32) and server-side CSV export capped at 5,000 rows.",
          ],
        },
        {
          title: "Roadside Billing (PIX & Mercado Pago) + SaaS",
          summary: "Instant field collection and BRL SaaS subscriptions.",
          items: [
            "BACEN-standard PIX BR Code generator (EMV QRCPS-MPM + CRC16-CCITT) on the roadside with zero external gateway dependency.",
            "Mercado Pago OAuth integration for online checkout per service order with confirmation webhooks.",
            "SaaS subscriptions via Stripe (Operador Solo R$ 59/mo and Frotas & Empresas R$ 169/mo).",
          ],
        },
      ],
      architecture: {
        summary:
          "TanStack Start and React 19 on Cloudflare Workers with Smart Placement. Workspace context, RBAC role, and billing state are resolved in a single 4-table JOIN with fail-closed per-request memoization, while image compression and PDF/ZIP generation run client-side to spare Edge CPU.",
        decisions: [
          {
            title: "EXIF-aware WebP pipeline & non-tainted PDF rendering",
            problem:
              "Mobile field photos arrive oversized and rotated by EXIF tags, while transparent PNG signatures rendered with black backgrounds or triggered cross-origin canvas errors in jsPDF.",
            discarded:
              "Running heavy image resizing and PDF rendering inside CPU-constrained Cloudflare Workers.",
            solution:
              "Direct DataView byte parsing of EXIF orientation (0x0112), Canvas WebP compression (max 1920px) pre-upload, and imageUrlToOpaquePngDataUrl filling #ffffff before jsPDF embedding.",
          },
          {
            title: "Executable SQL budgets & fail-closed request caching",
            problem:
              "Access revocations must take effect immediately without sacrificing list/detail latency to N+1 queries.",
            discarded:
              "Caching session, RBAC roles, or subscription status across requests in isolate memory.",
            solution:
              "Single 4-table JOIN per request via AsyncLocalStorage and backend-perf.test.ts enforcing strict prepared-statement caps (<= 4 statements to list or fetch order details, 1 batched seed INSERT).",
          },
          {
            title: "Browser-only dependency isolation in SSR bundles",
            problem:
              "Libraries like jsPDF and jspdf-autotable bloat or break the Cloudflare Worker bundle during SSR builds.",
            discarded:
              "Operating a separate Node microservice solely to render PDF reports.",
            solution:
              "Vite browserOnlyStubsPlugin stubs those dependencies during SSR, keeping the Worker bundle lean while running PDF and ZIP generation 100% client-side.",
          },
        ],
      },
      techGroups: [
        {
          category: "Frontend & Field",
          items: ["TanStack Start, Router, Query & Table", "React 19", "Tailwind CSS v4", "Base UI + shadcn/ui", "Canvas EXIF/WebP & Recharts"],
        },
        {
          category: "Cloudflare Edge & Data",
          items: ["Cloudflare Workers", "Cloudflare D1 & R2", "Drizzle ORM", "RealtimeDurableObject (DO SQLite)", "Edge Cache"],
        },
        {
          category: "Payments, Documents & Geo",
          items: ["Better Auth", "jsPDF + CRC-32 ZIP", "PIX BACEN EMV", "Mercado Pago OAuth & Stripe", "OSM Nominatim + Resend"],
        },
        {
          category: "Quality & Tooling",
          items: ["Vite 8", "Vitest (72 specs + SQL budgets)", "Playwright (28 E2E)", "Zod v4 & oxlint"],
        },
      ],
    },
    year: 2026,
    category: "B2B SaaS / Towing Operations & Inspection",
  },
  {
    id: "pedizz",
    type: "saas",
    title: "Pedizz",
    tagline: "Multi-Tenant Digital Menu, Commission-Free Delivery & WhatsApp Orders at the Edge",
    description:
      "Multi-tenant SaaS for restaurants and direct delivery with zero order commissions, customizable digital menu, neighborhood/radius delivery fee engine, automatic PIX (Mercado Pago), real-time KDS (Durable Objects), and WhatsApp notifications.",
    longDescription:
      "Pedizz is a multi-tenant SaaS built on Cloudflare Workers, D1, R2, and Durable Objects enabling restaurants and delivery operations to sell directly without paying marketplace commissions. It combines a mobile-first digital menu with add-ons, promotions, and coupons, automatic PIX checkout via Mercado Pago, neighborhood or radius/km delivery fee calculation, a real-time kitchen display (RealtimeDurableObject WebSockets), thermal receipt printing, custom domains (Cloudflare for SaaS), and structured WhatsApp order updates.",
    image: "/pedizz-app.webp",
    images: [
      "/pedizz-app.webp",
      "/pedizz-dashboard.webp",
      "/pedizz-frete.webp",
      "/pedizz-pagamentos.webp",
    ],
    imageAlts: [
      "Pedizz SaaS responsive digital menu for restaurants selling direct delivery with zero marketplace commissions",
      "Pedizz real-time kitchen display system (KDS) and operations dashboard powered by Cloudflare Durable Objects",
      "Neighborhood and kilometer-radius delivery fee configuration engine inside Pedizz",
      "Automatic Mercado Pago PIX checkout setup screen for restaurant tenants in Pedizz",
    ],
    status: "public",
    technologies: [
      { name: "TanStack Start" },
      { name: "React 19" },
      { name: "Cloudflare Workers & D1" },
      { name: "Durable Objects & R2" },
      { name: "Drizzle ORM" },
      { name: "Better Auth" },
      { name: "Mercado Pago & Stripe" },
      { name: "WhatsApp Cloud API" },
      { name: "Cloudflare for SaaS" },
    ],
    demoUrl: "https://pedizz.rafaelsfcarvalho.com",
    caseStudy: {
      executiveSummary:
        "Pedizz is a commission-free, multi-tenant digital menu and direct delivery SaaS architected on Cloudflare Workers, D1 (distributed SQLite), R2, and Durable Objects with TanStack Start and React 19. Restaurants can publish their storefront in minutes, accept instant PIX (Mercado Pago) or pay-on-delivery orders, calculate delivery fees by neighborhood or distance radius, track kitchen queues in real time with audio alerts and thermal printing, and automate customer updates via WhatsApp Cloud API. Backed by 30 D1 tables, 60 route files, 43 Vitest suites, and 14 Playwright E2E specs.",
      role: "Author & Full-Stack Engineer (0→1)",
      operationStatus: "In production · v1 architecture delivered and autonomous",
      context: {
        problem:
          "Restaurants lose significant margin to delivery marketplace commissions and struggle with unstructured WhatsApp orders lacking automated delivery-fee calculation and instant PIX confirmation.",
        audience:
          "Burger joints, pizzerias, restaurants, and local delivery operations seeking a branded, commission-free direct ordering channel.",
      },
      scope: [
        {
          label: "Persistence",
          value: "30 D1 tables + DO SQLite",
          detail: "Drizzle ORM + RealtimeDurableObject",
        },
        {
          label: "Surface",
          value: "60 routes · SSR + Edge Cache",
          detail: "Public storefront + KDS dashboard",
        },
        {
          label: "Payments & Delivery",
          value: "Mercado Pago PIX · km Fee",
          detail: "Neighborhood/radius zones + Stripe SaaS",
        },
        {
          label: "Quality",
          value: "43 Vitest + 14 E2E",
          detail: "SQL budgets & dual-runtime parity",
        },
      ],
      capabilities: [
        {
          title: "Digital Menu, Add-ons & Promotions",
          summary: "Mobile-first ordering with zero app download required.",
          items: [
            "Categories, items with option/add-on groups (including per-option stock control), order notes, discount coupons, and opening hours.",
            "Customizable brand identity (logo, cover, accent color) with custom domain support via Cloudflare for SaaS or dedicated storefront routes.",
            "Edge-cached public storefront pages with targeted cache invalidation whenever products or store settings change.",
          ],
        },
        {
          title: "Checkout, Instant PIX & Delivery Fee Engine",
          summary: "Direct conversion with automated payment confirmation.",
          items: [
            "Mercado Pago OAuth integration for automatic PIX generation and webhook confirmation, alongside cash/card-on-delivery options.",
            "Configurable delivery fee engine supporting neighborhood lists or distance-radius tiers (km) with per-zone minimum order rules.",
            "SaaS billing managed via Stripe with workspace-scoped plans, quotas, and feature entitlements.",
          ],
        },
        {
          title: "Real-Time Kitchen (KDS) & WhatsApp",
          summary: "Synchronized operations from order placement to delivery.",
          items: [
            "Live order stream and status transitions powered by RealtimeDurableObject WebSockets, sound alerts, and thermal printing.",
            "Structured WhatsApp order summaries and automated status notifications via WhatsApp Cloud API.",
            "Multi-workspace management with member RBAC, customer directory, order history, and operational analytics.",
          ],
        },
      ],
      architecture: {
        summary:
          "TanStack Start and React 19 running at the edge on Cloudflare Workers, D1, R2, and RealtimeDurableObject. The admin dashboard follows a clientside-first pattern with in-memory cache (0ms tab transitions), while public storefronts pair SSR with selective Edge Cache and multi-tenant host/slug resolution.",
        decisions: [
          {
            title: "Multi-tenant isolation & hybrid routing (subdomain, custom domain, and path)",
            problem:
              "Restaurants need clean storefront URLs, but hosting the platform itself on a subdomain hits Cloudflare Universal SSL's single-level wildcard limit for 4th-level tenant subdomains.",
            discarded:
              "Hardcoding subdomain-only links or duplicating route trees for path-based storefronts.",
            solution:
              "Unified tenant resolution in domain.ts and server.ts supporting custom domains (Cloudflare for SaaS), subdomains, and an environment-flagged path fallback (/restaurantes/$slug).",
          },
          {
            title: "Dual-runtime local SQLite vs. Cloudflare D1/R2/DO",
            problem:
              "Slow remote emulators slow down iteration and make deterministic automated testing brittle.",
            discarded:
              "Requiring remote wrangler bindings for unit and E2E test execution.",
            solution:
              "Runtime abstraction in src/server/env.ts running 100% locally on better-sqlite3 (WAL) and local filesystem while sharing the exact Drizzle schema with production D1, R2, and Durable Objects.",
          },
        ],
      },
      techGroups: [
        {
          category: "Frontend & UX",
          items: ["TanStack Start, Router, Query & Form", "React 19", "Tailwind CSS v4", "Base UI + shadcn/ui", "Recharts & Tiptap"],
        },
        {
          category: "Cloudflare Edge & Data",
          items: ["Cloudflare Workers", "Cloudflare D1 & R2", "Drizzle ORM", "RealtimeDurableObject (WebSocket)", "Edge Cache"],
        },
        {
          category: "Payments, Auth & Messaging",
          items: ["Better Auth", "Mercado Pago OAuth & PIX", "Stripe Billing", "WhatsApp Cloud API", "Resend"],
        },
        {
          category: "Quality & Tooling",
          items: ["Vite 8", "Vitest (43 suites)", "Playwright (14 E2E)", "Zod v4, oxlint & oxfmt"],
        },
      ],
    },
    year: 2026,
    category: "B2B SaaS / Digital Menu & Delivery",
  },
  {
    id: "tiqx",
    type: "saas",
    title: "Tiqx",
    tagline: "Multi-Tenant Event Ticketing, Mercado Pago Split & Anti-Fraud Check-in at the Edge",
    description:
      "Multi-tenant event ticketing SaaS with a 4.9% fee, automatic Mercado Pago split payouts, nominal anti-fraud QR Code tickets, real-time gate check-in (Durable Objects), and dedicated event/organizer pages.",
    longDescription:
      "Tiqx is a multi-tenant SaaS built on Cloudflare Workers, D1, R2, and Durable Objects enabling event producers to sell tickets with a 4.9% fee and direct payouts via Mercado Pago split. It includes batch/tier management, nominal anti-fraud QR Code tickets, real-time gate check-in (<100ms), public event (/e/$slug) and organizer (/o/$slug) pages, RBAC team management, and transactional emails.",
    image: "/tiqx-app.webp",
    images: [
      "/tiqx-app.webp",
      "/tiqx-dashboard.webp",
      "/tiqx-pagamentos.webp",
      "/tiqx-venda.webp",
    ],
    imageAlts: [
      "Tiqx event ticketing platform showing public event storefront and nominal anti-fraud QR Code ticket issuance",
      "Tiqx organizer dashboard tracking ticket batches, sectors, and real-time gate check-in telemetry",
      "Mercado Pago split payout configuration for event organizers with a 4.9% fee in Tiqx",
      "Event ticket checkout and batch selection flow on the Tiqx SaaS platform",
    ],
    status: "public",
    technologies: [
      { name: "TanStack Start" },
      { name: "React 19" },
      { name: "Cloudflare Workers & D1" },
      { name: "Durable Objects & R2" },
      { name: "Drizzle ORM" },
      { name: "Better Auth" },
      { name: "Mercado Pago Split" },
      { name: "Stripe Billing" },
      { name: "Anti-Fraud QR Code" },
    ],
    demoUrl: "https://tiqx.rafaelsfcarvalho.com",
    caseStudy: {
      executiveSummary:
        "Tiqx is a multi-tenant event ticketing and gate-control SaaS for event producers, architected on Cloudflare Workers, D1 (distributed SQLite), R2, and Durable Objects with TanStack Start and React 19. Organizers can launch events in minutes, sell tickets at a 4.9% fee with direct Mercado Pago split payouts, issue nominal anti-fraud QR codes, and run concurrent real-time gate check-ins over Durable Object WebSockets. Runs on 23 D1 tables + 1 DO SQLite table, 46 route files, 34 Vitest suites, and 13 Playwright E2E specs.",
      role: "Author & Full-Stack Engineer (0→1)",
      operationStatus: "In production · v1 architecture delivered and autonomous",
      context: {
        problem:
          "Event producers face steep ticketing fees on legacy platforms, delayed payout holds, QR code screenshot fraud, and slow check-in bottlenecks at the gate.",
        audience:
          "Concert promoters, festival organizers, venues, conferences, and local event producers needing direct payouts and fast gate validation.",
      },
      scope: [
        {
          label: "Persistence",
          value: "23 D1 tables + DO SQLite",
          detail: "Drizzle ORM + RealtimeDurableObject",
        },
        {
          label: "Surface",
          value: "46 routes · SSR + Edge Cache",
          detail: "Public /e/$slug & /o/$slug pages",
        },
        {
          label: "Payments & Gate",
          value: "MP Split · <100ms Check-in",
          detail: "Nominal QR Code + Stripe SaaS",
        },
        {
          label: "Quality",
          value: "34 Vitest + 13 E2E",
          detail: "Dual-runtime SQLite + D1",
        },
      ],
      capabilities: [
        {
          title: "Events, Ticket Batches & Public Storefronts",
          summary: "Fast event publishing with dedicated event and organizer pages.",
          items: [
            "SEO-ready public storefronts (/e/$slug for events and /o/$slug for organizer portfolios).",
            "Multi-tier ticket types, quantity/date-driven batch transitions, configurable fees, and promo codes.",
            "Multi-workspace dashboard with RBAC for production teams, finance, and gate staff.",
          ],
        },
        {
          title: "Mercado Pago Split Checkout & SaaS Billing",
          summary: "Direct organizer payouts without manual settlement.",
          items: [
            "Mercado Pago OAuth integration with automatic transaction splits: net proceeds land directly in the producer's account while platform fees are settled automatically.",
            "Idempotent payment webhook handling and automated ticket delivery via Resend.",
            "Platform SaaS subscriptions managed through Stripe with per-workspace plan quotas and entitlements.",
          ],
        },
        {
          title: "Anti-Fraud QR Codes & Real-Time Gate Check-in",
          summary: "Instant gate validation preventing duplicate scans.",
          items: [
            "Nominal tickets with unique QR codes and atomic server-side validation to block duplicate screenshots or replay attempts.",
            "Live gate check-in sync and sales alerts powered by RealtimeDurableObject WebSockets.",
            "Full check-in audit log, attendee/batch filtering, and live attendance metrics.",
          ],
        },
      ],
      architecture: {
        summary:
          "TanStack Start and React 19 on Cloudflare Edge with D1, R2, and RealtimeDurableObject. Multi-tenant isolation scopes events, batches, orders, and tickets per workspace, pairing clientside-first dashboard caching with dual-runtime execution (local SQLite in dev/tests and D1/R2/DO in production).",
        decisions: [
          {
            title: "Atomic check-in & live gate sync via Durable Objects",
            problem:
              "Multiple gate staff scanning tickets simultaneously must never admit the same QR code twice or hammer D1 with polling queries.",
            discarded:
              "Polling D1 every second from every gate scanner device.",
            solution:
              "Atomic check-in state transition in D1 paired with real-time WebSocket broadcasts from RealtimeDurableObject to keep all connected gate devices in sync.",
          },
          {
            title: "Native payment split at checkout",
            problem:
              "Collecting 100% of ticket revenue into a central account creates accounting overhead, centralized chargeback exposure, and payout delays.",
            discarded:
              "Manual custodial holds with post-event bank transfers.",
            solution:
              "Mercado Pago OAuth flow with automated application_fee splits per order, routing net funds straight to the organizer.",
          },
        ],
      },
      techGroups: [
        {
          category: "Frontend & UX",
          items: ["TanStack Start, Router, Query & Table", "React 19", "Tailwind CSS v4", "Base UI + shadcn/ui", "react-qr-code & Recharts"],
        },
        {
          category: "Cloudflare Edge & Data",
          items: ["Cloudflare Workers", "Cloudflare D1 & R2", "Drizzle ORM", "RealtimeDurableObject (WebSocket)", "Edge Cache"],
        },
        {
          category: "Payments, Auth & Email",
          items: ["Better Auth", "Mercado Pago Split OAuth", "Stripe Billing", "Resend"],
        },
        {
          category: "Quality & Tooling",
          items: ["Vite 8", "Vitest (34 suites)", "Playwright (13 E2E)", "Zod v4, oxlint & oxfmt"],
        },
      ],
    },
    year: 2026,
    category: "B2B SaaS / Ticketing & Events",
  },
  {
    id: "diorama-gallery",
    type: "desktop",
    title: "Diorama Gallery",
    tagline: "Fast, offline, privacy-first photo and media gallery for Windows",
    description:
      "Desktop app from the Diorama family for Windows 10 and 11 built for fast local photo and media browsing — 100% offline, with no accounts, no ads, and no telemetry, officially published on the Microsoft Store.",
    longDescription:
      "Diorama Gallery is a fast, offline, privacy-first desktop media gallery and image utility app for Windows (x64). Part of the lightweight Diorama desktop app family, it lets users browse, organize, and manage photos and media files locally on their PC—with no accounts, no ads, and no data collection—distributed officially through the Microsoft Store with automatic Windows updates.",
    image: "/diorama-gallery-1.webp",
    images: ["/diorama-gallery-1.webp", "/diorama-gallery-2.webp"],
    imageAlts: [
      "Diorama Gallery main desktop interface on Windows displaying local photos and media",
      "Detailed local media browsing and organization view in the Diorama Gallery desktop app",
    ],
    status: "public",
    operatingSystem: "Windows 10, Windows 11",
    technologies: [
      { name: "Windows 10 & 11 (x64)" },
      { name: "Microsoft Store" },
      { name: "Local-First" },
      { name: "Offline-First" },
      { name: "Desktop App" },
    ],
    demoUrl: "https://diorama.rafaelsfcarvalho.com",
    storeUrl: "https://apps.microsoft.com/detail/9NKL4KRHZGR7",
    features: [
      "Fast local browsing and organization for photos and media files",
      "100% offline and local-first: no ads, no accounts, and no telemetry",
      "Official Microsoft Store distribution with verified installation and automatic Windows updates",
      "Compatible with Windows 10 & Windows 11 (64-bit) with English (US) and Portuguese (Brazil) support",
    ],
    highlights: [
      {
        title: "Local Performance",
        description:
          "Smooth browsing and instant viewing of photos and media files directly from local Windows storage.",
        icon: "zap",
      },
      {
        title: "Privacy by Default",
        description:
          "100% offline operation with no mandatory logins, no ads, and no telemetry — your files stay on your PC.",
        icon: "database",
      },
      {
        title: "Official Distribution",
        description:
          "Published on the Microsoft Store (9NKL4KRHZGR7) with verified installation and automatic Windows updates.",
        icon: "layers",
      },
      {
        title: "Diorama Ecosystem",
        description:
          "First published app in the Diorama family of lightweight, focused Windows desktop utilities.",
        icon: "layout",
      },
    ],
    results: [
      { label: "Distribution", value: "Microsoft Store" },
      { label: "Privacy", value: "100% Offline" },
      { label: "Platform", value: "Windows 10/11 x64" },
      { label: "Pricing", value: "Free" },
    ],
    targetAudience:
      "Windows 10 and 11 users looking for a fast, lightweight, privacy-first local gallery to organize photos and media without cloud lock-in or accounts.",
    year: 2026,
    category: "Desktop App / Local Media Gallery",
  },
];

export function getProjects(lang: Locale = "pt"): ProjectDetails[] {
  return lang === "en" ? projectsEn : projectsPt;
}

export const projects: ProjectDetails[] = projectsPt;
