# ScrollArea

**Purpose:** fits long or wide content into a box of fixed size, and lets
people scroll it with a slim scrollbar that matches both themes.

## When to use

- **A list or panel that must keep a set size.** For example a list of tags
  in a sidebar, or a long list inside a popover or card. You set the height
  (or the width, for sideways scrolling); the content scrolls inside it.
- **A row of items that scrolls sideways,** such as cards or image swatches.
  Add the horizontal scrollbar for this (the ScrollArea › Horizontal story).
- **When the scrollbar should look the same everywhere.** The scrollbar
  replaces the browser's own, so it looks the same on every platform and in
  both themes.
- **Content people can reach with the keyboard,** such as a list of links
  or buttons. See the keyboard note under States.

## When not to use

- **For the whole page.** Let the browser scroll the page. ScrollArea has no
  size of its own and only works in a box you give a fixed height or width.
- **To scroll a wide `Table` sideways.** Table already scrolls sideways on
  its own.
- **For plain text or other content with nothing to focus,** when keyboard
  users must be able to scroll it. They can't, today (see States).
- **To hide content that people need.** If most people need to see all of
  it, give the content room instead of a scroll box.

## Props and variants

ScrollArea has **no variants and no sizes**. It is made of two parts:

| Part        | What it is                                                                                                                                      |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Scroll area | The box that holds and clips the content. It always includes a vertical scrollbar.                                                              |
| Scrollbar   | A second scrollbar you add inside the scroll area, set to horizontal, when content should scroll sideways. Without it, wide content is cut off. |

| Prop              | On          | Values                                                                 | Default    |
| ----------------- | ----------- | ---------------------------------------------------------------------- | ---------- |
| `type`            | Scroll area | When the scrollbars show: `hover`, `auto`, `always`, `scroll`          | `hover`    |
| `scrollHideDelay` | Scroll area | How long, in milliseconds, a scrollbar stays after it stops being used | `600`      |
| `dir`             | Scroll area | Reading direction, `ltr` or `rtl`                                      | inherited  |
| `orientation`     | Scrollbar   | `vertical` or `horizontal`                                             | `vertical` |

The scroll area also accepts every attribute a native HTML `<div>` takes,
such as `style`. Use it to set the height or width.

### When the scrollbars show (`type`)

| `type`   | The scrollbar shows                                                                  |
| -------- | ------------------------------------------------------------------------------------ |
| `hover`  | While the pointer is over the area and the content overflows; hides after the delay. |
| `auto`   | Whenever the content overflows.                                                      |
| `always` | All the time, even when nothing overflows.                                           |
| `scroll` | While the content is scrolling; hides after the delay.                               |

TODO: decide which `type` the design system recommends by default. The
component uses `hover`, while the ScrollArea › Vertical and ScrollArea ›
Horizontal stories use `always`.

### Orientation

- **Vertical:** built in. The scrollbar is 10px wide along the right edge
  (the left edge in right-to-left layouts). See the ScrollArea › Vertical
  story.
- **Horizontal:** add the horizontal scrollbar inside the scroll area. It is
  10px tall along the bottom edge. See the ScrollArea › Horizontal story.
- **Both:** add the horizontal scrollbar; the vertical one is already there.

### States

- **Scrollbar:** a fully rounded thumb in the `--border` colour, with 1px of
  space around it. The thumb's length shows how much of the content is in
  view. The thumb has no hover or dragging style.
- **Over the content:** the scrollbar sits on top of the content's edge
  instead of taking space beside it. Give the content some padding on that
  side (the stories use 16px), so the scrollbar doesn't cover it.
- **Nothing to scroll:** no thumb, and the track has no colour, so nothing
  shows, even with `always`.
- **Scrolling:** people scroll with the mouse wheel, a trackpad or touch, or
  by dragging the thumb. The content scrolls even while the scrollbar is
  hidden.
- **Corners:** the content follows the rounded corners you give the scroll
  area.
- **Keyboard focus:** TODO: keyboard users can't focus the scroll area to
  scroll it when it holds nothing focusable, which fails WCAG 2.1.1 (axe
  reports `scrollable-region-focusable`). A 3px focus ring is styled for it
  but never shows, and there is no prop to make the area focusable. Until
  this is fixed, use ScrollArea only for content made of focusable items
  (links, buttons, form controls): pressing Tab moves to each one and the
  browser scrolls it into view.
- **Scrollbar contrast:** TODO: the thumb is about 1.25:1 against the page
  background in both themes (1.33:1 inside a `Dialog` in dark mode), below
  the 3:1 that WCAG 1.4.11 asks of interface parts. Decide whether the
  scrollbar must meet it.

## Tokens used

The same tokens drive light and dark themes; only their values change.

| Token      | Used for                                                                    |
| ---------- | --------------------------------------------------------------------------- |
| `--border` | Scrollbar thumb                                                             |
| `--ring`   | Keyboard focus ring (at 50% opacity), which doesn't show today (see States) |

ScrollArea sets no background, border or text colour of its own. The
content and the box around it bring their own.

## Example

From the ScrollArea › Horizontal story: a row of swatches that scrolls
sideways, with the scrollbar always showing.

```tsx
<ScrollArea type="always" style={{ width: "24rem" }}>
  <div style={{ display: "flex", gap: "1rem", padding: "1rem" }}>
    {swatches.map((swatch) => (
      <figure key={swatch} style={{ flexShrink: 0 }}>
        <div
          style={{
            width: "8rem",
            height: "6rem",
            borderRadius: "calc(var(--radius) * 1.4)",
            background: "var(--muted)",
          }}
        />
        <figcaption
          style={{
            marginTop: "0.5rem",
            fontSize: "0.75rem",
            color: "var(--muted-foreground)",
          }}
        >
          {swatch}
        </figcaption>
      </figure>
    ))}
  </div>
  <ScrollBar orientation="horizontal" />
</ScrollArea>
```
