import { Button } from "@/components/ui/button";
import { ArrowRight, Download } from "lucide-react";
import { translations, type Locale } from "@/i18n/translations";

interface HeroProps {
  lang?: Locale;
}

const Hero5 = ({ lang = "pt" }: HeroProps) => {
  const t = translations[lang].hero;
  const resume = translations[lang].resume;
  const projectsHref = lang === "en" ? "#projects" : "#projetos";
  const advisoryHref = lang === "en" ? "/en/advisory" : "/servicos";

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

          <div className="flex flex-wrap flex-col sm:flex-row gap-stack-md w-full sm:w-auto">
            <Button render={<a href={projectsHref} />} size="xl">
              {t.ctaProjects}
              <ArrowRight className="size-5 transition-transform duration-200 group-hover/button:translate-x-0.5" />
            </Button>
            <Button
              render={<a href={resume.downloadPath} download={resume.fileName} />}
              size="xl"
              variant="outline"
            >
              <Download className="size-4" />
              {t.ctaResume}
            </Button>
            <Button render={<a href={advisoryHref} />} size="xl" variant="ghost">
              {t.ctaAdvisory}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero5;
