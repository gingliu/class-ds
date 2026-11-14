# @class-ds/ui

React components for the class design system, built on shadcn/ui and Radix,
styled with CSS Modules and Tailwind CSS v4 tokens.

Not published yet. Publishing is planned for Week 4, and the package name is a
placeholder until then.

## Use it

Requires React 19.

Import the stylesheet once, at the root of your app:

```tsx
import "@class-ds/ui/styles.css"
```

Then import components from the package root and override with `className`:

```tsx
import { Button } from "@class-ds/ui"

export function SaveButton() {
  return (
    <Button variant="outline" size="sm" className="w-full">
      Save
    </Button>
  )
}
```

## What the stylesheet contains

`styles.css` holds the design tokens (light on `:root, .light`, dark on
`.dark`), base defaults (border and outline colours, `body` background and
text colour, `html` font) and every component's styles. It does not include a
CSS reset: use Tailwind's preflight or an equivalent.

Component styles sit in `@layer components`, so Tailwind utilities you pass in
`className` win without `!`.

## Dark mode and theme scopes

Add `class="dark"` to `<html>` for dark mode, for example with `next-themes`
and `attribute="class"`. A `.light` or `.dark` element forces that theme for
its subtree, whatever the page theme.

Portal content (`DialogContent`, `TooltipContent`) renders into
`document.body` by default. Pass `container` to render it inside a theme scope.

## Fonts

The package loads no fonts. Set `--font-sans` (body text), `--font-heading` and
`--font-mono` on `<html>`, for example with `next/font`'s `variable` option.

## Using the tokens in your own Tailwind CSS v4 markup

To use `bg-primary`, `rounded-lg`, `text-muted-foreground` or the scoped
`dark:` variant in your own components, import the theme mapping after
Tailwind:

```css
@import "tailwindcss";
@import "@class-ds/ui/theme.css";
@import "@class-ds/ui/styles.css";
```

## Browser support

Chrome and Edge 111, Safari 16.4 and Firefox 128 or newer, the same baseline
as Tailwind CSS v4.
