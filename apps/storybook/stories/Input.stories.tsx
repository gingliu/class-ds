import { type ComponentProps, useId } from "react"

import { Input, Label } from "@class-ds/ui"
import type { Meta, StoryObj } from "@storybook/react-vite"

import guideline from "../../../packages/ui/src/components/Input/Input.md?raw"
import { usage } from "./docs-page"
import { forced, forcedStates, Grid, Row, Stack } from "./helpers"

const types = [
  "text",
  "email",
  "password",
  "number",
  "search",
  "tel",
  "url",
  "date",
  "file",
] as const

const meta = {
  title: "Components/Input",
  component: Input,
  tags: ["autodocs"],
  // Guideline: packages/ui/src/components/Input/Input.md
  parameters: usage({ imports: ["Label", "Input"], guideline }),
  args: {
    type: "text",
    placeholder: "name@example.com",
    disabled: false,
    readOnly: false,
    "aria-label": "Email",
  },
  argTypes: {
    type: { control: "select", options: types },
    placeholder: { control: "text" },
    "aria-invalid": { control: "boolean" },
  },
  // Input is full width; give it the width a form field would have.
  decorators: [
    (Story) => (
      <div style={{ width: "20rem" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

/** Every prop is wired to a control. */
export const Playground: Story = {}

/** Native input types, each labelled with `Label`. */
export const Types: Story = {
  render: (args) => (
    <Stack direction="column" gap="1rem">
      {types.map((type) => (
        <LabelledInput key={type} {...args} type={type} label={type} />
      ))}
    </Stack>
  ),
}

const states = [
  { label: "placeholder", props: {} },
  { label: "filled", props: { defaultValue: "name@example.com" } },
  { label: "focus-visible", props: { className: forced.focusVisible } },
  { label: "disabled", props: { disabled: true } },
  { label: "read-only", props: { readOnly: true, defaultValue: "Read only" } },
  { label: "aria-invalid", props: { "aria-invalid": true } },
] as const

export const States: Story = {
  parameters: forcedStates,
  decorators: [
    (Story) => (
      <div style={{ width: "28rem" }}>
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <Grid columns={1}>
      {states.map((state) => (
        <Row key={state.label} label={state.label}>
          <div style={{ width: "20rem" }}>
            <Input {...args} {...state.props} />
          </div>
        </Row>
      ))}
    </Grid>
  ),
}

/**
 * A field as a form would build it: `Label` tied to the input with
 * `htmlFor`, a hint, and an error that `aria-describedby` announces.
 */
export const FormField: Story = {
  args: { "aria-label": undefined },
  render: (args) => (
    <Stack direction="column" gap="1.5rem">
      <Field {...args} label="Email" hint="We'll never share your email." />
      <Field
        {...args}
        label="Email"
        defaultValue="name@"
        aria-invalid
        error="Enter a complete email address."
      />
    </Stack>
  ),
}

function LabelledInput({
  label,
  ...props
}: ComponentProps<typeof Input> & { label: string }) {
  const id = useId()
  return (
    <Stack direction="column" gap="0.5rem">
      <Label htmlFor={id}>{label}</Label>
      <Input {...props} id={id} aria-label={undefined} />
    </Stack>
  )
}

function Field({
  label,
  hint,
  error,
  ...props
}: ComponentProps<typeof Input> & {
  label: string
  hint?: string
  error?: string
}) {
  const id = useId()
  const messageId = `${id}-message`
  return (
    <Stack direction="column" gap="0.5rem">
      <Label htmlFor={id}>{label}</Label>
      <Input {...props} id={id} aria-describedby={messageId} />
      <p
        id={messageId}
        style={{
          fontSize: "0.875rem",
          color: error ? "var(--destructive)" : "var(--muted-foreground)",
        }}
      >
        {error ?? hint}
      </p>
    </Stack>
  )
}
