import type { SVGProps } from "react";

export type DioramaAppId = "desktop" | "care" | "rig" | "gallery" | "updater";

export const DIORAMA_APP_COLORS: Record<DioramaAppId, string> = {
  desktop: "#3B82F6",
  care: "#10B981",
  rig: "#DC2626",
  gallery: "#FD7300",
  updater: "#8B5CF6",
};

/** Higher-luminance variants that meet WCAG AA (≥ 4.5:1) for text on dark cards. */
export const DIORAMA_APP_TEXT_COLORS: Record<DioramaAppId, string> = {
  desktop: "#60A5FA",
  care: "#34D399",
  rig: "#F87171",
  gallery: "#FB923C",
  updater: "#A78BFA",
};

export interface DioramaLogoProps extends SVGProps<SVGSVGElement> {
  size?: number;
  variant?: "app-icon" | "symbol";
  app?: DioramaAppId;
  fill?: string;
}

export function DioramaLogo({
  size = 24,
  variant = "app-icon",
  app = "desktop",
  className = "",
  fill,
  style,
  ...props
}: DioramaLogoProps) {
  const brandColor = fill ?? (app ? DIORAMA_APP_COLORS[app] : "#3B82F6");
  const coreFill = variant === "symbol" ? "currentColor" : brandColor;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 1200 1200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{
        ...(coreFill !== "currentColor" ? { color: coreFill } : {}),
        ...style,
      }}
      aria-hidden="true"
      {...props}
    >
      <use href="/logos-sprite.svg#diorama-logo-symbol" width="1200" height="1200" />
    </svg>
  );
}

export default DioramaLogo;
