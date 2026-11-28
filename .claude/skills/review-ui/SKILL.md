---
name: review-ui
description: Review UI changes against AGENTS.md and the component docs, giving every checklist item a verdict with file and line evidence. Report only.
disable-model-invocation: true
argument-hint: "[git range or paths; default: this branch vs main plus uncommitted work]"
---

# Review UI

You are a **reviewer**: you read, run read-only checks, and write a report.
The working tree stays exactly as you found it. Your only output is the
report; fixes are the user's call after reading it.

Read-only means: Read, Grep, Glob, and Bash limited to `git diff`, `git log`,
`git show`, `git status`, `grep`, `npm run typecheck`, `npm run lint` and
`npx prettier --check`. Anything that writes (`npm run build`,
`npm run build-storybook`, `npm run format`, edits, commits) is outside the
review, so its item gets **can't check** and the report names the command for
the user to run.

## Verdicts

Every checklist item gets exactly one verdict:

- **pass**: the change follows the rule. Evidence is the `file:line` that
  shows it. When the change doesn't touch what the item covers, it passes and
  the evidence is the file list from step 1 that shows nothing relevant
  changed.
- **fail**: the change breaks the rule. Evidence is the `file:line` of the
  violation, plus one sentence on what is wrong.
- **can't check**: the rule needs something you can't reach read-only (a
  build, a browser, a judgement only the user can make). Say what is missing.

Per-component items (marked _each_) get one verdict per touched component.

## Steps

### 1. Scope the change

Take `$ARGUMENTS` as the git range or paths. With none, review this branch
against `main` plus uncommitted work: `git diff main...HEAD --stat`,
`git diff HEAD --stat` and the untracked files from `git status --porcelain`.

Sort every changed file into one bucket: component (`.tsx`, `.module.css`,
`index.ts` under `packages/ui/src/components/`), component doc
(`<Name>.md`), story (`apps/storybook/stories/`), styles
(`packages/ui/src/styles/`), build or package config, other.

Done when every changed file sits in exactly one bucket, and you know which
components are touched (a component counts as touched when its folder, its
`.md` or its story file changed).

### 2. Read the sources

Read `AGENTS.md` in full. For each touched component read its `.tsx`,
`.module.css`, `index.ts`, its `<Name>.md` if one exists, and
`apps/storybook/stories/<Name>.stories.tsx`. Read the diff hunks for every
changed file.

Done when each touched component has all five files read (or noted as
missing).

### 3. Apply the checklist

Go through every item below, in order, and record its verdict and evidence.
The checklist is grouped by the `AGENTS.md` section that holds the full rule.
Where an item and `AGENTS.md` disagree, judge by `AGENTS.md` and add the drift
to the report's notes.

Done when every item ID (and every component row for _each_ items) has a
verdict.

### 4. Report

Write the report in the format at the end. Finish there.

## Checklist

### Component conventions

- **C1** _each_: folder is `src/components/<Name>/` with `<Name>.tsx`,
  `<Name>.module.css` and `index.ts`; `index.ts` is
  `export * from "./<Name>"`.
- **C2** _each_: the component's exports appear in `packages/ui/src/index.ts`.
- **C3** _each_: sibling components are imported by relative folder
  (`../Button`); no `@/` paths.
- **C4** _each_: `"use client"` is the first line when the component uses
  hooks, context or Radix interactivity.
- **C5** _each_: the TSX carries no Tailwind classes (only `sr-only` for
  screen-reader text); each part uses `className={cn(styles.<part>, className)}`
  with `cn` from the `cn` package.
- **C6** _each_: module classes are named after parts (`.root`, `.content`),
  not looks.
- **C7** _each_: the module header has the `@reference` and the layer order
  line, with every rule inside `@layer components`; a module that uses
  `dark:` also redeclares the scoped `dark` variant with `:global(.dark)` /
  `:global(.light)`.
- **C8** _each_: variants are `variant` / `size` props typed as exported
  unions (`<Name>Variant`, `<Name>Size`), rendered as `data-variant` /
  `data-size`, styled with `:where([data-…])`, ordered base, variants, sizes.
- **C9** _each_: `group-*` / `peer-*` styling is written as
  `:global(.group)[data-…] .root`, never through `@apply`.
- **C10** _each_: plain function component (no `forwardRef`), props typed as
  `React.ComponentProps<"…">` or the Radix props and spread onto the root;
  Radix comes from `radix-ui`; `asChild` uses `Slot.Root`.
- **C11** _each_: every rendered part sets `data-slot="<component>-<part>"`.
- **C12** _each_: colour comes only from semantic token utilities; the
  focus-visible ring and `aria-invalid` styles are present.
- **C13** _each_: portal content takes a `container` prop.

### Styles

- **S1**: a new token is in both blocks of `tokens.css` and in `theme.css`.
- **S2**: a Tailwind class used in markup is listed in `@source inline(...)`
  in `index.css`.
- **S3**: the `dark` variant is identical in `theme.css` and every module
  header.
- **S4**: `--status-good|warning|critical` are used only as fills, paired with
  an icon and a label; text uses foreground tokens.

### Build

- **B1**: `packages/ui/src/index.ts` holds exports only (no CSS import).
- **B2**: new runtime imports are in `dependencies`; Tailwind,
  `tw-animate-css` and `shadcn` stay in `devDependencies`.
- **B3**: `vite.config.ts` still has `cssCodeSplit: false`,
  `preserveModules`, `rollup-preserve-directives` and the
  `prepend-global-styles` plugin.

### Storybook

- **T1** _each_: `<Name>.stories.tsx` exists, with a Playground wired to every
  prop, then overview stories for variants, sizes and states.
- **T2** _each_: variant and size option lists are built from
  `satisfies Record<<Name>Variant, …>` objects.
- **T3** _each_: stories that open a modal or hold a popover open are tagged
  `!autodocs`.
- **T4** _each_: forced hover, focus-visible and active states use `forced`
  and `forcedStates` from `helpers.tsx`.
- **T5** _each_: the meta has `parameters: usage({ imports, guideline })`, and
  `imports` lists every export a consumer needs, in usage order.
- **T6**: the `@class-ds/ui` alias in `.storybook/main.ts` and the `paths`
  entry in `apps/storybook/tsconfig.json` point at the same file.

### Component docs (`<Name>.md`)

- **D1** _each_: a component with a `.md` imports it with `?raw` in its story
  file and passes it as `guideline`.
- **D2** _each_: every "<Name> › <Story>" the `.md` names exists as a story
  export with that exact name, and the `.md` Example matches that story's
  code.
- **D3** _each_: props, variants, sizes and states the `.md` documents match
  the component's types and the stories' controls, in both directions.
- **D4** _each_: tokens the `.md` lists match the tokens the `.module.css`
  uses.
- **D5** _each_: the change keeps the component's behaviour consistent with
  the `.md` ("When to use", "When not to use", states). A behaviour change
  with no `.md` update fails.

### Done gate

- **G1**: `npm run typecheck` passes.
- **G2**: `npm run lint` passes.
- **G3**: `npx prettier --check` passes on the changed files.
- **G4**: `npm run build`, `npm run build-storybook` and
  `npm pack --dry-run -w @class-ds/ui` pass, and the tarball lists only
  `dist/`, `LICENSE`, `README.md` and `package.json`. These write output, so
  this item is **can't check**; name the commands.
- **G5** _each_: the a11y panel shows no new axe violations on the touched
  stories. **can't check** unless Storybook is already running on port 6006
  and a browser tool is available.

## Report format

```markdown
## UI review: <range or "branch vs main + uncommitted">

Touched components: <names>
Result: <n> pass · <n> fail · <n> can't check

| ID  | Component | Verdict     | Evidence                                             | Note                  |
| --- | --------- | ----------- | ---------------------------------------------------- | --------------------- |
| C1  | Button    | pass        | packages/ui/src/components/Button/index.ts:1         |                       |
| C12 | Badge     | fail        | packages/ui/src/components/Badge/Badge.module.css:14 | raw `oklch()` colour  |
| G4  | —         | can't check | —                                                    | run `npm run build` … |

### Failures

<one short paragraph per fail: what the rule says, what the change does>

### Notes

<drift between this checklist and AGENTS.md, if any>
```

Every row's evidence is a `file:line` path relative to the repo root, or a
command and its output for G1 to G3.
