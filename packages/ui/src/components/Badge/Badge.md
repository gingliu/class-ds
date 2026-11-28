# Badge

**Purpose:** a small pill-shaped label that shows a short status, count or
category next to other content, such as "Paid", "New" or "Beta".

## When to use

- **To tag something with a short status or category.** One or two words,
  in sentence case: "Paid", "Pending", "Draft". The Table › Playground story
  shows status badges in a table column.
- **Next to the thing it describes.** Put the badge beside a title, in a
  table cell or on a card, so it's clear what it labels.
- **With a small icon when it helps people scan.** An icon can sit before or
  after the text, and the badge tightens its padding on that side (the
  Badge › With Icon story). Keep the text: the icon supports it, it doesn't
  replace it.
- **As a link, when the label leads somewhere,** such as a tag that opens a
  filtered list. Put the badge's look on a real link with `asChild` (the
  Badge › States story). A link badge can be reached with the keyboard and
  shows a focus ring; a plain badge can't.
- **`destructive` for problems,** such as "Failed" or "Overdue". Say the
  problem in the text, so the meaning doesn't rest on red alone.

## When not to use

- **For actions.** A badge is a label, not a control. To start an action, use
  a `Button`; the `xs` size is the closest in scale.
- **For long text.** A badge stays on one line and cuts off text that
  doesn't fit, with no ellipsis. TODO: decide a maximum length, or whether
  long text should truncate with an ellipsis.
- **For status that changes while people are on the page,** such as "Saving"
  turning into "Saved". Screen readers don't announce the change. TODO: there
  is no live-region pattern for badges that update.
- **For meters and health indicators.** The status colours (good, warning,
  critical) are meant for those, always with an icon and a label. TODO: no
  badge variant uses the status colours yet; decide whether Badge should
  offer success and warning styles.
- **To dismiss or remove a tag.** TODO: there is no removable badge (with a
  close button) yet.
- **As a small tap target on touch screens.** A link badge is 20px tall,
  below the 24×24px minimum of WCAG 2.5.8 unless it has enough space around
  it. TODO: decide a minimum spacing or a taller size for link badges.

## Props and variants

| Prop       | Values                                                                   | Default   |
| ---------- | ------------------------------------------------------------------------ | --------- |
| `variant`  | `default`, `secondary`, `destructive`, `outline`, `ghost`, `link`        | `default` |
| `asChild`  | `true` puts the badge's look on its single child element, such as a link | `false`   |
| `children` | The label text, optionally with an icon before or after it               | –         |

It also accepts every attribute a native HTML `<span>` takes.

Badge has no role of its own: screen readers read its text as part of the
surrounding content, with no "badge" or "status" announced. TODO: decide
whether some badges (for example a count of unread items) need extra hidden
text so their meaning is clear when read aloud.

### Variants

| Variant       | Looks like                                           | Use for                                                         |
| ------------- | ---------------------------------------------------- | --------------------------------------------------------------- |
| `default`     | Solid fill in the primary colour                     | The strongest emphasis                                          |
| `secondary`   | Soft grey fill                                       | Neutral statuses and categories ("Paid" in Table › Playground)  |
| `destructive` | Light red tint with red text (not solid red)         | Errors and problems: "Failed", "Overdue"                        |
| `outline`     | Thin border, near-transparent fill                   | Quieter statuses ("Pending" and "Unpaid" in Table › Playground) |
| `ghost`       | No fill or border; takes the surrounding text colour | The lightest tag, where a fill would be too heavy               |
| `link`        | Primary-colour text, underlined on hover             | A badge that is a link and should read as one (with `asChild`)  |

TODO: `destructive` text doesn't meet the 4.5:1 contrast that WCAG 1.4.3
requires in light mode: 3.99:1 at rest and 3.31:1 on hover. Dark mode passes
(5.29:1). Every other variant passes in both themes.

TODO: decide when to use `default`, `secondary` or `outline` for a status;
the code and stories don't set a rule.

### Size

Badge has **no sizes**: every badge is the same.

| Height | Text               | Icon | Side padding                          | Gap between icon and text |
| ------ | ------------------ | ---- | ------------------------------------- | ------------------------- |
| 20px   | 12px, medium (500) | 12px | 8px; 6px on the side that has an icon | 4px                       |

Every badge is pill-shaped and only as wide as its content.

TODO: document how a leading or trailing icon is marked, without relying on
markup details.

### States

The hover, focus and invalid states are shown in the Badge › States story,
on badges rendered as links.

- **Hover** (only with a mouse or other pointer that can hover):
  - On link badges, `default`, `secondary` and `destructive` fills change
    shade (except `destructive` in dark mode, which stays the same);
    `outline` gets a light grey fill and muted text.
  - `ghost` gets a light grey fill and muted text, and `link` gets an
    underline, on any badge, even one that isn't a link. TODO: decide whether
    plain (non-link) `ghost` and `link` badges should react to hover, since
    it suggests they can be clicked.
- **Keyboard focus:** only a badge that can take focus, such as a link,
  shows it. The border turns to the ring colour and a 3px ring appears
  around the badge (a light red ring on `destructive`). TODO: the focus ring
  has too little contrast for WCAG 1.4.11 (3:1): 1.54:1 in light mode and
  1.79:1 in dark mode against the page background, and the ring-coloured
  border reaches only 2.58:1 in light mode.
- **Invalid:** a red border, and a red ring when focused. TODO: decide what
  an invalid badge means; a badge isn't a form control, and screen readers
  don't announce the state on plain text.
- There is **no disabled, pressed or selected state**.

## Tokens used

The same tokens drive light and dark themes; only their values change.

| Token                    | Used for                                                                                           |
| ------------------------ | -------------------------------------------------------------------------------------------------- |
| `--primary`              | `default` fill (80% on hover for links); `link` text                                               |
| `--primary-foreground`   | `default` text                                                                                     |
| `--secondary`            | `secondary` fill (80% on hover for links)                                                          |
| `--secondary-foreground` | `secondary` text                                                                                   |
| `--destructive`          | `destructive` text and tint (10% in light, 20% in dark, 20% on hover); the invalid border and ring |
| `--border`               | `outline` border                                                                                   |
| `--input`                | `outline` fill (30%)                                                                               |
| `--foreground`           | `outline` text                                                                                     |
| `--muted`                | Hover fill for `ghost` and link `outline` badges (50% for `ghost` in dark mode)                    |
| `--muted-foreground`     | Hover text for `ghost` and link `outline` badges                                                   |
| `--ring`                 | Keyboard focus border and ring (50%)                                                               |
| `--radius`               | Corner shape (2.6 × `--radius`, which makes every badge a pill)                                    |

`ghost` sets no text colour at rest: it takes the colour of the text around
it.

## Example

From the Badge › With Icon story: the `default` row, with an icon before the
text and an icon after it.

```tsx
<Badge>
  <BadgeCheck data-icon="inline-start" />
  Verified
</Badge>
<Badge>
  Docs
  <ArrowUpRight data-icon="inline-end" />
</Badge>
```
