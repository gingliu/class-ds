# Dialog

**Purpose:** shows a focused task or question on top of the page, and blocks
the page until people finish it or close the dialog.

## When to use

- **For a short task that needs full attention,** such as editing a few
  fields (the Dialog › Playground story) or making a decision, where people
  should stay on the current page.
- **To confirm an action that deletes or can't be undone** (the Dialog ›
  Confirm story). Ask the question in the title ("Delete this project?") and
  name the consequence in the description ("You can't undo it"). Give the
  confirming button the `destructive` Button variant and a verb label
  ("Delete"), so the meaning doesn't rest on red alone. TODO: there is no
  alert dialog version for confirmations; screen readers announce them as an
  ordinary dialog.
- **Always with a title.** The title names the dialog for screen readers. Make
  it short and specific: "Edit profile", not "Settings".
- **Usually with a description.** One or two sentences under the title that
  say what happens here. Screen readers read it when the dialog opens.
- **Opened by a button.** Use a `Button` as the dialog trigger, with a label
  that says what opens ("Edit profile", "Delete project").
- **Main action last in the footer.** Put Cancel first and the main action
  last, as in the Dialog › Playground story. On wide screens the main action
  ends up on the right; on narrow screens the buttons stack, with the main
  action on top. Use the `default` Button variant once, for the main action,
  and `outline` for Cancel.

## When not to use

- **For help text or a hint.** Use `Tooltip` for a short label on hover and
  focus.
- **For a message that needs no answer,** such as "Saved". TODO: the library
  has no toast or inline alert yet.
- **For long content.** The dialog doesn't scroll, so content taller than the
  screen gets cut off. Move long or multi-step tasks to their own page. TODO:
  decide on a maximum height and whether the body scrolls (for example in a
  `ScrollArea`).
- **For wide content** such as a large `Table`. The dialog has one width only.
  TODO: decide whether wider sizes are needed.
- **As a side panel people use alongside the page.** TODO: the library has no
  sheet or drawer, and a non-modal dialog (one that leaves the page usable) is
  neither styled nor shown in any story.
- **Without a way out.** Keep at least one visible button that closes the
  dialog: the corner X, Cancel, or the footer's built-in Close.

## Props and variants

Dialog is built from parts. Dialog has **no variants and no sizes**.

| Part               | What it's for                                                                                                    |
| ------------------ | ---------------------------------------------------------------------------------------------------------------- |
| Dialog             | Wraps everything and holds the open or closed state.                                                             |
| Dialog trigger     | The control that opens the dialog, usually a `Button` placed inside it with `asChild`.                           |
| Dialog content     | The panel itself. It brings the dark overlay behind it and the corner X button.                                  |
| Dialog header      | Groups the title and description, with 8px between them.                                                         |
| Dialog title       | The dialog's name, shown as a heading. Required.                                                                 |
| Dialog description | Muted text under the title that explains the dialog. Recommended. Links in it are underlined.                    |
| Dialog footer      | Holds the action buttons, in a row on the right on wide screens and stacked full width on narrow ones.           |
| Dialog close       | Closes the dialog when pressed. Wrap a `Button` in it with `asChild` for Cancel, or for an action that finishes. |

**Advanced:** the overlay and the portal (the layer the dialog renders into)
are also available as parts, for building your own dialog panel. Dialog
content already includes both, so don't add them next to it.

Props that matter:

| Prop                                 | On             | What it does                                                                                                | Default     |
| ------------------------------------ | -------------- | ----------------------------------------------------------------------------------------------------------- | ----------- |
| `open`, `onOpenChange`               | Dialog         | Control the dialog from your code, for example to keep it open while a save finishes.                       | –           |
| `defaultOpen`                        | Dialog         | Open on first render without controlling it.                                                                | `false`     |
| `showCloseButton`                    | Dialog content | Show the X button in the top-right corner.                                                                  | `true`      |
| `container`                          | Dialog content | Where the dialog is placed in the page. Set it to an element inside a light or dark area to use that theme. | end of page |
| `showCloseButton`                    | Dialog footer  | Add an `outline` "Close" button after your footer buttons.                                                  | `false`     |
| `onOpenAutoFocus`, `onEscapeKeyDown` | Dialog content | Change where focus starts when the dialog opens, or what Escape does.                                       | –           |
| `asChild`                            | trigger, close | Put the behaviour on your own single child element, such as a `Button`, instead of adding a plain button.   | `false`     |

**Themes:** by default the dialog renders at the end of the page, outside any
area that forces a light or dark theme, so it uses the page's theme. To match
a themed area, pass `container`.

TODO: the footer's built-in Close button always comes after your buttons. In
the Dialog › Confirm story that puts Close in the main-action spot (right, or
top when stacked) and Delete before it, the reverse of Button's "main action
last" rule; decide whether to reorder the story or the footer.

### Size and layout

| Measure                    | Value                                                                          |
| -------------------------- | ------------------------------------------------------------------------------ |
| Width                      | Screen width minus 16px on each side; at most 448px on screens 640px and wider |
| Position                   | Centred on the screen                                                          |
| Padding                    | 24px                                                                           |
| Space between sections     | 24px between header, body and footer                                           |
| Corners                    | 26px radius (2.6 × `--radius`)                                                 |
| Title                      | 16px, medium weight (500), line height equal to the font size                  |
| Body and description text  | 14px                                                                           |
| Corner X button            | 32×32, 16px from the top and right edges                                       |
| Gap between footer buttons | 8px                                                                            |

TODO: the header leaves no room for the corner X, so a long title can run
underneath it.

### States and behaviour

Focus, keyboard and dismissal behaviour come from the underlying Radix
dialog.

- **Opening:** the overlay fades in and the panel fades in while growing from
  95% to full size, over 100ms.
- **Initial focus:** moves to the first focusable element inside the dialog
  (links are skipped). In the Dialog › Playground story that is the Name
  field. TODO: in the Dialog › Confirm story focus starts on Delete; the
  WAI-ARIA dialog pattern recommends starting on the least destructive
  action, such as Cancel.
- **While open:** Tab and Shift+Tab cycle through the dialog only. The rest of
  the page is hidden from screen readers, can't be clicked, and doesn't
  scroll.
- **Closing:** Escape, a click or tap on the overlay, the corner X, or any
  close part closes the dialog. A right-click outside doesn't.
- **After closing:** focus returns to the trigger.
- **Screen readers:** announce the dialog by its title and read the
  description. TODO: nothing warns when the title is missing, and there is no
  documented way to give a dialog a name without a visible title.
- **Corner X:** a `ghost` icon button with the screen-reader name "Close".
  TODO: it shows no tooltip, unlike the rule for other icon-only buttons.
- **Saving:** a button wrapped in Dialog close closes the dialog at once.
  TODO: there is no loading state for actions that take time; control the
  dialog with `open` and `onOpenChange` to keep it open until they finish.

## Tokens used

The same tokens drive light and dark themes; only their values change.

| Token                  | Used for                                                               |
| ---------------------- | ---------------------------------------------------------------------- |
| `--overlay`            | Dims the page behind the dialog (black at 80% in both themes)          |
| `--popover`            | Panel fill                                                             |
| `--popover-foreground` | Title and body text                                                    |
| `--muted-foreground`   | Description text (5.1:1 on the panel in light mode, 6.9:1 in dark)     |
| `--foreground`         | Faint 1px edge around the panel (5%); description links on hover       |
| `--radius`             | Corner shape (2.6 × `--radius`)                                        |
| `--font-heading`       | Title font, which the consuming app provides (Geist Mono in Storybook) |

The corner X and the footer's Close button are Buttons and use the `ghost`
and `outline` tokens listed for Button.

In light mode the panel and the page are both white, so the panel stands out
through the overlay and its faint edge. In dark mode the panel is lighter than
the page.

The overlay also blurs the page by 4px where the browser supports it.

## Example

From the Dialog › Playground story: a dialog that edits a profile, with a
title, a description, two fields and a footer with Cancel and the main action.

```tsx
<Dialog>
  <DialogTrigger asChild>
    <Button variant="outline">Edit profile</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Edit profile</DialogTitle>
      <DialogDescription>
        Change your name and email, then save.
      </DialogDescription>
    </DialogHeader>
    <div style={{ display: "grid", gap: "0.5rem" }}>
      <Label htmlFor="name">Name</Label>
      <Input id="name" defaultValue="Alex Morgan" />
    </div>
    <div style={{ display: "grid", gap: "0.5rem" }}>
      <Label htmlFor="email">Email</Label>
      <Input id="email" type="email" defaultValue="alex@example.com" />
    </div>
    <DialogFooter>
      <DialogClose asChild>
        <Button variant="outline">Cancel</Button>
      </DialogClose>
      <DialogClose asChild>
        <Button>Save changes</Button>
      </DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>
```
