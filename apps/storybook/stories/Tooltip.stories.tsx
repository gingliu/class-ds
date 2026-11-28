import {
  Button,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@class-ds/ui"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { Bold, Italic, Underline } from "lucide-react"

import guideline from "../../../packages/ui/src/components/Tooltip/Tooltip.md?raw"
import { usage } from "./docs-page"
import { Grid, Header, Stack } from "./helpers"

const sides = ["top", "right", "bottom", "left"] as const
const aligns = ["start", "center", "end"] as const

const meta = {
  title: "Components/Tooltip",
  component: TooltipContent,
  subcomponents: { Tooltip, TooltipTrigger, TooltipProvider },
  tags: ["autodocs"],
  // Guideline: packages/ui/src/components/Tooltip/Tooltip.md
  parameters: usage({
    imports: ["TooltipProvider", "Tooltip", "TooltipTrigger", "TooltipContent"],
    guideline,
  }),
  args: {
    children: "Add to library",
    side: "top",
    align: "center",
    sideOffset: 0,
  },
  argTypes: {
    side: { control: "inline-radio", options: sides },
    align: { control: "inline-radio", options: aligns },
    sideOffset: { control: { type: "number", min: 0, max: 24 } },
    children: { control: "text" },
    container: { control: false },
  },
  // Tooltips need a provider; apps put one near the root.
  decorators: [
    (Story) => (
      <TooltipProvider>
        <div style={{ padding: "4rem" }}>
          <Story />
        </div>
      </TooltipProvider>
    ),
  ],
} satisfies Meta<typeof TooltipContent>

export default meta
type Story = StoryObj<typeof meta>

/** Open on load; hover or focus the trigger to toggle it. */
export const Playground: Story = {
  render: (args) => (
    <Tooltip defaultOpen>
      <TooltipTrigger asChild>
        <Button variant="outline">Hover me</Button>
      </TooltipTrigger>
      <TooltipContent {...args} />
    </Tooltip>
  ),
}

/** Every side, held open. Left out of the docs page, where they'd overlap. */
export const Sides: Story = {
  tags: ["!autodocs"],
  render: (args) => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, max-content)",
        gap: "5rem 9rem",
      }}
    >
      {sides.map((side) => (
        <Tooltip key={side} open>
          <TooltipTrigger asChild>
            <Button variant="outline">{side}</Button>
          </TooltipTrigger>
          <TooltipContent {...args} side={side}>
            Tooltip on {side}
          </TooltipContent>
        </Tooltip>
      ))}
    </div>
  ),
}

/** Each alignment along the bottom edge, held open. */
export const Alignment: Story = {
  tags: ["!autodocs"],
  args: { side: "bottom" },
  render: (args) => (
    <Grid columns={aligns.length}>
      <Header labels={aligns} />
      <span />
      {aligns.map((align) => (
        <Tooltip key={align} open>
          <TooltipTrigger asChild>
            <Button variant="outline" style={{ width: "10rem" }}>
              align {align}
            </Button>
          </TooltipTrigger>
          <TooltipContent {...args} align={align}>
            Aligned {align}
          </TooltipContent>
        </Tooltip>
      ))}
    </Grid>
  ),
}

/** The common use: naming icon-only buttons in a toolbar. */
export const IconToolbar: Story = {
  render: (args) => (
    <Stack gap="0.25rem">
      {[
        { label: "Bold", Icon: Bold },
        { label: "Italic", Icon: Italic },
        { label: "Underline", Icon: Underline },
      ].map(({ label, Icon }) => (
        <Tooltip key={label}>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon" aria-label={label}>
              <Icon />
            </Button>
          </TooltipTrigger>
          <TooltipContent {...args}>{label}</TooltipContent>
        </Tooltip>
      ))}
    </Stack>
  ),
}
