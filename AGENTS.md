## Project purpose

`@gingliu/ui` (`packages/ui`) is a React design-system library meant for
npm. Its components and tokens were copied on 2026-11-14 from the prototyping
app in the sibling folder `../class-advanced-w1`. From that point this repo
is the source of truth. The app keeps its own copy and nothing syncs the two,
so change components here.

- The first npm release (`1.0.0`, MIT) is prepared but not published. The
  scope is the user's npm username, which matches the GitHub account.
  `npm login`, OTPs and `npm publish` are the user's to run or approve.
- `1.0.0` makes the exports a public API: removing or renaming an export,
  prop or variant needs a major version. Adding them doesn't.
- `apps/storybook` is the visual check for the library (see "Storybook").

## Commands

Run from the repo root; scripts fan out to the workspaces.

- **Done gate:** `npm run check:components`, `typecheck`, `lint`,
  `format:check`, `build`, `build-storybook` and `check:pack` all pass.
  `check:components` fails when a component lacks its files, `.md`, story
  or export; `check:pack` fails when the tarball holds anything besides
  `dist/`, `LICENSE`, `README.md` and `package.json`, or misses a guideline
  in `dist/docs/`. There is no test runner.
- **CI:** `.github/workflows/ci.yml` runs the done gate on every pull request
  into `main` or `develop`, on the Node version in `.nvmrc`. Keep its steps
  and the done gate in sync.
- **Branch rules:** the GitHub ruleset "Protect main and develop" allows
  changes to `main` and `develop` only through a PR, with the "Done gate"
  check green, the branch up to date and every conversation resolved. No
  direct or force pushes, no deletion, and no bypass, admins included. Keep
  the job name "Done gate" in `ci.yml`, or the required check never reports
  and every PR stays blocked.
- `npm run storybook` serves Storybook on port 6006.
- `npm run format` covers `.ts`, `.tsx`, `.css`, `.json` and `.md`.

## Build (`packages/ui/vite.config.ts`)

Vite 8 library mode. These choices are easy to break:

- **One stylesheet.** All CSS Modules are bundled into `dist/styles.css`
  (`cssCodeSplit: false`). The JS output imports no CSS; consumers import
  `@gingliu/ui/styles.css` themselves.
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
  `@reference "../../styles/reference.css";`, then
  `@layer theme, base, components, utilities;`, with every rule inside
  `@layer components`. That layering is what lets a consumer's utilities win
  without `!`.
- A module that uses `dark:` also redeclares the scoped `dark` variant with
  `:global(.dark)` / `:global(.light)`, between `@reference` and `@layer`
  (copy it from `Button.module.css`). The variant inherited through
  `@reference` names `.dark` and `.light`, which CSS Modules would hash, so
  `dark:` would never match. A module without `dark:` leaves the line out.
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

## Storybook (`apps/storybook`)

Storybook 10 with the React + Vite framework. Stories live in
`apps/storybook/stories/`, one `<Name>.stories.tsx` per component. Every
component in `packages/ui/src/components` has one; a new component gets one
too. Follow `Button.stories.tsx`: a Playground wired to every prop, then
overview stories for variants, sizes and states, laid out with the shared
pieces in `stories/helpers.tsx`.

- **Stories render the library source, not `dist`.** They import
  `@gingliu/ui` like a consumer, but the Vite alias in `.storybook/main.ts`
  and the `paths` entry in `apps/storybook/tsconfig.json` point it at
  `packages/ui/src/index.ts`. Keep the two in sync. No library build is
  needed, and component edits hot-reload.
- `.storybook/preview.ts` imports `packages/ui/src/styles/index.css` as its
  own module. An `@import` from `preview.css` breaks its
  `@reference "./reference.css"`, which Tailwind then resolves next to
  `preview.css`.
- The library ships no reset and no fonts, so the canvas adds Tailwind
  preflight (`preview.css`) and Geist / Geist Mono from Google Fonts
  (`preview-head.html`), as a consuming app would.
- The toolbar theme switch (`@storybook/addon-themes`) puts `.light` or
  `.dark` on `<html>`.
- Hover, focus-visible and active are forced with
  `storybook-addon-pseudo-states`: give the element a class from `forced`
  and set the story's `parameters` to `forcedStates` (both in
  `helpers.tsx`).
- Stories that open a modal or hold popovers open (`Dialog` Open/Confirm,
  `Tooltip` Sides/Alignment) are tagged `!autodocs`, so they stay off the
  docs page, where they would cover it.
- Variant and size option lists are built from
  `satisfies Record<ButtonVariant, …>` objects, so a story stops
  type-checking when the component's unions change. Do the same for other
  components.
- The workspace package is named `class-ds-storybook`. A workspace named
  `storybook` would take over `node_modules/storybook` and break the CLI.
- The a11y panel runs axe on every story. Findings are defects in the
  component, not the story.

### Docs pages and usage guidelines

Every component's docs page is `ComponentDocsPage` (`stories/docs-page.tsx`,
set in `.storybook/preview.ts`): title, an "Import and use" section, the live
example and props, the usage guideline, then every story. Each story file's
meta feeds it with `parameters: usage({ imports, guideline })`.

- `imports` lists the named exports a consumer needs, in usage order. It is
  type-checked against the library's exports, and the package name comes
  from `packages/ui/package.json`, so the install and import lines never
  need editing by hand.
- A usage guideline is `<Name>.md` beside the component in
  `packages/ui/src/components/<Name>/`, and it is the only copy you edit.
  The story file imports it with `?raw` and passes it as `guideline`, and
  the build copies it to `dist/docs/<Name>.md` (the `copy-guidelines` plugin
  in `vite.config.ts`), so it ships in the package and the README links to
  it. Every component has one; a new component gets one too.

**When a component's `.md` changes, update its story file in the same
change:**

- **New `.md`:** import it in `<Name>.stories.tsx` and add it to `usage(...)`
  as `guideline`, or the docs page won't show it.
- **Example or story references:** the `.md` Example comes from a story, and
  every "<Name> › <Story>" it mentions must exist under that exact name. If
  the `.md` changes its example or names a story, add or rename the story to
  match.
- **Props, variants, sizes or states:** when the `.md` documents one the
  stories don't show, add it to the Playground controls and the overview
  stories. When a story or the component changes them, update the `.md`.
- **Exports:** when the `.md` (or the component) adds a part people import,
  add it to `imports`.
- **Check:** open the component's docs page in Storybook and confirm the
  guideline, the import lines and the referenced stories all render, then
  run the done gate.
