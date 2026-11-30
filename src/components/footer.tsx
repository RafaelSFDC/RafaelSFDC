import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { translations, type Locale } from "@/i18n/translations";

interface FooterProps {
  lang?: Locale;
}

export default function Footer({ lang = "pt" }: FooterProps) {
  const t = translations[lang];
  const homeHref = lang === "en" ? "/en" : "/";
  const advisoryHref = lang === "en" ? "/en/advisory" : "/consultoria";
  const archiveHref = lang === "en" ? "/en/archive" : "/arquivo";

  return (
    <footer className="w-full py-12 md:py-16 bg-background border-t border-white/5">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop flex flex-col gap-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <a
            href={homeHref}
            className="flex items-center gap-3"
            aria-label={`Rafael SFDC - ${lang === "en" ? "Home" : "Início"}`}
          >
            <img src="/logo.svg" alt="" aria-hidden="true" width={32} height={32} className="h-8 w-auto" />
            <span className="font-headline-md text-headline-md font-bold text-surface-tint tracking-tighter">
              RAFAEL.
            </span>
          </a>

          <nav
            aria-label={lang === "en" ? "Footer links" : "Links do rodapé"}
            className="flex flex-wrap items-center justify-center gap-6 text-xs font-mono uppercase tracking-wider text-on-surface-variant"
          >
            <a href={advisoryHref} className="hover:text-surface-tint transition-colors">
              {t.footer.advisory}
            </a>
            <a href={archiveHref} className="hover:text-surface-tint transition-colors">
              {t.footer.archive}
            </a>
            <a href="/llms.txt" className="hover:text-surface-tint transition-colors">
              llms.txt
            </a>
            <a
              href="https://github.com/RafaelSFDC"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub de Rafael SFDC"
              className="hover:text-surface-tint transition-colors inline-flex items-center gap-1.5"
            >
              <FaGithub size={16} aria-hidden="true" />
              <span className="sr-only sm:not-sr-only">GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/rafael-silva-ferreira-de-carvalho"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn de Rafael SFDC"
              className="hover:text-surface-tint transition-colors inline-flex items-center gap-1.5"
            >
              <FaLinkedinIn size={16} aria-hidden="true" />
              <span className="sr-only sm:not-sr-only">LinkedIn</span>
            </a>
            <a
              href="mailto:rafaelsfcarvalho@outlook.com"
              className="hover:text-surface-tint transition-colors"
            >
              Email
            </a>
          </nav>
        </div>

        <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-on-surface-variant font-mono">
          <p>{t.footer.copyright}</p>
          <p>
            {lang === "en"
              ? "Zero-DB static HTML · Cloudflare Pages · Brazil (UTC-3)"
              : "HTML estático sem servidor · Cloudflare Pages · Brasil (UTC-3)"}
          </p>
        </div>
      </div>
    </footer>
  );
}
