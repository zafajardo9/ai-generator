import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

// DESIGN.md Part I §9.1: 48px website buttons, 4px radius, sentence-case labels.
const buttonVariants = cva(
  "group/button inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-sm border border-transparent font-semibold whitespace-nowrap transition-[background-color,border-color,color,scale] duration-[var(--fp-dur-fast)] ease-fp outline-none select-none active:not-aria-[haspopup]:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
  {
    variants: {
      variant: {
        // Salakot Red: the one main action per view on the website.
        default: "bg-primary text-primary-foreground hover:bg-[color-mix(in_oklch,var(--primary),var(--fp-ink)_12%)]",
        // White with a 1.5px Deep Blue border.
        secondary:
          "border-[1.5px] border-fp-blue-deep bg-secondary text-secondary-foreground hover:bg-accent",
        // Tertiary / text action.
        link: "min-h-11 px-0 text-fp-blue-deep underline-offset-[0.2em] hover:underline",
        // Primary action on Flag Navy bands: Sun Yellow with ink text.
        onDark: "bg-fp-yellow text-fp-ink hover:bg-[color-mix(in_oklch,var(--fp-yellow),var(--fp-surface)_25%)]",
        destructive: "bg-destructive text-primary-foreground hover:bg-[color-mix(in_oklch,var(--destructive),var(--fp-ink)_12%)]",
        ghost: "text-foreground hover:bg-muted",
      },
      size: {
        default: "h-12 px-6 type-body",
        sm: "h-11 px-4 type-small",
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
