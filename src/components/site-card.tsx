import { Button } from "@/components/ui/button"
import { ExternalLink, Info, Globe } from "lucide-react"
import type { ProjectDetails } from "@/types/project"
import type { OptimizedImageData } from "@/lib/optimized-images"
import { useState } from "react"
import { ProjectLandingModal } from "@/components/project-landing-modal"
import { translations, type Locale } from "@/i18n/translations"

interface SiteCardProps {
  project: ProjectDetails
  badge?: string
  lang?: Locale
  optimizedImage?: OptimizedImageData
  onOpenDetails?: () => void
}

export function SiteCard({ project, badge, lang = "pt", optimizedImage, onOpenDetails }: SiteCardProps) {
  const [showDetails, setShowDetails] = useState(false)
  const t = translations[lang].cards

  const handleOpen = () => {
    if (onOpenDetails) {
      onOpenDetails()
    } else {
      setShowDetails(true)
    }
  }

  return (
    <>
      <div className="glass-card rounded-lg overflow-hidden group flex flex-col h-full">
        <div className="aspect-video relative overflow-hidden">
          <img
            src={optimizedImage?.src ?? (project.image || "/placeholder.svg")}
            srcSet={optimizedImage?.srcSet || undefined}
            sizes={optimizedImage ? "(max-width: 767px) calc(100vw - 3rem), (max-width: 1023px) 50vw, 380px" : undefined}
            alt={project.title}
            width={optimizedImage?.width ?? 600}
            height={optimizedImage?.height ?? 340}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-500" />
        </div>
        <div className="p-8 flex flex-col flex-grow">
          {badge && (
            <span
              className={`self-start mb-3 px-2.5 py-1 rounded-full border font-label-sm text-label-sm uppercase tracking-widest ${
                badge === "White Label"
                  ? "bg-surface-tint/10 border-surface-tint/25 text-surface-tint"
                  : "bg-white/5 border-white/10 text-on-surface-variant"
              }`}
            >
              {badge}
            </span>
          )}
          <h3 className="font-headline-md text-headline-md mb-2">{project.title}</h3>
          <p className="text-on-surface-variant mb-6 line-clamp-2">{project.description}</p>
          <div className="flex flex-wrap gap-2 mt-auto mb-6">
            {project.technologies.slice(0, 3).map((tech) => (
              <span
                key={tech.name}
                className="px-2 py-0.5 bg-white/5 border border-white/10 rounded text-[10px] font-label-sm uppercase tracking-wider"
              >
                {tech.name}
              </span>
            ))}
            {project.technologies.length > 3 && (
              <span className="px-2 py-0.5 bg-white/5 border border-white/10 rounded text-[10px] font-label-sm uppercase tracking-wider text-zinc-300">
                +{project.technologies.length - 3}
              </span>
            )}
          </div>
          <div className="flex gap-3">
            {project.demoUrl && (
              <Button
                render={
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t.visitSite} - ${project.title}`}
                  />
                }
                className="flex-1"
              >
                <ExternalLink className="size-4" aria-hidden="true" /> {t.visitSite}
              </Button>
            )}
            {project.landingPageUrl && project.type !== "whitelabel" && (
              <Button
                render={<a href={project.landingPageUrl} />}
                className="flex-1"
              >
                <Globe className="size-4" /> {t.landingPage}
              </Button>
            )}
            <Button
              variant="outline"
              className="flex-1"
              onClick={handleOpen}
              aria-label={`${t.details} - ${project.title}`}
            >
              <Info className="size-4" /> {t.details}
            </Button>
          </div>
        </div>
      </div>

      {!onOpenDetails && (
        <ProjectLandingModal project={project} open={showDetails} onOpenChange={setShowDetails} />
      )}
    </>
  )
}
