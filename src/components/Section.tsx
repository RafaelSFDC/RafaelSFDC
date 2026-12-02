import * as React from "react"
import { cn } from "@/lib/utils"

export type SectionVariant = "default" | "muted" | "card" | "none"
export type SectionSpacing = "default" | "compact" | "tight" | "none"

const variantClasses: Record<SectionVariant, string> = {
  default: "bg-background",
  muted: "bg-surface-container-lowest border-y border-white/[0.07]",
  card: "bg-card/80 border-y border-white/[0.08]",
  none: "",
}

const spacingClasses: Record<SectionSpacing, string> = {
  default: "py-16 md:py-24",
  compact: "py-12 md:py-16",
  tight: "py-8 md:py-12",
  none: "py-0",
}

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  /**
   * ID da seção para âncoras e navegação na página (ex: "projetos", "trabalhos").
   */
  id?: string

  /**
   * Variante visual de fundo e borda da seção.
   */
  variant?: SectionVariant

  /**
   * Espaçamento vertical interno da seção.
   */
  spacing?: SectionSpacing

  /**
   * Conteúdo principal da seção.
   */
  children: React.ReactNode

  /**
   * Cabeçalho opcional (ex: `<SectionHeader ... />`).
   */
  header?: React.ReactNode

  /**
   * Classes extras aplicadas à tag `<section>` externa (ex: cores de fundo, bordas, gaps verticais adicionais).
   */
  className?: string

  /**
   * Classes extras aplicadas ao container interno centralizado (`max-w-container-max`).
   */
  containerClassName?: string

  /**
   * Se true, desativa o container com largura máxima e padding horizontal padrão.
   */
  fluid?: boolean
}

export const Section = React.forwardRef<HTMLElement, SectionProps>(
  (
    {
      id,
      variant = "default",
      spacing = "default",
      children,
      header,
      className,
      containerClassName,
      fluid = false,
      ...props
    },
    ref
  ) => {
    return (
      <section
        id={id}
        ref={ref}
        className={cn(
          "w-full",
          variantClasses[variant],
          spacingClasses[spacing],
          className
        )}
        {...props}
      >
        {fluid ? (
          <>
            {header}
            {children}
          </>
        ) : (
          <div
            className={cn(
              "max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop flex flex-col",
              containerClassName
            )}
          >
            {header}
            {children}
          </div>
        )}
      </section>
    )
  }
)

Section.displayName = "Section"

export default Section
