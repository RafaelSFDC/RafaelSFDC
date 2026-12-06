import { FaGithub } from "react-icons/fa";
import { translations, type Locale } from "@/i18n/translations";

interface FooterProps {
  lang?: Locale;
}

interface FooterLinkItem {
  href: string;
  label: string;
  external?: boolean;
}

interface FooterLinkGroup {
  name: string;
  links: FooterLinkItem[];
}

export default function Footer({ lang = "pt" }: FooterProps) {
  const t = translations[lang];
  const isEn = lang === "en";
  const homeHref = isEn ? "/en" : "/";
  const projectBase = isEn ? "/en/projects" : "/projetos";
  const advisoryHref = isEn ? "/en/advisory" : "/servicos";
  const archiveHref = isEn ? "/en/archive" : "/arquivo";

  const footerLinks: FooterLinkGroup[] = isEn
    ? [
        {
          name: "Navigation",
          links: [
            { href: "/en", label: "Home" },
            { href: advisoryHref, label: t.footer.advisory },
            { href: archiveHref, label: t.footer.archive },
            { href: "/en/#about", label: "About" },
            { href: "/en/#contact", label: "Contact" },
          ],
        },
        {
          name: "SaaS Products",
          links: [
            { href: `${projectBase}/kataly`, label: "Kataly" },
            { href: `${projectBase}/cadenty`, label: "Cadenty" },
            { href: `${projectBase}/zigno`, label: "Zigno" },
            { href: `${projectBase}/vistoriz`, label: "Vistoriz" },
            { href: `${projectBase}/pedizz`, label: "Pedizz" },
            { href: `${projectBase}/tiqx`, label: "Tiqx" },
          ],
        },
        {
          name: "Suites & Open-Source",
          links: [
            { href: `${projectBase}/edgekit`, label: "Edgekit (Serverless BaaS)" },
            { href: `${projectBase}/diorama`, label: "Diorama (Windows Native)" },
            { href: "https://diorama.rafaelsfcarvalho.com/en", label: "Diorama Hub", external: true },
            { href: "https://github.com/RafaelSFDC/Edgekit-Platform", label: "Edgekit Platform", external: true },
            { href: "https://github.com/RafaelSFDC/Edgekit-Auth", label: "Edgekit Auth", external: true },
          ],
        },
        {
          name: "Connect & Resources",
          links: [
            { href: "https://github.com/RafaelSFDC", label: "GitHub", external: true },
            {
              href: "https://www.linkedin.com/in/rafael-silva-ferreira-de-carvalho",
              label: "LinkedIn",
              external: true,
            },
            { href: "mailto:rafaelsfcarvalho@outlook.com", label: "Email" },
            { href: t.resume.downloadPath, label: "Resume (PDF)", external: true },
            { href: "/llms.txt", label: "llms.txt" },
          ],
        },
      ]
    : [
        {
          name: "Navegação",
          links: [
            { href: "/", label: "Início" },
            { href: advisoryHref, label: t.footer.advisory },
            { href: archiveHref, label: t.footer.archive },
            { href: "/#sobre", label: "Sobre Mim" },
            { href: "/#contato", label: "Contato" },
          ],
        },
        {
          name: "Produtos SaaS",
          links: [
            { href: `${projectBase}/kataly`, label: "Kataly" },
            { href: `${projectBase}/cadenty`, label: "Cadenty" },
            { href: `${projectBase}/zigno`, label: "Zigno" },
            { href: `${projectBase}/vistoriz`, label: "Vistoriz" },
            { href: `${projectBase}/pedizz`, label: "Pedizz" },
            { href: `${projectBase}/tiqx`, label: "Tiqx" },
          ],
        },
        {
          name: "Suítes & Open-Source",
          links: [
            { href: `${projectBase}/edgekit`, label: "Edgekit (Serverless BaaS)" },
            { href: `${projectBase}/diorama`, label: "Diorama (Windows Nativo)" },
            { href: "https://diorama.rafaelsfcarvalho.com", label: "Diorama Hub", external: true },
            { href: "https://github.com/RafaelSFDC/Edgekit-Platform", label: "Edgekit Platform", external: true },
            { href: "https://github.com/RafaelSFDC/Edgekit-Auth", label: "Edgekit Auth", external: true },
          ],
        },
        {
          name: "Contato & Recursos",
          links: [
            { href: "https://github.com/RafaelSFDC", label: "GitHub", external: true },
            {
              href: "https://www.linkedin.com/in/rafael-silva-ferreira-de-carvalho",
              label: "LinkedIn",
              external: true,
            },
            { href: "mailto:rafaelsfcarvalho@outlook.com", label: "Email" },
            { href: t.resume.downloadPath, label: "Currículo (PDF)", external: true },
            { href: "/llms.txt", label: "llms.txt" },
          ],
        },
      ];

  return (
    <footer className="bg-background border-t border-border/40">
      <div className="max-w-container-max mx-auto space-y-16 px-margin-mobile md:px-margin-desktop pb-12 pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-4 lg:grid-cols-6">
          <div className="col-span-full lg:col-span-2 space-y-4">
            <a
              href={homeHref}
              aria-label={`Rafael SFDC - ${isEn ? "Home" : "Início"}`}
              className="flex items-center space-x-2.5"
            >
              <img
                src="/logo.svg"
                alt=""
                aria-hidden="true"
                width={24}
                height={24}
                className="h-6 w-6 shrink-0"
              />
              <span className="font-semibold text-base tracking-tight text-foreground">
                Rafael SFDC
              </span>
            </a>
            <p className="text-muted-foreground text-sm max-w-sm leading-relaxed">
              {isEn
                ? "Full-Stack & Edge Systems Engineer building multi-tenant SaaS products on Cloudflare Edge, open-source infrastructure, and native Windows apps with Tauri & Rust."
                : "Engenheiro Full-Stack & Edge construindo produtos SaaS multi-tenant na Cloudflare Edge, infraestrutura open-source e apps nativos para Windows com Tauri & Rust."}
            </p>
            <div className="pt-1">
              <a
                href="https://github.com/RafaelSFDC"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub de Rafael SFDC"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border/60 bg-card/60 hover:bg-muted text-xs font-medium text-foreground transition-colors"
              >
                <FaGithub className="size-3.5 shrink-0" aria-hidden="true" />
                <span>github.com/RafaelSFDC</span>
              </a>
            </div>
          </div>

          {footerLinks.map((linksGroup) => (
            <div key={linksGroup.name}>
              <span className="text-foreground text-sm font-semibold">
                {linksGroup.name}
              </span>
              <ul className="mt-4 space-y-3">
                {linksGroup.links.map((link) => (
                  <li key={link.href + link.label}>
                    <a
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      className="text-muted-foreground hover:text-foreground text-sm transition-colors duration-150 inline-flex items-center gap-1.5"
                    >
                      <span>{link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
