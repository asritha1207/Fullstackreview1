"use client"

import { motion } from "framer-motion"
import { Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { AnimatedSection } from "@/components/animated-section"
import { sales, monthlyRevenue } from "@/lib/data"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

const statusColors: Record<string, "default" | "secondary" | "destructive"> = {
  completed: "default",
  pending: "secondary",
  refunded: "destructive",
}

export default function SalesReportsPage() {
  return (
    <div className="p-6 lg:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="font-serif text-3xl font-bold text-foreground">
            Sales & Reports
          </h1>
          <p className="mt-1 text-muted-foreground">
            Track sales performance and revenue
          </p>
        </motion.div>
        <Button variant="outline" className="gap-2 rounded-full w-fit">
          <Download className="h-4 w-4" />
          Export Report
        </Button>
      </div>

      <AnimatedSection delay={0.1} className="mt-8">
        <div className="glass-card rounded-2xl p-6">
          <h2 className="font-serif text-xl font-semibold text-foreground">
            Revenue Trend
          </h2>
          <div className="mt-4 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyRevenue}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="var(--border)"
                />
                <XAxis
                  dataKey="month"
                  stroke="var(--muted-foreground)"
                  fontSize={12}
                />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "12px",
                    color: "var(--foreground)",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="var(--primary)"
                  strokeWidth={2}
                  dot={{ fill: "var(--primary)", r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </AnimatedSection>

      {/* Mobile cards */}
      <div className="mt-8 flex flex-col gap-4 lg:hidden">
        <h2 className="font-serif text-xl font-semibold text-foreground">
          Recent Sales
        </h2>
        {sales.map((sale, i) => (
          <motion.div
            key={sale.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="glass-card rounded-xl p-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-foreground">{sale.artworkTitle}</h3>
              <Badge variant={statusColors[sale.status]}>{sale.status}</Badge>
            </div>
            <div className="mt-2 flex items-center justify-between text-sm text-muted-foreground">
              <span>Buyer: {sale.buyer}</span>
              <span className="font-semibold text-foreground">${sale.price.toLocaleString()}</span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              {new Date(sale.date).toLocaleDateString()}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Desktop table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mt-8 hidden lg:block glass-card rounded-2xl overflow-hidden"
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Artwork</TableHead>
              <TableHead>Buyer</TableHead>
              <TableHead>Artist</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sales.map((sale) => (
              <TableRow key={sale.id}>
                <TableCell className="font-medium text-foreground">
                  {sale.artworkTitle}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {sale.buyer}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {sale.artist}
                </TableCell>
                <TableCell className="font-semibold text-foreground">
                  ${sale.price.toLocaleString()}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {new Date(sale.date).toLocaleDateString()}
                </TableCell>
                <TableCell>
                  <Badge variant={statusColors[sale.status]}>
                    {sale.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </motion.div>
    </div>
  )
}
