import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
const buttonVariants = cva(
  "group/button ui-btn",
  {
    variants: {
      variant: {
        default: "ui-btn-default",
        desktop: "bg-desktop text-desktop-foreground hover:bg-desktop/90",
        driver: "bg-driver text-driver-foreground hover:bg-driver/90",
        update: "bg-update text-update-foreground hover:bg-update/90",
        library: "bg-library text-library-foreground hover:bg-library/90",
        care: "bg-care text-care-foreground hover:bg-care/90",
        outline: "ui-btn-outline",
        secondary: "ui-btn-secondary",
        ghost: "ui-btn-ghost",
        destructive: "ui-btn-destructive",
        link: "ui-btn-link",
      },
      size: {
        default: "ui-btn-size-default",
        xs: "ui-btn-size-xs",
        sm: "ui-btn-size-sm",
        lg: "ui-btn-size-lg",
        xl: "ui-btn-size-xl",
        icon: "ui-btn-size-icon",
        "icon-xs": "ui-btn-size-icon-xs",
        "icon-sm": "ui-btn-size-icon-sm",
        "icon-lg": "ui-btn-size-icon-lg",
        "icon-xl": "ui-btn-size-icon-xl",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
