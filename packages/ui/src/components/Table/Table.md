# Table

**Purpose:** shows data in rows and columns, so people can read across a row
and compare values down a column.

## When to use

- **For data that has columns.** Each row is one item (an invoice, a user, an
  order) and each column is one property of it (status, method, amount).
- **To compare values across many items.** Amounts, dates and statuses line
  up, so people can scan a column.
- **With a caption.** Give every table a caption that says what it lists. It
  shows below the table, and screen readers use it as the table's name.
- **With a header row.** Put a header cell at the top of every column. Screen
  readers read the column header with each cell, so people know which value
  they are on.
- **With header cells for rows too,** when the first column names the row
  (for example, a person's name). Make that first cell a header cell and set
  `scope="row"` on it. Header cells in the header row work as column headers
  without extra settings.
- **With a footer for totals or summaries.** The footer sits under the body
  on a faint muted fill, in medium weight. The Table › Playground story shows a
  total.
- **With small components inside cells,** such as a `Badge` for a status or a
  `ghost` `Button` for a row action. A cell that holds only a checkbox drops
  its right padding, so a checkbox column stays narrow.
- **In narrow spaces.** When the table is wider than its parent, it scrolls
  sideways inside its own frame, and the page doesn't (the Table › Overflow
  story). Cell text never wraps, so long values make the table wider instead
  of taller.

## When not to use

- **For page layout.** Don't use a table to place content in columns. Use a
  layout grid. Screen readers announce rows and columns, which confuses
  people when the content isn't data.
- **For a simple list.** If each item has only one value, use a list.
- **For a spreadsheet-like grid** where people move between cells with the
  arrow keys or edit values in place. Table is a plain data table: the
  keyboard reaches only the controls inside it. TODO: there is no grid
  component with cell-by-cell keyboard navigation.
- **For long text.** Cells don't wrap, so a paragraph in a cell makes the
  table very wide. Shorten the text, or link to a detail page.
- **For large data sets that need sorting or paging.** TODO: Table has no
  sorting; decide whether column headers get a sort control and how the sort
  order is announced. TODO: there is no pagination; decide what shows when a
  table has more rows than fit on one page.
- **As an empty table.** TODO: there is no empty state; decide what a table
  with no rows shows (a message row, or a separate empty-state component).
- **To show a table on small screens without planning for it.** The table
  only scrolls sideways. TODO: decide the responsive behaviour, such as
  hiding columns or stacking rows as cards on narrow screens.

## Props and variants

Table has **no variants and no sizes**. It is built from parts, and each
part accepts every attribute of the HTML table element it renders, such as
`colSpan` on a cell or `scope` on a header cell.

| Part        | What it is for                                                                                                                                                       |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Table       | The whole table. Fills the width of its parent. Text is 14px. Sits in a frame that scrolls sideways when the table is wider than the parent.                         |
| Caption     | Says what the table lists. Shown below the table, 16px under it, in 14px muted text. Also the table's name for screen readers.                                       |
| Header      | Holds the header row with the column names. Its row has a 1px line underneath.                                                                                       |
| Body        | Holds the data rows. The last row has no line underneath.                                                                                                            |
| Footer      | Holds totals or summaries. 1px line above it, faint muted fill, medium-weight text. The last row has no line underneath.                                             |
| Row         | One row of cells. 1px line underneath. Changes fill on hover and in the states below.                                                                                |
| Header cell | Names a column, or a row with `scope="row"`. 48px tall, 12px padding left and right, left-aligned, medium weight, no wrapping. Holding a checkbox: no right padding. |
| Cell        | One value. 12px padding on every side, centred vertically, no wrapping. Holding a checkbox: no right padding.                                                        |

Settings you pass to Table go to the table itself, not to the scrolling frame
around it.

Text is left-aligned. To right-align a numeric column, set the alignment on
each header cell and cell in that column, as the stories do. TODO: there is
no built-in setting for column alignment.

### Row states

The Table › Row States story shows each state.

| State    | Looks like                           | When                                            |
| -------- | ------------------------------------ | ----------------------------------------------- |
| Rest     | No fill, 1px line underneath         | Default                                         |
| Hover    | Faint muted fill (fades in)          | The pointer is over the row                     |
| Expanded | Faint muted fill, same as hover      | A control in the row has its menu or panel open |
| Selected | Full muted fill, stronger than hover | The row is marked as selected                   |

TODO: document how to mark a row as selected, without relying on markup
details.

TODO: Table has no built-in row selection (no checkbox column, no
select-all); decide whether it should.

TODO: the selected state shows only as a fill change, and that fill is close
to the page colour (1.12:1 in light mode, 1.28:1 in dark mode). It is hard to
see, and it doesn't tell screen readers the row is selected (WCAG 1.4.1,
1.4.11, 4.1.2). Pair it with a checkbox or another visible, announced
marker.

### Accessibility

- The caption and header cells are real HTML table parts, so screen readers
  can name the table and read headers with each cell. Use them; don't fake a
  header row with bold body cells.
- Caption text meets WCAG 1.4.3 contrast: 5.1:1 in light mode, 7.7:1 in dark
  mode.
- TODO: when the table overflows sideways, keyboard users can't focus the
  scrolling frame, so they can't scroll it to reach hidden columns (WCAG
  2.1.1; axe reports `scrollable-region-focusable`). The frame can't be fixed
  from outside, because settings go to the table, not the frame.

## Tokens used

The same tokens drive light and dark themes; only their values change.

| Token                | Used for                                                                 |
| -------------------- | ------------------------------------------------------------------------ |
| `--border`           | The 1px line under each row and above the footer                         |
| `--muted`            | Selected row fill; at 50% for hover, expanded rows and the footer fill   |
| `--foreground`       | Header cell text; other text takes the page's text colour, normally this |
| `--muted-foreground` | Caption text                                                             |
| `--font-sans`        | Font family, which the consuming app provides (Geist in Storybook)       |

Type and spacing come from the default scale, not from design tokens: 14px
text, medium weight (500) in header cells and the footer, 12px cell padding,
48px header cells.

## Example

From the Table › Playground story: an invoice table with a caption, header,
two body rows and a total in the footer.

```tsx
<Table>
  <TableCaption>A list of your recent invoices.</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead>Invoice</TableHead>
      <TableHead>Status</TableHead>
      <TableHead>Method</TableHead>
      <TableHead style={{ textAlign: "right" }}>Amount</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell style={{ fontWeight: 500 }}>INV001</TableCell>
      <TableCell>
        <Badge variant="secondary">Paid</Badge>
      </TableCell>
      <TableCell>Credit card</TableCell>
      <TableCell style={{ textAlign: "right" }}>$250.00</TableCell>
    </TableRow>
    <TableRow>
      <TableCell style={{ fontWeight: 500 }}>INV002</TableCell>
      <TableCell>
        <Badge variant="outline">Pending</Badge>
      </TableCell>
      <TableCell>PayPal</TableCell>
      <TableCell style={{ textAlign: "right" }}>$150.00</TableCell>
    </TableRow>
  </TableBody>
  <TableFooter>
    <TableRow>
      <TableCell colSpan={3}>Total</TableCell>
      <TableCell style={{ textAlign: "right" }}>$400.00</TableCell>
    </TableRow>
  </TableFooter>
</Table>
```
