# @gingliu/ui

React components for the class design system, built on shadcn/ui and Radix,
styled with CSS Modules and Tailwind CSS v4 tokens. Light and dark themes,
no Tailwind setup needed to use them.

## Install

```bash
npm install @gingliu/ui
```

Needs React 19 and React DOM 19 (peer dependencies).

## Set up the stylesheet

Import the stylesheet once, at the root of your app (for example in Next.js
`app/layout.tsx`):

```tsx
import "@gingliu/ui/styles.css"
```

It holds the design tokens, a few base defaults (border and outline colours,
`body` background and text colour, `html` font) and every component's styles.
Component styles sit in `@layer components`, so Tailwind utilities you pass in
`className` win without `!`.

Two things it leaves to your app:

- **A CSS reset.** Use Tailwind's preflight or an equivalent. Without one,
  form fields keep the browser's own font and text colour.
- **Fonts.** Set `--font-sans` (body text) and `--font-heading` (dialog
  titles) on `<html>`, for example with `next/font`'s `variable` option:

  ```css
  :root {
    --font-sans: "Geist", ui-sans-serif, system-ui, sans-serif;
    --font-heading: "Geist Mono", ui-monospace, monospace;
  }
  ```

### Using the tokens in your own Tailwind CSS v4 markup

To use `bg-primary`, `text-muted-foreground`, `rounded-lg` or the scoped
`dark:` variant in your own components, import the theme mapping after
Tailwind:

```css
@import "tailwindcss";
@import "@gingliu/ui/theme.css";
@import "@gingliu/ui/styles.css";
```

## Example

```tsx
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Input,
  Label,
} from "@gingliu/ui"

export function EditProfile() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Edit profile</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>
            Change your name and email, then save.
          </DialogDescription>
        </DialogHeader>
        <div style={{ display: "grid", gap: "0.5rem" }}>
          <Label htmlFor="name">Name</Label>
          <Input id="name" autoComplete="name" />
        </div>
        <div style={{ display: "grid", gap: "0.5rem" }}>
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" autoComplete="email" />
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button>Save changes</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
```

Every styled part takes a `className`, so you can adjust it with your own
classes.
Interactive components already carry `"use client"`, so you can render them
from React Server Components.

## Dark mode and theme scopes

Add `class="dark"` to `<html>` for dark mode, for example with `next-themes`
and `attribute="class"`. A `.light` or `.dark` element forces that theme for
its subtree, whatever the page theme.

Dialogs and tooltips render at the end of `<body>` by default. Pass
`container` to `DialogContent` or `TooltipContent` to render them inside a
theme scope.

## Components

Each component has a usage guideline: when to use it, when not to, its
props, variants, states and tokens. The guidelines ship with the package in
`node_modules/@gingliu/ui/dist/docs/`, and are on GitHub:

| Component  | Import                                                                                                                                                                    | Guideline                                                                                                          |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Badge      | `Badge`                                                                                                                                                                   | [Badge.md](https://github.com/gingliu/class-ds/blob/main/packages/ui/src/components/Badge/Badge.md)                |
| Button     | `Button`                                                                                                                                                                  | [Button.md](https://github.com/gingliu/class-ds/blob/main/packages/ui/src/components/Button/Button.md)             |
| Dialog     | `Dialog`, `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogFooter`, `DialogClose` (advanced: `DialogOverlay`, `DialogPortal`) | [Dialog.md](https://github.com/gingliu/class-ds/blob/main/packages/ui/src/components/Dialog/Dialog.md)             |
| Input      | `Input`                                                                                                                                                                   | [Input.md](https://github.com/gingliu/class-ds/blob/main/packages/ui/src/components/Input/Input.md)                |
| Label      | `Label`                                                                                                                                                                   | [Label.md](https://github.com/gingliu/class-ds/blob/main/packages/ui/src/components/Label/Label.md)                |
| ScrollArea | `ScrollArea`, `ScrollBar`                                                                                                                                                 | [ScrollArea.md](https://github.com/gingliu/class-ds/blob/main/packages/ui/src/components/ScrollArea/ScrollArea.md) |
| Table      | `Table`, `TableCaption`, `TableHeader`, `TableBody`, `TableFooter`, `TableRow`, `TableHead`, `TableCell`                                                                  | [Table.md](https://github.com/gingliu/class-ds/blob/main/packages/ui/src/components/Table/Table.md)                |
| Tooltip    | `TooltipProvider`, `Tooltip`, `TooltipTrigger`, `TooltipContent`                                                                                                          | [Tooltip.md](https://github.com/gingliu/class-ds/blob/main/packages/ui/src/components/Tooltip/Tooltip.md)          |

Types for props and variants are exported too, for example `ButtonProps`,
`ButtonVariant` and `ButtonSize`.

## Browser support

Chrome and Edge 111, Safari 16.4 and Firefox 128 or newer, the same baseline
as Tailwind CSS v4.

## License

MIT
