import type { SVGProps } from "react"

export type EdgekitModuleId = "platform" | "auth" | "storage" | "queue" | "events"

export const EDGEKIT_MODULE_COLORS: Record<EdgekitModuleId, string> = {
  platform: "#F38020",
  auth: "#818CF8",
  storage: "#10B981",
  queue: "#EC4899",
  events: "#0EA5E9",
}

export interface EdgekitLogoProps extends SVGProps<SVGSVGElement> {
  size?: number
  variant?: "app-icon" | "symbol"
  module?: EdgekitModuleId
  fill?: string
}

export function EdgekitLogo({
  size = 24,
  variant = "app-icon",
  module = "platform",
  className = "",
  fill,
  style,
  ...props
}: EdgekitLogoProps) {
  const brandColor =
    fill ?? (module ? EDGEKIT_MODULE_COLORS[module] : "#F38020")
  const coreFill = variant === "symbol" ? "currentColor" : brandColor

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 540 540"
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
      <use href="/logos-sprite.svg#edgekit-logo-symbol" width="540" height="540" />
    </svg>
  )
}

export default EdgekitLogo
