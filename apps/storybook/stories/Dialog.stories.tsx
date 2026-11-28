import { useId } from "react"

import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  type DialogContentProps,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Input,
  Label,
} from "@class-ds/ui"
import type { Meta, StoryObj } from "@storybook/react-vite"

import guideline from "../../../packages/ui/src/components/Dialog/Dialog.md?raw"
import { usage } from "./docs-page"
import { Stack } from "./helpers"

const meta = {
  title: "Components/Dialog",
  component: DialogContent,
  subcomponents: {
    Dialog,
    DialogTrigger,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
    DialogClose,
  },
  tags: ["autodocs"],
  // Guideline: packages/ui/src/components/Dialog/Dialog.md
  parameters: usage({
    imports: [
      "Dialog",
      "DialogTrigger",
      "DialogContent",
      "DialogHeader",
      "DialogTitle",
      "DialogDescription",
      "DialogFooter",
      "DialogClose",
    ],
    guideline,
  }),
  args: {
    showCloseButton: true,
  },
  argTypes: {
    container: { control: false },
    children: { control: false },
  },
} satisfies Meta<typeof DialogContent>

export default meta
type Story = StoryObj<typeof meta>

/** Click the trigger to open; Escape, the overlay or the X button close it. */
export const Playground: Story = {
  render: (args) => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Edit profile</Button>
      </DialogTrigger>
      <ProfileContent {...args} />
    </Dialog>
  ),
}

/**
 * Open on load, so the canvas and the a11y panel show the dialog itself.
 * Left out of the docs page, where an open modal would cover it.
 */
export const Open: Story = {
  tags: ["!autodocs"],
  render: (args) => (
    <Dialog defaultOpen>
      <DialogTrigger asChild>
        <Button variant="outline">Edit profile</Button>
      </DialogTrigger>
      <ProfileContent {...args} />
    </Dialog>
  ),
}

/**
 * A confirmation with no corner X: `showCloseButton={false}` on the content,
 * and `DialogFooter showCloseButton` appends an outline Close button.
 */
export const Confirm: Story = {
  tags: ["!autodocs"],
  args: { showCloseButton: false },
  render: (args) => (
    <Dialog defaultOpen>
      <DialogTrigger asChild>
        <Button variant="destructive">Delete project</Button>
      </DialogTrigger>
      <DialogContent {...args}>
        <DialogHeader>
          <DialogTitle>Delete this project?</DialogTitle>
          <DialogDescription>
            This removes the project and its files for everyone. You can't undo
            it.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter showCloseButton>
          <DialogClose asChild>
            <Button variant="destructive">Delete</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
}

function ProfileContent(props: DialogContentProps) {
  const nameId = useId()
  const emailId = useId()
  return (
    <DialogContent {...props}>
      <DialogHeader>
        <DialogTitle>Edit profile</DialogTitle>
        <DialogDescription>
          Change your name and email, then save.
        </DialogDescription>
      </DialogHeader>
      <Stack direction="column" gap="1rem">
        <Stack direction="column" gap="0.5rem">
          <Label htmlFor={nameId}>Name</Label>
          <Input id={nameId} defaultValue="Alex Morgan" />
        </Stack>
        <Stack direction="column" gap="0.5rem">
          <Label htmlFor={emailId}>Email</Label>
          <Input id={emailId} type="email" defaultValue="alex@example.com" />
        </Stack>
      </Stack>
      <DialogFooter>
        <DialogClose asChild>
          <Button variant="outline">Cancel</Button>
        </DialogClose>
        <DialogClose asChild>
          <Button>Save changes</Button>
        </DialogClose>
      </DialogFooter>
    </DialogContent>
  )
}
