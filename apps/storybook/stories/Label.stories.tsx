import { type ComponentProps, useId } from "react"

import { Input, Label } from "@class-ds/ui"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { Mail } from "lucide-react"

import guideline from "../../../packages/ui/src/components/Label/Label.md?raw"
import { usage } from "./docs-page"
import { Caption, Stack } from "./helpers"

const meta = {
  title: "Components/Label",
  component: Label,
  tags: ["autodocs"],
  // Guideline: packages/ui/src/components/Label/Label.md
  parameters: usage({ imports: ["Label"], guideline }),
  args: {
    children: "Email address",
  },
  argTypes: {
    children: { control: "text" },
  },
} satisfies Meta<typeof Label>

export default meta
type Story = StoryObj<typeof meta>

/** A label tied to an input with `htmlFor`; clicking it focuses the input. */
export const Playground: Story = {
  render: (args) => <LabelledInput {...args} />,
}

function LabelledInput(props: ComponentProps<typeof Label>) {
  const id = useId()
  return (
    <Stack direction="column" gap="0.5rem" style={{ width: "20rem" }}>
      <Label {...props} htmlFor={id} />
      <Input id={id} type="email" placeholder="name@example.com" />
    </Stack>
  )
}

/** Label is a flex row, so icons and controls sit beside the text. */
export const WithIcon: Story = {
  render: (args) => (
    <Label {...args}>
      <Mail size={16} aria-hidden />
      {args.children}
    </Label>
  ),
}

/**
 * Two ways Label dims for a disabled control: it follows a `.peer` sibling
 * that is `:disabled`, or sits inside a `.group` with `data-disabled="true"`.
 * Both class names are global, not CSS Module classes.
 */
export const Disabled: Story = {
  render: () => (
    <Stack direction="column" gap="1.5rem">
      <PeerCheckbox label="Enabled peer" />
      <PeerCheckbox label="Disabled peer" disabled />
      <GroupField label="Disabled group" />
    </Stack>
  ),
}

function PeerCheckbox({
  label,
  disabled,
}: {
  label: string
  disabled?: boolean
}) {
  const id = useId()
  return (
    <Stack gap="0.5rem">
      <input id={id} type="checkbox" className="peer" disabled={disabled} />
      <Label htmlFor={id}>{label}</Label>
      <Caption>{disabled ? ".peer:disabled ~ label" : ".peer ~ label"}</Caption>
    </Stack>
  )
}

function GroupField({ label }: { label: string }) {
  const id = useId()
  return (
    <div className="group" data-disabled="true" style={{ width: "20rem" }}>
      <Stack direction="column" gap="0.5rem">
        <Label htmlFor={id}>{label}</Label>
        <Input id={id} disabled placeholder="name@example.com" />
        <Caption>.group[data-disabled=true] label</Caption>
      </Stack>
    </div>
  )
}
