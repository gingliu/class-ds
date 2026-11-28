# Input

**Purpose:** a single-line text field where people type a short value, such
as a name, an email address, a password or a search term.

## When to use

- **For short, free-form answers on one line.** Names, email addresses,
  phone numbers, URLs, passwords, dates and search terms.
- **Always with a visible `Label`.** Put the label above the field and tie
  it to the field (the label's `htmlFor` matches the field's `id`). Then
  clicking the label focuses the field, and screen readers read the label as
  the field's name (WCAG 1.3.1, 3.3.2). See the Label › Playground story.
- **Pick the `type` that matches the value.** `email`, `tel` and `url` bring
  up the matching keyboard on phones, and `password` hides what people type.
  The Input › Types story shows each one.
- **Set `autoComplete` on fields about the person**, such as `name`, `email`
  or `tel`. Browsers and password managers can then fill them in, and
  assistive tools can tell what each field asks for (WCAG 1.3.5).
- **Put help text under the field, not inside it.** Use a short muted hint
  below the field and link it to the field with `aria-describedby`, so screen
  readers read it after the label. The Input › Form Field story shows a hint.
- **Show errors in words.** When a value is wrong, set `aria-invalid` on the
  field and put a message under it that says what is wrong and how to fix it
  ("Enter a complete email address."), linked with `aria-describedby`
  (WCAG 3.3.1, 3.3.3). The red border alone is not enough, because it relies
  on colour (WCAG 1.4.1). The Input › Form Field story shows an error.
- **Read-only for values people should see and copy but not change.** A
  read-only field can still be focused and selected, and its value is sent
  with the form.

## When not to use

- **Without a label, or with the placeholder as the label.** The placeholder
  disappears as soon as people type, so they lose the question. Use it only
  for an example of the format ("name@example.com"). If a visible label truly
  doesn't fit, such as a lone search field next to a Search button, give the
  field an `aria-label`.
- **For text longer than a line,** such as comments or descriptions. TODO:
  the library has no multi-line text area yet.
- **To choose from a fixed set of options.** Use a select, radio buttons or
  checkboxes instead. TODO: the library has no select, radio or checkbox
  component yet.
- **`type="number"` for codes and IDs** such as card numbers, PINs or postal
  codes. These are not quantities: the number type can drop leading zeros,
  and the arrow keys change the value. Use `type="text"` with
  `inputMode="numeric"` to bring up the number keyboard. Use `tel` for phone
  numbers.
- **Disabled to hide why something can't be filled in.** A disabled field
  can't be focused, so screen-reader users may skip it without learning why,
  and its value isn't sent with the form. Explain the reason in text, or use
  read-only if people only need to see the value.
- **With an icon, prefix or suffix inside the field,** such as a search icon,
  a currency sign or a clear button. TODO: Input has no slot for icons or
  add-ons yet.

## Props and variants

Input has **no variants and no sizes**: it always renders the same way.

| Prop           | Values                                                         | Default |
| -------------- | -------------------------------------------------------------- | ------- |
| `type`         | Any native input type; see Types below                         | `text`  |
| `placeholder`  | Short example of the expected format                           | none    |
| `disabled`     | `true` / `false`                                               | `false` |
| `readOnly`     | `true` / `false`                                               | `false` |
| `aria-invalid` | `true` when the current value is wrong; pair it with a message | not set |
| `autoComplete` | What the field asks for, such as `email`, `name`, `tel`        | not set |

It also accepts every attribute a native HTML `<input>` takes, such as `id`,
`name`, `value`, `defaultValue`, `onChange`, `required` and
`aria-describedby`.

**Required fields:** set `required` so browsers and screen readers know.
TODO: no visible required or optional marker is defined yet (the same gap is
noted for `Label`).

### Types

These are the types the Input › Types story shows. Input styles all of them
the same way; any picker or keyboard comes from the browser or the phone.

| Type       | Use for                                                         |
| ---------- | --------------------------------------------------------------- |
| `text`     | Any short text, and codes or IDs made of digits                 |
| `email`    | Email addresses; phones show an email keyboard                  |
| `password` | Passwords; the typed characters are hidden                      |
| `number`   | Real quantities, such as a count of items                       |
| `search`   | Search terms                                                    |
| `tel`      | Phone numbers; phones show a number pad                         |
| `url`      | Web addresses; phones show a URL keyboard                       |
| `date`     | A calendar date, with the browser's own date picker             |
| `file`     | Uploading a file; shows a "choose file" button inside the field |

TODO: the date picker and the file button's wording come from the browser,
so they look different in each browser; decide whether that is acceptable.

### Size

Input fills the width of its container, so set its width with the layout
around it. TODO: there is no guidance yet on field widths, such as matching
the width to the expected length of the answer.

| Measure            | Value                                                   |
| ------------------ | ------------------------------------------------------- |
| Height             | 36px, the same as a `default` Button                    |
| Padding            | 12px left and right, 4px top and bottom                 |
| Border             | 1px                                                     |
| Corners            | Fully rounded (pill-shaped), like Button                |
| Text               | 16px on screens narrower than 768px, 14px from 768px up |
| File button (file) | 28px tall, 14px text, medium weight (500), no border    |

The 16px text on narrow screens keeps phones such as the iPhone from zooming
in when the field gets focus.

The 36px height meets the WCAG 2.5.8 minimum target of 24px. TODO: decide
whether touch-first layouts need a taller field (44px or 48px).

### States

The Input › States story shows each one.

- **Empty:** shows the placeholder, if any, in a muted colour.
- **Filled:** shows the typed value.
- **Hover:** no change. TODO: there is no hover style; decide whether one is
  wanted.
- **Focus:** the border takes the ring colour and a 3px soft ring appears
  around the field. Text fields show it whether they were reached by click or
  by keyboard.
- **Disabled:** 50% opacity. It can't be clicked, focused or typed in, and
  its value isn't sent with the form.
- **Read-only:** looks the same as a normal field. It can be focused and its
  text selected, but not changed. TODO: there is no read-only style, so
  people can't tell a read-only field from an editable one until they try to
  type.
- **Invalid:** a red border and a 3px faint red ring. In dark mode the border
  is a softer red. Always pair it with an error message in text.

**Contrast** (WCAG 1.4.3 and 1.4.11, measured against the page background):

- Typed text passes easily. The placeholder passes at 4.77:1 in light mode
  and 7.07:1 in dark mode (6.12:1 inside a `Dialog`).
- TODO: the field's border is very faint: 1.26:1 in light mode and 1.47:1 in
  dark mode, where WCAG 1.4.11 asks for 3:1 for the edge that shows where the
  field is.
- TODO: in light mode the focus border (2.58:1) and the focus ring (1.54:1)
  are below 3:1. Dark mode passes (3.89:1 border).
- TODO: in dark mode the invalid border is 2.45:1, below 3:1. Light mode
  passes at 4.76:1.
- TODO: an error message in the `--destructive` colour, as in the Input ›
  Form Field story, is 4.0:1 in light mode, below the 4.5:1 that WCAG 1.4.3
  asks for text (the same gap as Button's `destructive` variant).
- Disabled fields are exempt from contrast rules.

**Error messages:** TODO: the library has no hint or error message part, and
the Input › Form Field story builds them by hand. Decide whether to add one,
when to check a value (as people leave the field or when they submit), and
whether errors that appear while the field has focus should be announced to
screen readers.

TODO: the Input › Form Field story doesn't set `autoComplete="email"` on its
email field.

## Tokens used

The same tokens drive light and dark themes; only their values change.

| Token                | Used for                                                                                      |
| -------------------- | --------------------------------------------------------------------------------------------- |
| `--input`            | Border; fill at 30%, which lets the surface behind show through                               |
| `--muted-foreground` | Placeholder text (and the hint text in the Input › Form Field story)                          |
| `--foreground`       | Text on the "choose file" button of a file field                                              |
| `--ring`             | Focus border; focus ring at 50%                                                               |
| `--destructive`      | Invalid border and ring (ring at 20%; in dark mode border at 50%, ring at 40%); error message |
| `--radius`           | Corner shape (2.6 × `--radius`, which makes the field a pill)                                 |

Input sets no text colour or font for the typed value. It takes them from the
page, as long as the consuming app's CSS reset makes form fields inherit them
(Storybook adds Tailwind's reset, so text is `--foreground` in `--font-sans`).
TODO: without such a reset, browsers use their own field font and text
colour; decide whether Input should set them itself.

## Example

From the Input › Form Field story: a labelled email field in its error
state, with the message tied to the field.

```tsx
<Label htmlFor="email">Email</Label>
<Input
  id="email"
  defaultValue="name@"
  aria-invalid
  aria-describedby="email-message"
/>
<p
  id="email-message"
  style={{ fontSize: "0.875rem", color: "var(--destructive)" }}
>
  Enter a complete email address.
</p>
```
