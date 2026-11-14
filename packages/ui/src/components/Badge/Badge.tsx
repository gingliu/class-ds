import * as React from "react"
import { cn } from "cn"
import { Slot } from "radix-ui"

import styles from "./Badge.module.css"

export type BadgeVariant =
  "default" | "secondary" | "destructive" | "outline" | "ghost" | "link"

export type BadgeProps = React.ComponentProps<"span"> & {
  /** Visual style. Styled in Badge.module.css via `data-variant`. */
  variant?: BadgeVariant
  /** Render the single child element (e.g. a link) instead of a `<span>`. */
  asChild?: boolean
}

function Badge({
  className,
  variant = "default",
  asChild = false,
  ...props
}: BadgeProps) {
  const Comp = asChild ? Slot.Root : "span"

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(styles.root, className)}
      {...props}
    />
  )
}

export { Badge }
