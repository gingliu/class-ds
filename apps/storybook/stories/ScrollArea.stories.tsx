import { ScrollArea, ScrollBar } from "@class-ds/ui"
import type { Meta, StoryObj } from "@storybook/react-vite"

import guideline from "../../../packages/ui/src/components/ScrollArea/ScrollArea.md?raw"
import { usage } from "./docs-page"
import { frame } from "./helpers"

const tags = Array.from({ length: 40 }, (_, i) => `v1.2.0-beta.${40 - i}`)
const swatches = Array.from({ length: 12 }, (_, i) => `Swatch ${i + 1}`)

const meta = {
  title: "Components/ScrollArea",
  component: ScrollArea,
  subcomponents: { ScrollBar },
  tags: ["autodocs"],
  // Guideline: packages/ui/src/components/ScrollArea/ScrollArea.md
  parameters: usage({ imports: ["ScrollArea", "ScrollBar"], guideline }),
  args: {
    type: "hover",
  },
  argTypes: {
    type: {
      control: "inline-radio",
      options: ["auto", "always", "scroll", "hover"],
      description: "When the scrollbars show (Radix ScrollArea).",
    },
    children: { control: false },
  },
} satisfies Meta<typeof ScrollArea>

export default meta
type Story = StoryObj<typeof meta>

/**
 * A fixed-height list. The default `type="hover"` shows the scrollbar only
 * while the pointer is over the area; switch `type` to compare.
 */
export const Playground: Story = {
  render: (args) => (
    <ScrollArea {...args} style={{ ...frame, height: "18rem", width: "12rem" }}>
      <TagList />
    </ScrollArea>
  ),
}

/** `type="always"` keeps the vertical scrollbar visible. */
export const Vertical: Story = {
  args: { type: "always" },
  render: (args) => (
    <ScrollArea {...args} style={{ ...frame, height: "18rem", width: "12rem" }}>
      <TagList />
    </ScrollArea>
  ),
}

/** Add `<ScrollBar orientation="horizontal" />` for sideways scrolling. */
export const Horizontal: Story = {
  args: { type: "always" },
  render: (args) => (
    <ScrollArea {...args} style={{ ...frame, width: "24rem" }}>
      <div style={{ display: "flex", gap: "1rem", padding: "1rem" }}>
        {swatches.map((swatch) => (
          <figure key={swatch} style={{ flexShrink: 0 }}>
            <div
              style={{
                width: "8rem",
                height: "6rem",
                borderRadius: "calc(var(--radius) * 1.4)",
                background: "var(--muted)",
              }}
            />
            <figcaption
              style={{
                marginTop: "0.5rem",
                fontSize: "0.75rem",
                color: "var(--muted-foreground)",
              }}
            >
              {swatch}
            </figcaption>
          </figure>
        ))}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  ),
}

function TagList() {
  return (
    <div style={{ padding: "1rem" }}>
      <h4
        style={{
          marginBottom: "1rem",
          fontSize: "0.875rem",
          fontWeight: 500,
          lineHeight: 1,
        }}
      >
        Tags
      </h4>
      {tags.map((tag) => (
        <div
          key={tag}
          style={{
            fontSize: "0.875rem",
            padding: "0.5rem 0",
            borderBottom: "1px solid var(--border)",
          }}
        >
          {tag}
        </div>
      ))}
    </div>
  )
}
