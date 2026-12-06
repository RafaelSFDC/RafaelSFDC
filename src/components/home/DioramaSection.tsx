import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Section, type SectionVariant } from "@/components/Section"
import { SectionHeader } from "@/components/SectionHeader"
import {
  DIORAMA_HUB_URL_EN,
  DIORAMA_HUB_URL_PT,
  getDioramaApps,
} from "@/data/diorama"
import {
  DioramaLogo,
  DIORAMA_APP_COLORS,
  type DioramaAppId,
} from "@/components/ui/diorama-logo"
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Cpu,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Globe,
  Monitor,
  ShieldCheck,
  Terminal,
} from "lucide-react"
import { SiReact, SiRust, SiSqlite, SiTauri } from "react-icons/si"
import { translations, type Locale } from "@/i18n/translations"

interface TechInfo {
  icon: React.ElementType
  color: string
}

const techDetails: Record<string, TechInfo> = {
  "Tauri 2": {
    icon: SiTauri,
    color: "#24C8DB",
  },
  Rust: {
    icon: SiRust,
    color: "#F97316",
  },
  "React 19": {
    icon: SiReact,
    color: "#61DAFB",
  },
  SQLite: {
    icon: SiSqlite,
    color: "#0EA5E9",
  },
  "Rayon & oxipng": {
    icon: Cpu,
    color: "#FD7300",
  },
  winget: {
    icon: Terminal,
    color: "#8B5CF6",
  },
  "Win32 / SetupAPI": {
    icon: Monitor,
    color: "#DC2626",
  },
  "Win32 APIs": {
    icon: ShieldCheck,
    color: "#10B981",
  },
  TipTap: {
    icon: FileText,
    color: "#3B82F6",
  },
}

interface DioramaSectionProps {
  lang?: Locale
  variant?: SectionVariant
}

export function DioramaSection({ lang = "pt", variant = "default" }: DioramaSectionProps) {
  const [activeAppId, setActiveAppId] = useState<DioramaAppId>("gallery")
  const apps = getDioramaApps(lang)
  const activeApp = apps.find((a) => a.id === activeAppId) || apps[0]
  const activeColor = DIORAMA_APP_COLORS[activeAppId]
  const t = translations[lang].sections.diorama
  const hubUrl = lang === "en" ? DIORAMA_HUB_URL_EN : DIORAMA_HUB_URL_PT

  return (
    <Section id="diorama" variant={variant}>
      <SectionHeader
        title={t.title}
        description={
          <>
            {t.descriptionIntro}
            <strong className="text-white font-semibold">{t.descriptionDiorama}</strong>
            {t.descriptionSuffix}
          </>
        }
      />

      {/* Banner de Ecossistema */}
      <div className="glass-card rounded-lg p-6 md:p-10 mb-8 border border-white/10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-white/10">
          <div className="flex items-center gap-4">
            <div>
              <h3 className="font-headline-md text-2xl md:text-3xl font-bold text-white mb-2">
                {t.bannerTitle}
              </h3>
              <p className="text-on-surface-variant max-w-2xl text-sm md:text-base">
                {t.bannerSubtitle}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0 self-start lg:self-center">
            <Button
              render={
                <a
                  href={hubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              <Globe className="size-4" aria-hidden="true" /> {t.subdomainLabel}
              <ExternalLink className="size-3.5" aria-hidden="true" />
            </Button>
            <Button
              variant="outline"
              render={
                <a href={lang === "en" ? "/en/projects/diorama" : "/projetos/diorama"} />
              }
            >
              <Eye className="size-4" aria-hidden="true" /> {translations[lang].cards.details}
            </Button>
          </div>
        </div>

        {/* Seletor de Aplicativos */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 pt-6 mb-8">
          {apps.map((app) => {
            const isSelected = app.id === activeAppId
            const appColor = DIORAMA_APP_COLORS[app.id]

            return (
              <button
                key={app.id}
                type="button"
                onClick={() => setActiveAppId(app.id)}
                className={`p-3.5 rounded-lg text-left transition-all border flex items-center gap-3 cursor-pointer ${
                  isSelected
                    ? "bg-white/10 text-white"
                    : "bg-white/[0.02] border-white/10 text-on-surface-variant hover:bg-white/[0.05] hover:text-white"
                }`}
                style={{
                  borderColor: isSelected ? appColor : undefined,
                }}
              >
                <span
                  className="size-8 rounded-lg flex items-center justify-center shrink-0 border"
                  style={{
                    backgroundColor: `${appColor}15`,
                    borderColor: `${appColor}30`,
                  }}
                >
                  <DioramaLogo size={20} app={app.id} />
                </span>
                <div className="min-w-0">
                  <div className="font-bold text-xs sm:text-sm truncate">
                    {app.shortName}
                  </div>
                  <div className="text-[10px] text-on-surface-variant truncate">
                    {app.storeUrl ? app.badge : t.comingSoon}
                  </div>
                </div>
              </button>
            )
          })}
        </div>

        {/* Detalhe do App Ativo */}
        <div
          className="bg-background/60 border rounded-lg p-6 md:p-8 transition-colors duration-200"
          style={{
            borderColor: `${activeColor}40`,
          }}
        >
          <div key={activeAppId} className="animate-panel-in">
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span
                    className="size-11 rounded-lg flex items-center justify-center shrink-0 border"
                    style={{
                      backgroundColor: `${activeColor}15`,
                      borderColor: `${activeColor}30`,
                    }}
                  >
                    <DioramaLogo size={28} app={activeAppId} />
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h4 className="font-headline-md text-xl md:text-2xl font-bold text-white">
                        {activeApp.name}
                      </h4>
                      {activeApp.storeUrl ? (
                        <Badge
                          variant="outline"
                          className="rounded-full px-2.5 py-0.5 text-[11px] font-mono border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                        >
                          {t.storeAvailable}
                        </Badge>
                      ) : (
                        <Badge
                          variant="outline"
                          className="rounded-full px-2.5 py-0.5 text-[11px] font-mono border-white/15 bg-white/5 text-on-surface-variant"
                        >
                          {t.comingSoon}
                        </Badge>
                      )}
                    </div>
                    <p
                      className="text-xs sm:text-sm font-semibold mt-0.5"
                      style={{ color: activeColor }}
                    >
                      {activeApp.tagline}
                    </p>
                  </div>
                </div>

                <p className="text-on-surface-variant text-sm md:text-base leading-relaxed max-w-3xl mt-4">
                  {activeApp.description}
                </p>
              </div>

              <div className="flex flex-wrap lg:flex-col items-stretch sm:items-center lg:items-end gap-2.5 shrink-0">
                {activeApp.storeUrl ? (
                  <Button
                    render={
                      <a
                        href={activeApp.storeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      />
                    }
                  >
                    <Download className="size-4" aria-hidden="true" /> {t.storeAvailable}
                    <ArrowRight className="size-4 transition-transform duration-200 group-hover/button:translate-x-0.5" aria-hidden="true" />
                  </Button>
                ) : (
                  <Button
                    type="button"
                    variant="outline"
                    disabled
                    className="opacity-70 cursor-not-allowed"
                  >
                    <Clock className="size-4" aria-hidden="true" /> {t.storeAvailable} · {t.comingSoon}
                  </Button>
                )}

                <Button
                  variant="outline"
                  render={
                    <a
                      href={activeApp.productPageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  }
                >
                  <ExternalLink className="size-4" aria-hidden="true" /> {t.productPage}
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/10 items-start">
              <div>
                <p className="font-label-sm text-xs uppercase tracking-wider text-on-surface-variant mb-3 font-semibold">
                  {t.highlightsTitle}
                </p>
                <ul className="space-y-2">
                  {activeApp.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-on-surface">
                      <CheckCircle2
                        className="size-4 shrink-0 mt-0.5"
                        style={{ color: activeColor }}
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="font-label-sm text-xs uppercase tracking-wider text-on-surface-variant mb-3 font-semibold">
                  {t.techTitle}
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {activeApp.technologies.map((tech) => {
                    const info =
                      techDetails[tech] || {
                        icon: SiRust,
                        color: activeColor,
                      }
                    const Icon = info.icon
                    const brandColor = info.color

                    return (
                      <div
                        key={tech}
                        role="img"
                        title={tech}
                        aria-label={tech}
                        className="size-11 rounded-xl flex items-center justify-center transition-transform duration-200 hover:scale-105 cursor-default border"
                        style={{
                          color: brandColor,
                          backgroundColor: `${brandColor}15`,
                          borderColor: `${brandColor}35`,
                        }}
                      >
                        <Icon className="size-5" aria-hidden="true" />
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Grid Rápido com os 5 aplicativos do Diorama */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {apps.map((app) => {
          const appColor = DIORAMA_APP_COLORS[app.id]

          return (
            <div
              key={app.id}
              className="glass-card p-4 rounded-lg border border-white/10 hover:border-white/30 transition-all group flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span
                    className="size-8 rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform border"
                    style={{
                      backgroundColor: `${appColor}15`,
                      borderColor: `${appColor}30`,
                    }}
                  >
                    <DioramaLogo size={20} app={app.id} />
                  </span>
                  <span
                    className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                      app.storeUrl
                        ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                        : "border-white/15 bg-white/5 text-on-surface-variant"
                    }`}
                  >
                    {app.storeUrl ? "Store" : t.comingSoon}
                  </span>
                </div>
                <a
                  href={app.productPageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-sm text-white mb-1 hover:text-surface-tint transition-colors inline-flex items-center gap-1"
                >
                  <span>{app.name}</span>
                  <ExternalLink className="size-3 text-on-surface-variant" aria-hidden="true" />
                </a>
                <p className="text-xs text-on-surface-variant line-clamp-2 mt-1">
                  {app.tagline}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/10 text-[11px] font-medium">
                <a
                  href={app.productPageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline inline-flex items-center gap-1"
                  style={{ color: appColor }}
                >
                  <span>{t.productPage}</span>
                </a>

                {app.storeUrl ? (
                  <a
                    href={app.storeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-on-surface hover:text-white inline-flex items-center gap-1"
                  >
                    <Download className="size-3" aria-hidden="true" />
                    <span>Store</span>
                  </a>
                ) : (
                  <span className="text-on-surface-variant font-mono">
                    {t.comingSoon}
                  </span>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </Section>
  )
}
