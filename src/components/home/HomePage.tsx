import { Button } from "@/components/ui/button"
import { Section } from "@/components/Section"
import { SectionHeader } from "@/components/SectionHeader"
import { useEffect, useRef, useState } from "react"
import { getProjects } from "@/data/projects"
import Hero5 from "@/components/hero"
import HeroHeader from "@/components/header"
import Footer from "@/components/footer"
import DownloadResume from "@/components/download-resume"
import { translations, type Locale } from "@/i18n/translations"
import {
  FolderKanban,
  Code2,
  User,
  ExternalLink,
  Eye,
  Mail,
  Zap,
  ShieldCheck,
  Layers,
  Workflow,
  TestTube2,
  Activity,
  CreditCard,
  ArrowRight,
  Copy,
  Check,
  Briefcase,
  Terminal,
} from "lucide-react"
import {
  SiReact,
  SiReactquery,
  SiTypescript,
  SiTailwindcss,
  SiAstro,
  SiNodedotjs,
  SiCloudflare,
  SiPostgresql,
  SiMysql,
  SiSqlite,
  SiDrizzle,
  SiRedis,
  SiTauri,
  SiRust,
  SiDocker,
  SiGit,
  SiFigma,
  SiGooglegemini,
  SiWebrtc,
  SiWhatsapp,
} from "react-icons/si"
import { FaGithub, FaLinkedinIn } from "react-icons/fa"
import { OpenSourceSection } from "@/components/home/OpenSourceSection"
import type { ProjectDetails } from "@/types/project"
import type { OptimizedImageMap } from "@/lib/optimized-images"

const getSkillCategories = (lang: Locale) => [
  {
    title: "Frontend & Web",
    skills: [
      { name: "React 19 & TypeScript", icon: SiReact },
      { name: "TanStack (Start / Router / Query)", icon: SiReactquery },
      { name: "TanStack (Table / Form / Virtual)", icon: SiTypescript },
      { name: "Tailwind CSS v4 & Base UI / shadcn", icon: SiTailwindcss },
      { name: "Astro (SSG / SSR) & Next.js", icon: SiAstro },
      { name: lang === "en" ? "Rich Editors (Tiptap / CodeMirror / Puck)" : "Editores Ricos (Tiptap / CodeMirror / Puck)", icon: Layers },
      { name: lang === "en" ? "UI/UX & Design Systems (Figma)" : "UI/UX & Design Systems (Figma)", icon: SiFigma },
    ],
  },
  {
    title: "Backend & Edge",
    skills: [
      { name: "Cloudflare Workers, Pages & Workflows", icon: SiCloudflare },
      { name: "Durable Objects & WebSockets", icon: Zap },
      { name: "Hono & Node.js (REST / Edge APIs)", icon: SiNodedotjs },
      { name: "Better Auth (Passkeys, OAuth & RBAC)", icon: ShieldCheck },
      { name: lang === "en" ? "AI Integration (Gemini & Vercel AI SDK)" : "Integração IA (Gemini & Vercel AI SDK)", icon: SiGooglegemini },
      { name: "WhatsApp Cloud API (Meta) & Webhooks", icon: SiWhatsapp },
      { name: "WebRTC (P2P Audio) & Laravel / PHP", icon: SiWebrtc },
    ],
  },
  {
    title: lang === "en" ? "Databases & Storage" : "Bancos & Storage",
    skills: [
      { name: "Cloudflare D1 (Serverless SQL)", icon: SiCloudflare },
      { name: "Drizzle ORM & Kit (Multi-Tenant)", icon: SiDrizzle },
      { name: "SQLite (Local, Embedded & WAL)", icon: SiSqlite },
      { name: "PostgreSQL & MySQL", icon: SiPostgresql },
      { name: "Cloudflare R2 (Object Storage)", icon: SiCloudflare },
      { name: lang === "en" ? "Redis REST & Edge Queues" : "Redis REST & Filas na Borda", icon: SiRedis },
      { name: lang === "en" ? "Workflow Engines (XY Flow)" : "Motores de Workflow (XY Flow)", icon: Workflow },
    ],
  },
  {
    title: lang === "en" ? "Desktop, Quality & DevOps" : "Desktop, Qualidade & DevOps",
    skills: [
      { name: "Tauri 2 (Native Desktop Apps)", icon: SiTauri },
      { name: "Rust (System & Core)", icon: SiRust },
      { name: lang === "en" ? "E2E Testing (Playwright & Vitest)" : "Testes E2E (Playwright & Vitest)", icon: TestTube2 },
      { name: lang === "en" ? "Observability (PostHog & Sentry)" : "Observabilidade (PostHog & Sentry)", icon: Activity },
      { name: lang === "en" ? "Docker & Containerization" : "Docker & Conteinerização", icon: SiDocker },
      { name: "Git, GitHub, Oxlint & CI/CD", icon: SiGit },
      { name: lang === "en" ? "Billing (Stripe & Mercado Pago PIX)" : "Pagamentos (Stripe & Mercado Pago PIX)", icon: CreditCard },
    ],
  },
]

interface HomePageProps {
  lang?: Locale
  imageMap?: OptimizedImageMap
}

export default function Home({ lang = "pt", imageMap }: HomePageProps) {
  const revealRefs = useRef<(HTMLElement | null)[]>([])
  const [copiedEmail, setCopiedEmail] = useState(false)

  const t = translations[lang]
  const projects = getProjects(lang)
  const skillCategories = getSkillCategories(lang)
  const advisoryHref = lang === "en" ? "/en/advisory" : "/consultoria"
  const archiveHref = lang === "en" ? "/en/archive" : "/arquivo"

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("rafaelsfcarvalho@outlook.com")
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      window.location.href = "mailto:rafaelsfcarvalho@outlook.com"
    }
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed")
          }
        })
      },
      { threshold: 0.1 }
    )

    revealRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => observer.disconnect()
  }, [])

  const addToRefs = (el: HTMLElement | null) => {
    if (el && !revealRefs.current.includes(el)) {
      revealRefs.current.push(el)
    }
  }

  const FeaturedCard = ({ project }: { project: ProjectDetails }) => {
    const opt = project.image ? imageMap?.[project.image] : undefined

    return (
      <div className="glass-card rounded-lg overflow-hidden group">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="relative overflow-hidden aspect-video">
            <img
              src={opt?.src ?? (project.image || "/placeholder.svg")}
              srcSet={opt?.srcSet || undefined}
              sizes={opt ? "(max-width: 1023px) calc(100vw - 3rem), 580px" : undefined}
              alt={project.title}
              width={opt?.width ?? 800}
              height={opt?.height ?? 600}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-500" />
          </div>
          <div className="p-8 md:p-10 flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-surface-tint mb-3">
              <span>{project.category}</span>
              <span className="text-white/25" aria-hidden="true">·</span>
              <span className="text-on-surface-variant">{project.year}</span>
              {project.caseStudy && (
                <>
                  <span className="text-white/25" aria-hidden="true">·</span>
                  <span className="text-on-surface-variant">{project.caseStudy.role}</span>
                </>
              )}
            </div>

            <h3 className="font-headline-md text-headline-md mb-3">{project.title}</h3>
            <p className="text-on-surface-variant mb-8 leading-relaxed">
              {project.description}
            </p>

            <div className="flex gap-3 sm:gap-4 mt-auto">
              {project.demoUrl && (
                <Button
                  render={
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${t.cards.visitSite} - ${project.title}`}
                    />
                  }
                  className="flex-1 sm:flex-initial"
                >
                  <ExternalLink className="size-4" aria-hidden="true" /> {t.cards.visitSite}
                </Button>
              )}
              <Button
                variant="outline"
                className="flex-1 sm:flex-initial"
                render={
                  <a
                    href={lang === "en" ? `/en/projects/${project.id}` : `/projetos/${project.id}`}
                    aria-label={`${t.cards.details} - ${project.title}`}
                  />
                }
              >
                <Eye className="size-4" aria-hidden="true" /> {t.cards.details}
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background text-on-surface overflow-x-hidden selection:bg-surface-tint/30">
      <HeroHeader lang={lang} />

      <main className="relative flex flex-col gap-20 md:gap-section-gap pb-20 md:pb-section-gap">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1024px] glow-bg -z-10 pointer-events-none" />
        <div className="absolute top-[1536px] right-0 w-full h-[1024px] glow-bg -z-10 pointer-events-none opacity-50" />

        <Hero5 lang={lang} />

        {/* Sistemas em Destaque (SaaS) */}
        <Section id="projetos">
          <SectionHeader
            icon={FolderKanban}
            title={t.sections.products.title}
            description={t.sections.products.description}
          />

          <div className="grid grid-cols-1 gap-stack-lg" ref={addToRefs}>
            {projects.map((project) => (
              <FeaturedCard key={project.id} project={project} />
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/10 text-sm">
            <a
              href={advisoryHref}
              className="inline-flex items-center gap-2 text-on-surface-variant hover:text-surface-tint transition-colors"
            >
              <Briefcase className="size-4 text-surface-tint" aria-hidden="true" />
              <span>{t.sections.products.archiveLink}</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href={archiveHref}
              className="text-xs font-mono uppercase tracking-wider text-on-surface-variant hover:text-foreground transition-colors"
            >
              {t.footer.archive} →
            </a>
          </div>
        </Section>

        {/* Open-Source */}
        <OpenSourceSection lang={lang} />

        {/* Habilidades */}
        <Section id="habilidades" className="bg-surface-container-lowest/50 py-16 md:py-20">
          <SectionHeader
            icon={Code2}
            title={t.sections.skills.title}
            description={t.sections.skills.description}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-gutter">
            {skillCategories.map((category) => (
              <div
                key={category.title}
                className="glass-card p-6 md:p-8 rounded-lg border-l-4 border-l-surface-tint flex flex-col justify-between hover:border-l-primary transition-all duration-300"
              >
                <div>
                  <h3 className="font-headline-md text-xl font-bold text-white tracking-tight mb-6">
                    {category.title}
                  </h3>
                  <ul className="space-y-3.5 font-label-sm text-label-sm">
                    {category.skills.map((skill) => {
                      const Icon = skill.icon
                      return (
                        <li
                          key={skill.name}
                          className="flex items-center gap-3 text-on-surface hover:text-white transition-colors group"
                        >
                          <span className="size-5 flex items-center justify-center text-surface-tint shrink-0 group-hover:scale-110 transition-transform">
                            <Icon className="size-4" aria-hidden="true" />
                          </span>
                          <span className="text-xs md:text-sm font-medium">{skill.name}</span>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Sobre */}
        <Section id="sobre">
          <SectionHeader
            icon={User}
            title={t.sections.about.title}
            description={t.sections.about.description}
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-stack-lg">
            <div className="glass-card p-8 md:p-10 rounded-lg">
              <h3 className="font-headline-md text-headline-md mb-6">
                {t.sections.about.whoIAmTitle}
              </h3>
              <p className="text-on-surface-variant leading-relaxed mb-6">
                {t.sections.about.whoIAmP1}
              </p>
              <p className="text-on-surface-variant leading-relaxed">
                {t.sections.about.whoIAmP2}
              </p>
            </div>

            <div className="glass-card p-8 md:p-10 rounded-lg">
              <h3 className="font-headline-md text-headline-md mb-6">
                {t.sections.about.expertiseTitle}
              </h3>
              <ul className="space-y-6">
                {t.sections.about.items.map((item, idx) => (
                  <li key={idx}>
                    <div>
                      <h4 className="font-bold mb-1">{item.title}</h4>
                      <p className="text-on-surface-variant text-sm">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        {/* Contato — Trilha Dual */}
        <Section id="contato">
          <div className="space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg">
                {t.sections.contact.title}
              </h2>
              <p className="text-on-surface-variant">
                {t.sections.contact.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
              {/* Trilha A: Hiring / Full-Time */}
              <div className="glass-card p-6 sm:p-8 rounded-xl border border-white/10 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-surface-tint">
                    <Terminal className="size-4" aria-hidden="true" />
                    <span>{t.sections.contact.hiringTitle}</span>
                  </div>
                  <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                    {t.sections.contact.hiringDescription}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <DownloadResume lang={lang} />
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    onClick={handleCopyEmail}
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="size-4 text-emerald-400" aria-hidden="true" />
                        <span>{t.sections.contact.emailCopied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="size-4" aria-hidden="true" />
                        <span>{t.sections.contact.copyEmail}</span>
                      </>
                    )}
                  </Button>
                </div>
              </div>

              {/* Trilha B: Consulting / Advisory */}
              <div className="glass-card p-6 sm:p-8 rounded-xl border border-white/10 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-surface-tint">
                    <Briefcase className="size-4" aria-hidden="true" />
                    <span>{t.sections.contact.advisoryTitle}</span>
                  </div>
                  <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                    {t.sections.contact.advisoryDescription}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Button render={<a href={advisoryHref} />} size="lg">
                    {t.sections.contact.advisoryCta}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Button>
                  <Button
                    render={
                      <a
                        href="https://api.whatsapp.com/send?phone=5521979674045&text=Ol%C3%A1%20Rafael!%20Vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar%20sobre%20um%20projeto."
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={t.sections.contact.whatsappAria}
                      />
                    }
                    variant="outline"
                    size="lg"
                  >
                    <SiWhatsapp className="size-4" aria-hidden="true" />
                    <span>{t.sections.contact.whatsappLabel}</span>
                  </Button>
                </div>
              </div>
            </div>

            <div className="glass-card px-6 py-5 rounded-xl border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <a
                href="mailto:rafaelsfcarvalho@outlook.com"
                className="inline-flex items-center gap-3 text-sm sm:text-base hover:text-surface-tint transition-colors"
              >
                <Mail className="size-4 text-surface-tint shrink-0" aria-hidden="true" />
                <span className="font-mono">rafaelsfcarvalho@outlook.com</span>
              </a>

              <div className="flex items-center gap-3">
                <Button
                  render={
                    <a
                      href="https://github.com/RafaelSFDC"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub de Rafael SFDC"
                    />
                  }
                  variant="ghost"
                  size="sm"
                >
                  <FaGithub className="size-4" aria-hidden="true" /> GitHub
                </Button>
                <Button
                  render={
                    <a
                      href="https://www.linkedin.com/in/rafael-silva-ferreira-de-carvalho"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn de Rafael SFDC"
                    />
                  }
                  variant="ghost"
                  size="sm"
                >
                  <FaLinkedinIn className="size-4" aria-hidden="true" /> LinkedIn
                </Button>
              </div>
            </div>
          </div>
        </Section>
      </main>

      <Footer lang={lang} />
    </div>
  )
}
