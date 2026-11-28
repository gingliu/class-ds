# Tooltip

**Purpose:** shows a short text label next to an element while people hover
over it or focus it with the keyboard, most often the name of an icon-only
button.

## When to use

- **To name icon-only buttons.** This is the main use. Give the button a text
  name for screen readers, and show the same name in a tooltip on hover and
  focus (the Tooltip › Icon Toolbar story).
- **For a short extra hint about a control** that people can do without, such
  as what an unfamiliar icon means. Keep it to a few words of plain text.
- **On elements people can focus.** Keyboard users only see a tooltip when the
  trigger gets focus, so put it on a button, link or other focusable control.
- **Once per app, set up the provider.** Every tooltip must sit inside the
  tooltip provider. Put one provider near the root of the app.

## When not to use

- **For essential information.** Errors, instructions and anything people
  need to finish a task must stay visible on the page. Tooltips don't show on
  touch screens and are easy to miss. For hints under a field, use plain text
  (the Input › Form Field story).
- **For links, buttons or other interactive content.** A tooltip can't be
  focused, so keyboard users can't reach anything inside it. TODO: the library
  has no popover component for small interactive panels yet; until it does,
  use a `Dialog`.
- **Instead of a visible label on a form field.** Use `Label`.
- **To explain why a button is disabled.** A disabled button can't be
  focused, so keyboard users never see its tooltip. Explain the problem on the
  page instead (see the Button guideline).
- **For long text.** The tooltip is at most 320px wide and wraps beyond that.
  If the text needs more than a line or two, put it on the page.
- **When the trigger already shows the same text.** A tooltip that repeats a
  visible label adds nothing.

## Props and variants

Tooltip has **no variants and no sizes**. It is built from four parts:

| Part             | What it does                                                                                                                                                |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Tooltip provider | Required. Wraps the app (or any area with tooltips) and sets shared timing for every tooltip inside it.                                                     |
| Tooltip          | One tooltip. Holds its open state and connects the trigger to the content.                                                                                  |
| Tooltip trigger  | The element people hover or focus. With `asChild`, it puts the tooltip behaviour on its single child, such as a `Button`, instead of adding its own button. |
| Tooltip content  | The bubble with the text and a small arrow that points at the trigger.                                                                                      |

### Content props

| Prop         | Values                                                                                                                        | Default          |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------- | ---------------- |
| `side`       | `top`, `right`, `bottom`, `left`: which side of the trigger the tooltip appears on (Tooltip › Sides)                          | `top`            |
| `align`      | `start`, `center`, `end`: how the tooltip lines up along that side (Tooltip › Alignment)                                      | `center`         |
| `sideOffset` | Extra distance in px between the trigger and the tooltip, on top of the room the arrow takes                                  | `0`              |
| `container`  | Where the tooltip is rendered. Set it to an element inside a light or dark theme area so the tooltip takes that area's theme. | end of the page  |
| `aria-label` | Text screen readers announce instead of the visible content                                                                   | the visible text |

### Tooltip and provider props

| Prop                      | On                   | What it does                                                                                    | Default |
| ------------------------- | -------------------- | ----------------------------------------------------------------------------------------------- | ------- |
| `delayDuration`           | provider, or tooltip | Wait in ms between the pointer arriving and the tooltip opening. A tooltip can override it.     | `0`     |
| `skipDelayDuration`       | provider             | After a tooltip closes, moving to another trigger within this time in ms opens it without delay | `300`   |
| `disableHoverableContent` | provider, or tooltip | `true` closes the tooltip as soon as the pointer leaves the trigger, even onto the tooltip      | `false` |
| `open` / `onOpenChange`   | tooltip              | Control the open state yourself                                                                 | –       |
| `defaultOpen`             | tooltip              | Start open (Tooltip › Playground)                                                               | `false` |

TODO: decide the default delay. The tooltip opens instantly on hover, while
the WAI-ARIA tooltip pattern describes a small delay, and instant tooltips
flash when the pointer crosses a row of triggers.

### Behaviour

- **Opens** when the pointer rests on the trigger or the trigger gets keyboard
  focus. Focus opens it right away, without the delay.
- **Stays open while the pointer moves onto the tooltip**, so people can read
  it or zoom in on it (WCAG 1.4.13, hoverable).
- **Closes** when the pointer leaves both the trigger and the tooltip, when
  the trigger loses focus, when the trigger is clicked or pressed, when
  people press Escape, when they press anywhere else, or when the area
  holding the trigger scrolls.
- **One at a time.** Opening a tooltip closes any other open one.
- **Stays on screen.** If there isn't room on the chosen side, the tooltip
  moves to the opposite side, and it shifts along the edge to stay in view.
- **Animation:** it fades in, grows from 95% size and slides 8px in from the
  trigger's side, and reverses this on close. TODO: the animation doesn't
  respect the reduced-motion setting yet.
- **Screen readers:** while the tooltip is open, its text is read as the
  trigger's description, not its name. An icon-only button still needs its
  own text name. TODO: when the tooltip repeats that name, some screen
  readers read it twice; decide whether such tooltips should be hidden from
  screen readers.
- **Touch screens:** a tap doesn't open the tooltip. TODO: there is no way to
  see tooltip text on touch devices; decide what replaces it there.
- **Keyboard shortcuts:** the tooltip leaves room for a keyboard-key element
  after the text. TODO: the library has no keyboard-key component yet, so this
  can't be used.

## Tokens used

The tooltip swaps the page's text and background colours: near-black with
white text in the light theme, near-white with near-black text in the dark
theme. It has the same contrast as body text in both themes.

| Token          | Used for                                                                                |
| -------------- | --------------------------------------------------------------------------------------- |
| `--foreground` | Tooltip fill and arrow                                                                  |
| `--background` | Tooltip text                                                                            |
| `--radius`     | Corner shape (1.8 × `--radius`, 18px by default, which makes a one-line tooltip a pill) |
| `--font-sans`  | Font family, which the consuming app provides (Geist in Storybook)                      |

Fixed type and spacing, the same in both themes: 12px text with a 16px line
height, 12px padding left and right, 6px top and bottom, a 6px gap between
items inside, 320px maximum width, and a 10px arrow with slightly rounded
corners. These come from the default type and spacing scale, not from design
tokens.

## Example

From the Tooltip › Icon Toolbar story: icon-only toolbar buttons, each with a
text name for screen readers and the same name in a tooltip.

```tsx
<>
  {[
    { label: "Bold", Icon: Bold },
    { label: "Italic", Icon: Italic },
    { label: "Underline", Icon: Underline },
  ].map(({ label, Icon }) => (
    <Tooltip key={label}>
      <TooltipTrigger asChild>
        <Button variant="ghost" size="icon" aria-label={label}>
          <Icon />
        </Button>
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  ))}
</>
```
