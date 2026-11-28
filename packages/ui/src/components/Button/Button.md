# Button

**Purpose:** starts an action on the current page, such as saving,
submitting, opening a dialog or deleting.

## When to use

- **To do something, not to go somewhere.** A button changes something here:
  it saves, submits, opens a dialog or menu, toggles or deletes.
- **One main action per area.** Give the main action of a page, form or
  dialog the `default` variant, and use it once in that area. Supporting
  actions such as Cancel or Back use `outline` or `secondary`. Quiet, repeated
  actions in toolbars and table rows use `ghost`.
- **Main action last in a footer.** In a dialog or form footer, put the main
  action after the others. On wide screens it ends up on the right; in a
  `Dialog` on narrow screens the buttons stack with the main action on top.
- **Labels start with a verb.** Keep them short and specific, in sentence
  case: "Save changes", "Delete project", "Add item". The label should say
  what happens; avoid "OK" or "Yes".
- **Icon-only buttons** (the `icon` sizes) only for actions people recognise
  from the icon alone. Each one needs a text name for screen readers, and
  should show it in a `Tooltip` on hover and focus.
- **`destructive` for actions that delete or can't be undone.** Ask for
  confirmation first in a `Dialog` (see the Dialog › Confirm story), and name
  the consequence in the label, so the meaning doesn't rest on red alone.

## When not to use

- **For navigation.** To take people to another page or URL, use a link. If
  the link must look like a button, render the button's look on a link (the
  Button › As Child story). Don't use the `link` variant on a plain button
  for an action: it looks like navigation, and it has no underline until
  hover.
- **More than one `default` button in the same area.** If two actions seem
  equally important, pick one or rethink the layout.
- **Icon-only for destructive actions.** Always give a destructive action a
  text label.
- **Disabled to hide why something can't happen.** Prefer leaving the button
  enabled and explaining the problem (for example a validation message) when
  it's pressed. A disabled button can't be reached with the keyboard, so
  screen-reader users may never find it or learn why. TODO: a disabled style
  that keeps the button focusable (via `aria-disabled`) doesn't exist yet.
- **On/off toggles** such as Bold in a text editor. TODO: there is no pressed
  (`aria-pressed`) style for toggle buttons yet.
- **Long-running actions without feedback.** TODO: there is no loading state
  yet. Until there is, guard against double submits yourself.

## Props and variants

| Prop       | Values                                                                             | Default   |
| ---------- | ---------------------------------------------------------------------------------- | --------- |
| `variant`  | `default`, `outline`, `secondary`, `ghost`, `destructive`, `link`                  | `default` |
| `size`     | `xs`, `sm`, `default`, `lg`, and icon-only `icon-xs`, `icon-sm`, `icon`, `icon-lg` | `default` |
| `disabled` | `true` / `false`                                                                   | `false`   |
| `asChild`  | `true` puts the button's look on its single child element, such as a link          | `false`   |

It also accepts every attribute a native HTML `<button>` takes, such as
`type`, `onClick` and `aria-label`.

**Inside a form, set `type`.** A button inside a form submits the form unless
it has `type="button"`. Give every button that isn't the submit button
`type="button"`. TODO: decide whether Button should default to
`type="button"`.

### Variants

| Variant       | Looks like                                          | Use for                                                     |
| ------------- | --------------------------------------------------- | ----------------------------------------------------------- |
| `default`     | Solid fill in the primary colour                    | The one main action in an area                              |
| `outline`     | Thin border, light fill                             | Supporting actions next to the main one (Cancel, Back)      |
| `secondary`   | Soft grey fill                                      | Supporting actions that need a little more weight than text |
| `ghost`       | No fill until hover                                 | Quiet actions in toolbars, table rows and dense layouts     |
| `destructive` | Light red tint with red text (not a solid red fill) | Deleting or other actions that can't be undone              |
| `link`        | Primary-colour text, underlined on hover            | A button's look on an actual link (with `asChild`)          |

TODO: `destructive` text doesn't meet the 4.5:1 contrast that WCAG 1.4.3
requires: 4.0:1 at rest and 3.31:1 on hover in light mode, 4.35:1 on hover in
dark mode, and 4.0:1 at rest on a `Dialog` in dark mode (the Dialog › Confirm
story). Every other variant passes.

TODO: there is no solid red style for the final "Delete" in a confirmation;
decide whether `destructive` covers that step.

### Sizes

All buttons are pill-shaped.

| Size      | Height | Text | Icon |
| --------- | ------ | ---- | ---- |
| `xs`      | 24px   | 12px | 12px |
| `sm`      | 32px   | 14px | 16px |
| `default` | 36px   | 14px | 16px |
| `lg`      | 40px   | 14px | 16px |
| `icon-xs` | 24×24  | –    | 12px |
| `icon-sm` | 32×32  | –    | 16px |
| `icon`    | 36×36  | –    | 16px |
| `icon-lg` | 40×40  | –    | 16px |

Every size meets the WCAG 2.5.8 minimum target of 24×24px. None reaches the
44×44 that Apple and WCAG 2.5.5 (AAA) recommend for touch, or Material's
48×48. TODO: decide which size to use in touch-first layouts.

An icon can sit before or after the label, and the button tightens its
padding on that side (the Button › With Icon story). TODO: document how a
leading or trailing icon is marked, without relying on markup details.

### States

- **Hover:** the fill changes; `link` gets an underline.
- **Keyboard focus:** a 3px ring around the button. TODO: in light mode the
  focus border (2.58:1) and the ring (1.54:1) are below the 3:1 that WCAG
  1.4.11 asks against the page; in dark mode the border passes (3.89:1). Badge
  and Input share the same focus style.
- **Pressed:** the button moves down 1px.
- **Disabled:** 50% opacity; it can't be clicked or reached with the
  keyboard.
- **Invalid:** red border and ring, for a button whose value is in an error
  state.
- **Expanded:** `outline`, `secondary` and `ghost` keep a highlighted fill
  while the menu or panel they open is showing.

## Tokens used

The same tokens drive light and dark themes; only their values change.

| Token                    | Used for                                                                  |
| ------------------------ | ------------------------------------------------------------------------- |
| `--primary`              | `default` fill; `link` text                                               |
| `--primary-foreground`   | `default` text                                                            |
| `--secondary`            | `secondary` fill (hover mixes in 5% of `--foreground`)                    |
| `--secondary-foreground` | `secondary` text                                                          |
| `--border`               | `outline` border                                                          |
| `--input`                | `outline` fill (30%, 50% on hover)                                        |
| `--muted`                | `ghost` hover fill; expanded fill for `outline` and `ghost`               |
| `--foreground`           | `outline` and `ghost` text on hover and when expanded                     |
| `--destructive`          | `destructive` tint and text; the invalid border and ring on every variant |
| `--ring`                 | Keyboard focus ring and border                                            |
| `--radius`               | Corner shape (2.6 × `--radius`, which makes every size a pill)            |

## Example

From the Button › Sizes story: an icon-only button with a text name for
screen readers.

```tsx
<Button variant="outline" size="icon" aria-label="Add">
  <Plus />
</Button>
```
