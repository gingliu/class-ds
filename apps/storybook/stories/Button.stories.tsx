import { Button, type ButtonSize, type ButtonVariant } from "@class-ds/ui"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { ArrowRight, Plus, Trash2 } from "lucide-react"
import { fn } from "storybook/test"

import guideline from "../../../packages/ui/src/components/Button/Button.md?raw"
import { usage } from "./docs-page"
import { forced, forcedStates, Grid, Header, Row, Stack } from "./helpers"

// `satisfies Record<…>` makes these lists fail type-checking when a variant or
// size is added to or removed from Button, so the stories can't drift.
const variants = Object.keys({
  default: true,
  outline: true,
  secondary: true,
  ghost: true,
  destructive: true,
  link: true,
} satisfies Record<ButtonVariant, true>) as ButtonVariant[]

const sizeKinds = {
  xs: "text",
  sm: "text",
  default: "text",
  lg: "text",
  "icon-xs": "icon",
  "icon-sm": "icon",
  icon: "icon",
  "icon-lg": "icon",
} satisfies Record<ButtonSize, "text" | "icon">

const sizes = Object.keys(sizeKinds) as ButtonSize[]
const textSizes = sizes.filter((size) => sizeKinds[size] === "text")
const iconSizes = sizes.filter((size) => sizeKinds[size] === "icon")

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  // Guideline: packages/ui/src/components/Button/Button.md
  parameters: usage({ imports: ["Button"], guideline }),
  args: {
    children: "Button",
    variant: "default",
    size: "default",
    disabled: false,
    onClick: fn(),
  },
  argTypes: {
    variant: { control: "select", options: variants },
    size: { control: "select", options: sizes },
    children: { control: "text" },
    // Needs a single element child, so it gets its own story instead.
    asChild: { control: false },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

/** Every prop is wired to a control: change variant, size and state here. */
export const Playground: Story = {}

export const Variants: Story = {
  render: (args) => (
    <Stack>
      {variants.map((variant) => (
        <Button key={variant} {...args} variant={variant}>
          {variant}
        </Button>
      ))}
    </Stack>
  ),
}

/** Text sizes in every variant, then the square icon-only sizes. */
export const Sizes: Story = {
  render: (args) => (
    <Grid columns={textSizes.length}>
      <Header labels={textSizes} />
      {variants.map((variant) => (
        <Row key={variant} label={variant}>
          {textSizes.map((size) => (
            <Button key={size} {...args} variant={variant} size={size}>
              Button
            </Button>
          ))}
        </Row>
      ))}
      <Header labels={iconSizes} />
      {variants.map((variant) => (
        <Row key={variant} label={variant}>
          {iconSizes.map((size) => (
            <Button
              key={size}
              {...args}
              variant={variant}
              size={size}
              aria-label="Add"
            >
              <Plus />
            </Button>
          ))}
        </Row>
      ))}
    </Grid>
  ),
}

/**
 * An icon marked `data-icon="inline-start"` or `"inline-end"` tightens the
 * padding on its side of the label.
 */
export const WithIcon: Story = {
  render: (args) => (
    <Grid columns={textSizes.length}>
      <Header labels={textSizes} />
      <Row label="inline-start">
        {textSizes.map((size) => (
          <Button key={size} {...args} size={size}>
            <Plus data-icon="inline-start" />
            Add item
          </Button>
        ))}
      </Row>
      <Row label="inline-end">
        {textSizes.map((size) => (
          <Button key={size} {...args} size={size}>
            Continue
            <ArrowRight data-icon="inline-end" />
          </Button>
        ))}
      </Row>
      <Row label="destructive">
        {textSizes.map((size) => (
          <Button key={size} {...args} variant="destructive" size={size}>
            <Trash2 data-icon="inline-start" />
            Delete
          </Button>
        ))}
      </Row>
    </Grid>
  ),
}

const states = [
  { label: "rest", props: {} },
  { label: "hover", props: { className: forced.hover } },
  { label: "focus-visible", props: { className: forced.focusVisible } },
  { label: "active", props: { className: forced.active } },
  { label: "disabled", props: { disabled: true } },
  { label: "aria-invalid", props: { "aria-invalid": true } },
  { label: "aria-expanded", props: { "aria-expanded": true } },
] as const

/** Every variant in every interactive state. */
export const States: Story = {
  parameters: forcedStates,
  render: (args) => (
    <Grid columns={states.length}>
      <Header labels={states.map((state) => state.label)} />
      {variants.map((variant) => (
        <Row key={variant} label={variant}>
          {states.map((state) => (
            <Button
              key={state.label}
              {...args}
              {...state.props}
              variant={variant}
            >
              Button
            </Button>
          ))}
        </Row>
      ))}
    </Grid>
  ),
}

/** `asChild` passes the button styles to its single child, here a link. */
export const AsChild: Story = {
  render: (args) => (
    <Stack>
      <Button {...args} asChild>
        <a href="#as-child">Link as default</a>
      </Button>
      <Button {...args} variant="outline" asChild>
        <a href="#as-child">Link as outline</a>
      </Button>
    </Stack>
  ),
}
