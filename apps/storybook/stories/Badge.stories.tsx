import { Badge, type BadgeVariant } from "@class-ds/ui"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { ArrowUpRight, BadgeCheck } from "lucide-react"

import guideline from "../../../packages/ui/src/components/Badge/Badge.md?raw"
import { usage } from "./docs-page"
import { forced, forcedStates, Grid, Header, Row, Stack } from "./helpers"

// Fails type-checking when Badge's variants change (see Button.stories.tsx).
const variants = Object.keys({
  default: true,
  secondary: true,
  destructive: true,
  outline: true,
  ghost: true,
  link: true,
} satisfies Record<BadgeVariant, true>) as BadgeVariant[]

const meta = {
  title: "Components/Badge",
  component: Badge,
  tags: ["autodocs"],
  // Guideline: packages/ui/src/components/Badge/Badge.md
  parameters: usage({ imports: ["Badge"], guideline }),
  args: {
    children: "Badge",
    variant: "default",
  },
  argTypes: {
    variant: { control: "select", options: variants },
    children: { control: "text" },
    // Needs a single element child, so it gets its own story instead.
    asChild: { control: false },
  },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

/** Every prop is wired to a control. */
export const Playground: Story = {}

export const Variants: Story = {
  render: (args) => (
    <Stack>
      {variants.map((variant) => (
        <Badge key={variant} {...args} variant={variant}>
          {variant}
        </Badge>
      ))}
    </Stack>
  ),
}

/**
 * Icons render at 12px. One marked `data-icon="inline-start"` or
 * `"inline-end"` tightens the padding on its side.
 */
export const WithIcon: Story = {
  render: (args) => (
    <Grid columns={2}>
      <Header labels={["inline-start", "inline-end"]} />
      {variants.map((variant) => (
        <Row key={variant} label={variant}>
          <Badge {...args} variant={variant}>
            <BadgeCheck data-icon="inline-start" />
            Verified
          </Badge>
          <Badge {...args} variant={variant}>
            Docs
            <ArrowUpRight data-icon="inline-end" />
          </Badge>
        </Row>
      ))}
    </Grid>
  ),
}

const states = [
  { label: "rest", props: {} },
  { label: "hover", props: { className: forced.hover } },
  { label: "focus-visible", props: { className: forced.focusVisible } },
  { label: "aria-invalid", props: { "aria-invalid": true } },
] as const

/**
 * Badges rendered as links with `asChild`. Hover styles apply only to link
 * badges (except `ghost` and `link`, which react to any hover), and only a
 * focusable badge shows the focus ring.
 */
export const States: Story = {
  parameters: forcedStates,
  render: (args) => (
    <Grid columns={states.length}>
      <Header labels={states.map((state) => state.label)} />
      {variants.map((variant) => (
        <Row key={variant} label={variant}>
          {states.map((state) => (
            <Badge
              key={state.label}
              {...args}
              {...state.props}
              variant={variant}
              asChild
            >
              <a href="#badge">Badge</a>
            </Badge>
          ))}
        </Row>
      ))}
    </Grid>
  ),
}
