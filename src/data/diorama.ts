import type { Locale } from "@/i18n/translations";
import type { DioramaAppId } from "@/components/ui/diorama-logo";

export const DIORAMA_HUB_URL_PT = "https://diorama.rafaelsfcarvalho.com/";
export const DIORAMA_HUB_URL_EN = "https://diorama.rafaelsfcarvalho.com/en";

export interface DioramaApp {
  id: DioramaAppId;
  name: string;
  shortName: string;
  badge: string;
  tagline: string;
  description: string;
  highlights: string[];
  technologies: string[];
  productPageUrl: string;
  subdomainUrl: string;
  storeUrl?: string;
}

const dioramaAppsPt: DioramaApp[] = [
  {
    id: "gallery",
    name: "Diorama Gallery",
    shortName: "Gallery",
    badge: "Galeria & Rust",
    tagline: "Galeria de mídia ultrarrápida com processamento paralelo em Rust nativo",
    description:
      "Galeria desktop de alto desempenho para Windows 10 e 11 construída sobre Tauri 2 e Rust nativo (Rayon + image-rs + oxipng). Além de visualizador ágil com linha do tempo cronológica, favoritos e editor integrado, oferece ferramentas profissionais de lote: renomeação com regex, compressão lossless, empacotamento MaxRects de atlas e pipelines automatizados — 100% offline e sem telemetria.",
    highlights: [
      "Galeria cronológica ágil com visualizador em alta fidelidade e editor de imagem integrado",
      "Conversão e otimização em lote para PNG (oxipng), WebP lossless e SVG minificado",
      "Renomeação em lote com regex, preview instantâneo e desfazer na sessão",
      "Gerador de spritesheets, packing de atlas MaxRects (Godot/Unity/Phaser) e pipelines",
      "Publicado oficialmente na Microsoft Store com privacidade 100% local e offline",
    ],
    technologies: ["Tauri 2", "Rust", "React 19", "Rayon & oxipng", "SQLite"],
    productPageUrl: "https://diorama.rafaelsfcarvalho.com/apps/library",
    subdomainUrl: DIORAMA_HUB_URL_PT,
    storeUrl: "https://apps.microsoft.com/detail/9NKL4KRHZGR7",
  },
  {
    id: "updater",
    name: "Diorama Updater",
    shortName: "Updater",
    badge: "winget & SHA-256",
    tagline: "Atualizador e gerenciador de programas para Windows baseado em winget",
    description:
      "Substitui atualizadores invasivos por uma interface limpa e local-first apoiada exclusivamente no Windows Package Manager (winget). Identifica variantes x64/x86/arm64 e fontes Win32 vs. Store com precisão, exibe bloqueios de compatibilidade de forma transparente e só executa atualizações ou desinstalações com o seu consentimento.",
    highlights: [
      "Atualizações verificadas via catálogo oficial winget com integridade SHA-256",
      "Desambiguação precisa de arquitetura (x64/x86/arm64) e origem (Win32 vs. Store)",
      "Sem upsells, sem anúncios e sem atualizações silenciosas sem aprovação",
      "Desinstalação segura em lote com heurísticas silenciosas e ponto de restauração prévio",
      "Publicado na Microsoft Store com interface nativa leve em Tauri 2 e Rust",
    ],
    technologies: ["Tauri 2", "Rust", "React 19", "winget", "SQLite"],
    productPageUrl: "https://diorama.rafaelsfcarvalho.com/apps/update",
    subdomainUrl: DIORAMA_HUB_URL_PT,
    storeUrl: "https://apps.microsoft.com/detail/9PCMJKVTLPVC",
  },
  {
    id: "rig",
    name: "Diorama Rig",
    shortName: "Rig",
    badge: "Drivers & DLLs",
    tagline: "Drivers de hardware, runtimes de jogos e diagnóstico PE/DLL sem ruído",
    description:
      "Combina inspeção de hardware via SetupAPI, correspondência exata de drivers no catálogo oficial do Windows Update com proteção anti-downgrade, gerenciador de runtimes essenciais para jogos (DirectX, Visual C++, OpenAL e XNA) e parser de cabeçalho PE para diagnosticar conflitos de DLLs x86/x64 — tudo com backups do DriverStore e pontos de restauração VSS.",
    highlights: [
      "Scanner SetupAPI com match matricial no Windows Update Catalog e proteção anti-downgrade",
      "Instalação silenciosa de runtimes oficiais: DirectX, Visual C++ (2005–2022), OpenAL e XNA",
      "Diagnóstico PE de DLLs (System32/SysWOW64) para resolver erros 0xc000007b",
      "Backups do DriverStore, pontos de restauração VSS e rollback em 1 clique",
    ],
    technologies: ["Tauri 2", "Rust", "React 19", "Win32 / SetupAPI", "SQLite"],
    productPageUrl: "https://diorama.rafaelsfcarvalho.com/apps/drive",
    subdomainUrl: DIORAMA_HUB_URL_PT,
  },
  {
    id: "care",
    name: "Diorama Care",
    shortName: "Care",
    badge: "Diagnóstico & Reparo",
    tagline: "Diagnóstico honesto, limpeza segura e reparo verificado para Windows",
    description:
      "Utilitário técnico sem scores artificiais ou alarmismo. Consulta diretamente as APIs nativas do Windows para verificar armazenamento, saúde SMART, serviços e eventos, executa limpeza segura de temporários e resíduos com bloqueio de pastas críticas, audita rastros locais e confirma cada reparo (SFC, DISM e CHKDSK) após a execução.",
    highlights: [
      "Painel de integridade com 9 verificações nativas e estados técnicos transparentes",
      "Limpeza segura de caches, temporários, lixeira e resíduos com proteção de caminhos críticos",
      "Gestão de programas na inicialização e limpeza de rastros locais do shell",
      "Reparo via SFC, DISM e CHKDSK com verificação confirmatória e inventário de hardware",
    ],
    technologies: ["Tauri 2", "Rust", "React 19", "Win32 APIs", "SQLite"],
    productPageUrl: "https://diorama.rafaelsfcarvalho.com/apps/care",
    subdomainUrl: DIORAMA_HUB_URL_PT,
  },
  {
    id: "desktop",
    name: "Diorama Desktop",
    shortName: "Desktop",
    badge: "Personalização 4K",
    tagline: "Personalização completa e produtividade nativa para a área de trabalho",
    description:
      "Transforma o Windows em um ambiente organizado e vivo sem pesar no sistema. Organize ícones em caixas translúcidas, reproduza papéis de parede animados em 4K/60fps com pausa automática em jogos, escreva notas locais em Markdown/TipTap, acompanhe seu calendário e posicione widgets flutuantes com privacidade 100% local.",
    highlights: [
      "Papéis de parede animados em 4K/60fps com biblioteca local, playlists e pausa inteligente",
      "Caixas organizadoras de ícones no desktop com atalhos e estilos personalizáveis",
      "Notas locais com editor TipTap, calendário integrado e importação .ics",
      "Widgets flutuantes (relógio, clima, pomodoro e monitores) + pacotes de cursores",
    ],
    technologies: ["Tauri 2", "Rust", "React 19", "TipTap", "SQLite"],
    productPageUrl: "https://diorama.rafaelsfcarvalho.com/apps/desktop",
    subdomainUrl: DIORAMA_HUB_URL_PT,
  },
];

const dioramaAppsEn: DioramaApp[] = [
  {
    id: "gallery",
    name: "Diorama Gallery",
    shortName: "Gallery",
    badge: "Media & Rust",
    tagline: "Ultra-fast local media gallery powered by parallel native Rust",
    description:
      "High-performance desktop media gallery for Windows 10 and 11 built on Tauri 2 and native Rust (Rayon + image-rs + oxipng). Alongside a snappy chronological viewer, favorites, and built-in image editor, it ships batch regex renaming, lossless compression, MaxRects atlas packing, and automated asset pipelines — 100% offline with zero telemetry.",
    highlights: [
      "Fast chronological gallery with full-fidelity viewer and built-in image editor",
      "Batch conversion and optimization for PNG (oxipng), lossless WebP, and minified SVG",
      "Batch regex renaming with live dry-run preview and session undo",
      "Spritesheet builder, MaxRects atlas packing (Godot/Unity/Phaser), and pipelines",
      "Officially published on the Microsoft Store with 100% local, offline privacy",
    ],
    technologies: ["Tauri 2", "Rust", "React 19", "Rayon & oxipng", "SQLite"],
    productPageUrl: "https://diorama.rafaelsfcarvalho.com/en/apps/library",
    subdomainUrl: DIORAMA_HUB_URL_EN,
    storeUrl: "https://apps.microsoft.com/detail/9NKL4KRHZGR7",
  },
  {
    id: "updater",
    name: "Diorama Updater",
    shortName: "Updater",
    badge: "winget & SHA-256",
    tagline: "Local-first Windows software updater and uninstaller powered by winget",
    description:
      "Replaces intrusive third-party updaters with a clean, local-first interface powered exclusively by the Windows Package Manager (winget). Accurately distinguishes x64/x86/arm64 variants and Win32 vs. Store sources, surfaces compatibility blockers transparently, and never updates or uninstalls without your consent.",
    highlights: [
      "Verified updates from the official winget catalog with SHA-256 integrity checks",
      "Accurate matching across architectures (x64/x86/arm64) and Win32 vs. Store sources",
      "Zero upsells, zero ads, and no silent background updates without consent",
      "Safe sequential batch uninstaller with silent heuristics and restore-point protection",
      "Published on the Microsoft Store with a lightweight Tauri 2 and Rust native UI",
    ],
    technologies: ["Tauri 2", "Rust", "React 19", "winget", "SQLite"],
    productPageUrl: "https://diorama.rafaelsfcarvalho.com/en/apps/update",
    subdomainUrl: DIORAMA_HUB_URL_EN,
    storeUrl: "https://apps.microsoft.com/detail/9PCMJKVTLPVC",
  },
  {
    id: "rig",
    name: "Diorama Rig",
    shortName: "Rig",
    badge: "Drivers & DLLs",
    tagline: "Hardware drivers, gaming runtimes, and PE/DLL diagnostics built natively",
    description:
      "Pairs SetupAPI hardware scanning and official Windows Update Catalog driver matching with anti-downgrade safeguards, silent installation of essential gaming runtimes (DirectX, Visual C++, OpenAL, XNA), and PE header parsing to resolve x86/x64 DLL mismatches — backed by DriverStore backups and VSS restore points.",
    highlights: [
      "SetupAPI hardware scanner with Windows Update Catalog matching and anti-downgrade guard",
      "Silent installation of official DirectX, Visual C++ (2005–2022), OpenAL, and XNA runtimes",
      "PE header inspection across System32 and SysWOW64 to diagnose 0xc000007b errors",
      "DriverStore backups, VSS restore points, and 1-click rollback history",
    ],
    technologies: ["Tauri 2", "Rust", "React 19", "Win32 / SetupAPI", "SQLite"],
    productPageUrl: "https://diorama.rafaelsfcarvalho.com/en/apps/drive",
    subdomainUrl: DIORAMA_HUB_URL_EN,
  },
  {
    id: "care",
    name: "Diorama Care",
    shortName: "Care",
    badge: "Diagnostics & Repair",
    tagline: "Honest Windows diagnostics, safe cleanup, and verified system repair",
    description:
      "An honest technical utility with no fake health scores or scareware. Queries native Windows APIs for storage, SMART status, services, and event logs, safely clears temporary files and leftovers with critical-path protection, audits local privacy traces, and runs verified SFC, DISM, and CHKDSK repairs.",
    highlights: [
      "Health dashboard with 9 native checks and explicit technical states",
      "Safe cleanup of caches, temp files, Recycle Bin, and leftovers with critical-path protection",
      "Startup program manager and local shell privacy trace cleanup",
      "SFC, DISM, and CHKDSK repair with post-operation verification and hardware inventory",
    ],
    technologies: ["Tauri 2", "Rust", "React 19", "Win32 APIs", "SQLite"],
    productPageUrl: "https://diorama.rafaelsfcarvalho.com/en/apps/care",
    subdomainUrl: DIORAMA_HUB_URL_EN,
  },
  {
    id: "desktop",
    name: "Diorama Desktop",
    shortName: "Desktop",
    badge: "4K Personalization",
    tagline: "Complete desktop personalization and native productivity for Windows",
    description:
      "Turns Windows into a clean, responsive workspace without slowing down your PC. Group desktop icons into translucent boxes, run 4K/60fps live wallpapers with automatic game pause, write local TipTap/Markdown notes, manage your calendar, and place floating widgets with 100% local privacy.",
    highlights: [
      "4K/60fps live wallpapers with local library, playlists, and smart auto-pause",
      "Desktop icon organization boxes with shortcuts and customizable styles",
      "Local TipTap notes editor, integrated calendar, and .ics import",
      "Floating widgets (clock, weather, pomodoro, system monitors) + cursor packs",
    ],
    technologies: ["Tauri 2", "Rust", "React 19", "TipTap", "SQLite"],
    productPageUrl: "https://diorama.rafaelsfcarvalho.com/en/apps/desktop",
    subdomainUrl: DIORAMA_HUB_URL_EN,
  },
];

export function getDioramaApps(lang: Locale = "pt"): DioramaApp[] {
  return lang === "en" ? dioramaAppsEn : dioramaAppsPt;
}

export const dioramaApps: DioramaApp[] = dioramaAppsPt;
