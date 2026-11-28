import {
  Badge,
  Button,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@class-ds/ui"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { ChevronDown } from "lucide-react"

import guideline from "../../../packages/ui/src/components/Table/Table.md?raw"
import { usage } from "./docs-page"
import { Caption, forced, forcedStates } from "./helpers"

const invoices = [
  { id: "INV001", status: "Paid", method: "Credit card", amount: 250 },
  { id: "INV002", status: "Pending", method: "PayPal", amount: 150 },
  { id: "INV003", status: "Unpaid", method: "Bank transfer", amount: 350 },
  { id: "INV004", status: "Paid", method: "Credit card", amount: 450 },
  { id: "INV005", status: "Paid", method: "PayPal", amount: 550 },
] as const

const money = (amount: number) =>
  amount.toLocaleString("en-US", { style: "currency", currency: "USD" })

const end = { textAlign: "right" } as const

const meta = {
  title: "Components/Table",
  component: Table,
  subcomponents: {
    TableHeader,
    TableBody,
    TableFooter,
    TableRow,
    TableHead,
    TableCell,
    TableCaption,
  },
  tags: ["autodocs"],
  // Guideline: packages/ui/src/components/Table/Table.md
  parameters: usage({
    imports: [
      "Table",
      "TableCaption",
      "TableHeader",
      "TableBody",
      "TableFooter",
      "TableRow",
      "TableHead",
      "TableCell",
    ],
    guideline,
  }),
  argTypes: {
    children: { control: false },
  },
} satisfies Meta<typeof Table>

export default meta
type Story = StoryObj<typeof meta>

/** Header, body, footer and caption together. Rows highlight on hover. */
export const Playground: Story = {
  render: (args) => (
    <div style={{ width: "36rem" }}>
      <Table {...args}>
        <TableCaption>A list of your recent invoices.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Invoice</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Method</TableHead>
            <TableHead style={end}>Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.map((invoice) => (
            <TableRow key={invoice.id}>
              <TableCell style={{ fontWeight: 500 }}>{invoice.id}</TableCell>
              <TableCell>
                <Badge
                  variant={invoice.status === "Paid" ? "secondary" : "outline"}
                >
                  {invoice.status}
                </Badge>
              </TableCell>
              <TableCell>{invoice.method}</TableCell>
              <TableCell style={end}>{money(invoice.amount)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={3}>Total</TableCell>
            <TableCell style={end}>
              {money(invoices.reduce((sum, i) => sum + i.amount, 0))}
            </TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  ),
}

/**
 * Row backgrounds: hover, `data-state="selected"`, and a row that contains
 * an expanded control (`aria-expanded="true"`).
 */
export const RowStates: Story = {
  parameters: forcedStates,
  render: (args) => (
    <div style={{ width: "36rem" }}>
      <Table {...args}>
        <TableHeader>
          <TableRow>
            <TableHead>State</TableHead>
            <TableHead>Invoice</TableHead>
            <TableHead style={end}>Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>
              <Caption>rest</Caption>
            </TableCell>
            <TableCell>INV001</TableCell>
            <TableCell style={end}>{money(250)}</TableCell>
          </TableRow>
          <TableRow className={forced.hover}>
            <TableCell>
              <Caption>hover</Caption>
            </TableCell>
            <TableCell>INV002</TableCell>
            <TableCell style={end}>{money(150)}</TableCell>
          </TableRow>
          <TableRow data-state="selected">
            <TableCell>
              <Caption>selected</Caption>
            </TableCell>
            <TableCell>INV003</TableCell>
            <TableCell style={end}>{money(350)}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>
              <Caption>expanded</Caption>
            </TableCell>
            <TableCell>
              <Button variant="ghost" size="sm" aria-expanded>
                INV004
                <ChevronDown data-icon="inline-end" />
              </Button>
            </TableCell>
            <TableCell style={end}>{money(450)}</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  ),
}

/** In a narrow parent the table scrolls sideways inside its own wrapper. */
export const Overflow: Story = {
  render: (args) => (
    <div style={{ width: "20rem" }}>
      <Table {...args}>
        <TableHeader>
          <TableRow>
            <TableHead>Invoice</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Method</TableHead>
            <TableHead>Issued</TableHead>
            <TableHead style={end}>Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.map((invoice) => (
            <TableRow key={invoice.id}>
              <TableCell>{invoice.id}</TableCell>
              <TableCell>{invoice.status}</TableCell>
              <TableCell>{invoice.method}</TableCell>
              <TableCell>14 Nov 2026</TableCell>
              <TableCell style={end}>{money(invoice.amount)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  ),
}
