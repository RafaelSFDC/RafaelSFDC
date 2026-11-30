import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check, Copy, Download, ExternalLink } from "lucide-react";
import { translations, type Locale } from "@/i18n/translations";

interface HeroProps {
  lang?: Locale;
}

const Hero5 = ({ lang = "pt" }: HeroProps) => {
  const [copied, setCopied] = useState(false);
  const t = translations[lang].hero;
  const resume = translations[lang].resume;
  const advisoryHref = lang === "en" ? "/en/advisory" : "/consultoria";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("rafaelsfcarvalho@outlook.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = "mailto:rafaelsfcarvalho@outlook.com";
    }
  };

  return (
    <section className="relative overflow-hidden pt-28 pb-8 md:pt-36 md:pb-12">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[900px] glow-bg -z-10 pointer-events-none" />

      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="max-w-3xl text-left">
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.08] text-white mb-5 text-balance">
            {t.headlinePrefix}
            {t.headlineSuffix && (
              <span className="text-surface-tint">{t.headlineSuffix}</span>
            )}
          </h1>

          <p className="font-body text-base sm:text-lg md:text-xl text-on-surface-variant max-w-[65ch] mb-8 leading-relaxed">
            {t.bio}
          </p>

          <div className="flex flex-col sm:flex-row gap-stack-md w-full sm:w-auto">
            <Button render={<a href="#projetos" />} size="xl">
              {t.ctaProjects}
              <ArrowRight className="size-5" />
            </Button>
            <Button
              render={<a href={resume.downloadPath} download={resume.fileName} />}
              size="xl"
              variant="outline"
            >
              <Download className="size-4" />
              {t.ctaResume}
            </Button>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-start gap-x-5 gap-y-2 text-xs sm:text-sm text-on-surface-variant">
        <a
          href={advisoryHref}
          className="inline-flex items-center gap-1 hover:text-surface-tint transition-colors font-medium"
        >
          {t.ctaAdvisory} <ArrowRight className="size-3.5" aria-hidden="true" />
        </a>
        <span className="text-white/20" aria-hidden="true">·</span>
        <a
          href="https://github.com/RafaelSFDC"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
        >
          GitHub <ExternalLink className="size-3" aria-hidden="true" />
        </a>
        <span className="text-white/20" aria-hidden="true">·</span>
        <a
          href="https://www.linkedin.com/in/rafael-silva-ferreira-de-carvalho"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
        >
          LinkedIn <ExternalLink className="size-3" aria-hidden="true" />
        </a>
        <span className="text-white/20" aria-hidden="true">·</span>
        <button
          type="button"
          onClick={handleCopyEmail}
          className="inline-flex items-center gap-1.5 hover:text-surface-tint transition-colors cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="size-3.5 text-emerald-400" aria-hidden="true" />
              <span className="text-emerald-400">{t.emailCopied}</span>
            </>
          ) : (
            <>
              <Copy className="size-3.5" aria-hidden="true" />
              <span>{t.copyEmail}</span>
            </>
          )}
        </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero5;
