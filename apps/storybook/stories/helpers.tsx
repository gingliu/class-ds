import type { CSSProperties, ReactNode } from "react"

// Layout pieces for overview stories. Inline styles keep the canvas free of
// Tailwind utilities, which the preview stylesheet doesn't generate.

/** A label column followed by `columns` cells per row. */
export function Grid({
  columns,
  children,
}: {
  columns: number
  children: ReactNode
}) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `max-content repeat(${columns}, max-content)`,
        gap: "0.75rem 1rem",
        alignItems: "center",
      }}
    >
      {children}
    </div>
  )
}

/** Column headings for a Grid, after an empty corner cell. */
export function Header({ labels }: { labels: readonly string[] }) {
  return (
    <>
      <span />
      {labels.map((label) => (
        <Caption key={label}>{label}</Caption>
      ))}
    </>
  )
}

/** One Grid row: a caption, then its cells. */
export function Row({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) {
  return (
    <>
      <Caption>{label}</Caption>
      {children}
    </>
  )
}

export function Stack({
  gap = "0.75rem",
  direction = "row",
  style,
  children,
}: {
  gap?: string
  direction?: "row" | "column"
  style?: CSSProperties
  children: ReactNode
}) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: direction,
        flexWrap: direction === "row" ? "wrap" : undefined,
        alignItems: direction === "row" ? "center" : "stretch",
        gap,
        ...style,
      }}
    >
      {children}
    </div>
  )
}

export function Caption({ children }: { children: ReactNode }) {
  return (
    <span
      style={{
        color: "var(--muted-foreground)",
        fontFamily: "var(--font-mono)",
        fontSize: "0.75rem",
      }}
    >
      {children}
    </span>
  )
}

/**
 * Classes that storybook-addon-pseudo-states forces into hover, focus-visible
 * or active, so a States story renders them without a pointer or keyboard.
 * Put `forcedStates` in the story's `parameters`.
 */
export const forced = {
  hover: "pseudo-target-hover",
  focusVisible: "pseudo-target-focus-visible",
  active: "pseudo-target-active",
} as const

export const forcedStates = {
  pseudo: {
    hover: [`.${forced.hover}`],
    focusVisible: [`.${forced.focusVisible}`],
    active: [`.${forced.active}`],
  },
}

/** A bordered box in token colours, for showing a component's bounds. */
export const frame: CSSProperties = {
  border: "1px solid var(--border)",
  borderRadius: "calc(var(--radius) * 1.4)",
}
