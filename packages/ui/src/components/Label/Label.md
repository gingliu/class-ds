# Label

**Purpose:** names a form control, so people and screen readers know what
the control is for.

## When to use

- Above or beside every form control that takes input: a text field
  (`Input`), a checkbox, and other controls.
- Tie it to its control (with `htmlFor` matching the control's `id`). Then
  clicking the label focuses or toggles the control, and screen readers read
  the label as the control's name.
- With a small icon before the text, when the icon helps people scan the
  form. Label leaves an 8px gap between the icon and the text.

## When not to use

- For a hint or an error message under a field. Use plain text instead: the
  Input › Form Field story shows a muted hint and an error message.
- For headings, section titles or other text that doesn't name a control.
- For a group of related controls, such as a set of radio buttons.
  TODO: the library has no fieldset or group-label component yet; decide what
  names a group.
- To mark a field as required or optional. TODO: no required or optional
  marker is defined yet.

## Props and variants

Label has **no variants and no sizes**: it always renders the same way.

| Prop       | What it does                                                                                        |
| ---------- | --------------------------------------------------------------------------------------------------- |
| `children` | The label text, optionally with an icon before it.                                                  |
| `htmlFor`  | The `id` of the control the label names. Set it whenever the control isn't nested inside the label. |

It also accepts every other attribute a native HTML `<label>` takes.

**Disabled:** Label has no disabled prop. It dims to 50% opacity when the
field it belongs to is disabled, in the two layouts the Label › Disabled story
shows: a label placed right after a disabled checkbox, and a label inside a
disabled field group. TODO: confirm the intended way to mark a field as
disabled so its label dims, for layouts beyond those two.

## Tokens used

Label sets no colour of its own. It takes the colour and font of the text
around it:

| Token                  | Where it applies                                                    |
| ---------------------- | ------------------------------------------------------------------- |
| `--foreground`         | Text colour on a normal page (light and dark themes).               |
| `--popover-foreground` | Text colour inside a `Dialog`, which sets its own text colour.      |
| `--font-sans`          | Font family, which the consuming app provides (Geist in Storybook). |

Fixed type and spacing, the same in both themes: 14px text, medium weight
(500), line height equal to the font size, 8px gap between an icon and the
text. These come from the default type scale, not from design tokens.

## Example

From the Label › Playground story: a label tied to an email field.

```tsx
<Label htmlFor="email">Email address</Label>
<Input id="email" type="email" placeholder="name@example.com" />
```
