import type { SVGProps } from "react";

export interface SpriteIconProps extends SVGProps<SVGSVGElement> {
  name: string;
}

export function SpriteIcon({ name, className, ...props }: SpriteIconProps) {
  return (
    <svg
      fill="currentColor"
      stroke="currentColor"
      strokeWidth={0}
      aria-hidden="true"
      className={className}
      {...props}
    >
      <use href={`/icons-sprite.svg#${name}`} />
    </svg>
  );
}

function createSpriteIcon(name: string) {
  return function Icon(props: SVGProps<SVGSVGElement>) {
    return <SpriteIcon name={name} {...props} />;
  };
}

function createStrokeSpriteIcon(name: string) {
  return function StrokeIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
    return (
      <svg
        aria-hidden="true"
        className={className ? `ui-icon-stroke ${className}` : "ui-icon-stroke"}
        {...props}
      >
        <use href={`/icons-sprite.svg#${name}`} />
      </svg>
    );
  };
}

export const ExternalLink = createStrokeSpriteIcon("LucideExternalLink");
export const CheckCircle2 = createStrokeSpriteIcon("LucideCheckCircle2");
export const Eye = createStrokeSpriteIcon("LucideEye");
export const Download = createStrokeSpriteIcon("LucideDownload");
export const ArrowRight = createStrokeSpriteIcon("LucideArrowRight");
export const ChevronDown = createStrokeSpriteIcon("LucideChevronDown");

export const FaGithub = createSpriteIcon("FaGithub");
export const FaLinkedinIn = createSpriteIcon("FaLinkedinIn");
export const SiAstro = createSpriteIcon("SiAstro");
export const SiCloudflare = createSpriteIcon("SiCloudflare");
export const SiDocker = createSpriteIcon("SiDocker");
export const SiDrizzle = createSpriteIcon("SiDrizzle");
export const SiFigma = createSpriteIcon("SiFigma");
export const SiGit = createSpriteIcon("SiGit");
export const SiGooglegemini = createSpriteIcon("SiGooglegemini");
export const SiHono = createSpriteIcon("SiHono");
export const SiJsonwebtokens = createSpriteIcon("SiJsonwebtokens");
export const SiMysql = createSpriteIcon("SiMysql");
export const SiNodedotjs = createSpriteIcon("SiNodedotjs");
export const SiPostgresql = createSpriteIcon("SiPostgresql");
export const SiPusher = createSpriteIcon("SiPusher");
export const SiReact = createSpriteIcon("SiReact");
export const SiReactquery = createSpriteIcon("SiReactquery");
export const SiRedis = createSpriteIcon("SiRedis");
export const SiRust = createSpriteIcon("SiRust");
export const SiSqlite = createSpriteIcon("SiSqlite");
export const SiTailwindcss = createSpriteIcon("SiTailwindcss");
export const SiTauri = createSpriteIcon("SiTauri");
export const SiTypescript = createSpriteIcon("SiTypescript");
export const SiUpstash = createSpriteIcon("SiUpstash");
export const SiWebauthn = createSpriteIcon("SiWebauthn");
export const SiWebrtc = createSpriteIcon("SiWebrtc");
export const SiWhatsapp = createSpriteIcon("SiWhatsapp");
