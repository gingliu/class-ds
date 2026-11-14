## Project purpose

`@class-ds/ui` (`packages/ui`) is a React design-system library meant for
npm. Its components and tokens were copied on 2026-11-14 from the prototyping
app in the sibling folder `../class-advanced-w1`. From that point this repo
is the source of truth. The app keeps its own copy and nothing syncs the two,
so change components here.

- Publishing is planned for Week 4. Until then `packages/ui` keeps
  `"private": true` and version `0.0.0`. Leave `npm publish`, `npm login`
  and version bumps to the user.
- `@class-ds/ui` is a placeholder name; before publishing it becomes a scope
  the user owns on npm.
- `apps/` is reserved for Storybook, which comes next.

## Commands

Run from the repo root; scripts fan out to the workspaces.

- **Done gate:** `npm run typecheck`, `npm run lint`, `npm run build` and
  `npm pack --dry-run -w @class-ds/ui` all pass, and the tarball lists only
  `dist/`, `README.md` and `package.json`. There is no test runner and no
  visual check until Storybook exists.
- `npm run format` covers `.ts`, `.tsx`, `.css`, `.json` and `.md`.

## Build (`packages/ui/vite.config.ts`)

Vite 8 library mode. These choices are easy to break:

- **One stylesheet.** All CSS Modules are bundled into `dist/styles.css`
  (`cssCodeSplit: false`). The JS output imports no CSS; consumers import
  `@class-ds/ui/styles.css` themselves.
- **`src/index.ts` holds exports only.** The `prepend-global-styles` plugin
  adds `src/styles/index.css` at build time, so the layer order and tokens
  open the stylesheet. A CSS import in `index.ts` would leak into
  `dist/index.d.ts`.
- **`"use client"` survives** through `preserveModules` plus
  `rollup-preserve-directives`: one output file per source file. Keep both,
  and put the directive at the top of any new component that uses hooks,
  context or Radix interactivity.
- **Dependencies:** everything in `dependencies` and `peerDependencies` stays
  external. React and react-dom are peers. Runtime imports go in
  `dependencies`. Tailwind, `tw-animate-css` and `shadcn` are compiled into
  the CSS, so they stay in `devDependencies`.

## Styles (`packages/ui/src/styles/`)

| File            | Shipped as                 | Role                                                                          |
| --------------- | -------------------------- | ----------------------------------------------------------------------------- |
| `tokens.css`    | inside `styles.css`        | OKLCH variables: light on `:root, .light`, dark on `.dark`                    |
| `theme.css`     | `theme.css` (copied as-is) | `@theme inline` mapping and the scoped `dark` variant, for Tailwind consumers |
| `reference.css` | not shipped                | what every module's `@reference` points at                                    |
| `index.css`     | top of `styles.css`        | layer order, tokens, base defaults, markup utilities                          |

- A new token goes in both blocks of `tokens.css` and in `theme.css`.
- `reference.css` imports Tailwind with `theme(inline)`, so compiled modules
  carry literal values (`1.25rem`, not `var(--spacing)`) and need no Tailwind
  theme variables at runtime. The one exception is `--spacing`, which
  `index.css` defines because `tw-animate-css` slide utilities read it.
- Nothing scans the TSX. A Tailwind class used directly in markup (today only
  `sr-only`) must be listed in `@source inline(...)` in `index.css`.
- Themes are **scoped**: a `.light` or `.dark` subtree forces that theme, and
  the `dark` variant is `&:is(.dark *):not(:where(.dark .light *))`. Keep the
  full token set in both blocks and keep the variant identical in `theme.css`
  and in every module header that redeclares it.
- `--status-good|warning|critical` are fills for meters and indicators,
  always paired with an icon and a label. Text uses the regular foreground
  tokens.

## Component conventions (follow when adding or customizing components)

`Button` and `Badge` are the reference components.

- One PascalCase folder per component:
  `src/components/Button/{Button.tsx, Button.module.css, index.ts}`.
  `index.ts` is `export * from "./Button"`. Add every new component to
  `src/index.ts`. Inside the package, import sibling components by relative
  folder (`../Button`); there is no `@/` alias.
- **Markup in TSX, styling in the CSS Module.** The TSX carries no Tailwind
  classes (screen-reader text keeps `sr-only`). Each part gets
  `className={cn(styles.<part>, className)}`, with `cn` imported from the
  `cn` package, so a consumer's `className` is the override hook. Name module
  classes after the part (`.root`, `.content`, `.header`), not after looks.
- Copy the module header from `Button.module.css`:
  `@reference "../../styles/reference.css";`, the scoped `dark` variant
  redeclared with `:global(.dark)` / `:global(.light)`, then
  `@layer theme, base, components, utilities;`, with every rule inside
  `@layer components`. That layering is what lets a consumer's utilities win
  without `!`.
- Variants are semantic props (`variant`, `size`) typed as string unions
  exported next to the component (`ButtonVariant`, `ButtonSize`), rendered as
  `data-variant` / `data-size`, and styled as
  `.root:where([data-variant="outline"])`. `:where()` keeps variants at base
  specificity so focus-visible and `aria-invalid` states still win. Order:
  base rule, variants, sizes.
- CSS Modules hash every class in a selector, so Tailwind `group-*` /
  `peer-*` can't go through `@apply`. Write them as
  `:global(.group)[data-…] .root { … }` (see `Label`).
- Plain function components (no `forwardRef`), props typed as
  `React.ComponentProps<"element">` or the Radix primitive's props, spread
  onto the root. Radix comes from the unified `radix-ui` package
  (`import { Slot, Dialog as DialogPrimitive } from "radix-ui"`); `asChild`
  uses `Slot.Root`.
- Every rendered part sets `data-slot="<component>-<part>"`. Style parents
  and siblings through these and the data attributes
  (`has-data-[icon=inline-end]:…`) instead of adding className props.
- Colour only through semantic token utilities (`bg-primary`,
  `text-muted-foreground`, `border-border`, `ring-ring/50`) so both themes
  work. Carry the focus-visible ring and `aria-invalid` styles into any
  restyle.
- Portal content (`DialogContent`, `TooltipContent`) takes a `container` prop
  so it can render inside a theme scope; give new portal components the same
  prop.
