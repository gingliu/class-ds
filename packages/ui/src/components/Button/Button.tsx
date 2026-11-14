import * as React from "react"
import { cn } from "cn"
import { Slot } from "radix-ui"

import styles from "./Button.module.css"

export type ButtonVariant =
  "default" | "outline" | "secondary" | "ghost" | "destructive" | "link"

export type ButtonSize =
  "default" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg"

export type ButtonProps = React.ComponentProps<"button"> & {
  /** Visual style. Styled in Button.module.css via `data-variant`. */
  variant?: ButtonVariant
  /** Height and padding; `icon*` sizes are square. Styled via `data-size`. */
  size?: ButtonSize
  /** Render the single child element instead of a `<button>`. */
  asChild?: boolean
}

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(styles.root, className)}
      {...props}
    />
  )
}

export { Button }
