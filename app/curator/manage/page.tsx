"use client"

import { motion } from "framer-motion"
import { Edit, Trash2, Calendar } from "lucide-react"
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
import { exhibitions } from "@/lib/data"

const statusColors: Record<string, "default" | "secondary" | "destructive"> = {
  published: "default",
  draft: "secondary",
  ended: "destructive",
}

export default function ManageExhibitionsPage() {
  return (
    <div className="p-6 lg:p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="font-serif text-3xl font-bold text-foreground">
          Manage Exhibitions
        </h1>
        <p className="mt-1 text-muted-foreground">
          Edit, schedule, or remove your exhibitions
        </p>
      </motion.div>

      {/* Mobile cards */}
      <div className="mt-8 flex flex-col gap-4 lg:hidden">
        {exhibitions.map((exhibition, i) => (
          <motion.div
            key={exhibition.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="glass-card rounded-xl p-4"
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-serif font-semibold text-foreground">
                  {exhibition.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                  {exhibition.description}
                </p>
              </div>
              <Badge variant={statusColors[exhibition.status]}>
                {exhibition.status}
              </Badge>
            </div>
            <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
              <Calendar className="h-3 w-3" />
              {new Date(exhibition.startDate).toLocaleDateString()} -{" "}
              {new Date(exhibition.endDate).toLocaleDateString()}
            </div>
            <div className="mt-3 flex gap-2">
              <Button variant="outline" size="sm" className="gap-1 rounded-full flex-1">
                <Edit className="h-3 w-3" />
                Edit
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="gap-1 rounded-full text-destructive hover:text-destructive"
              >
                <Trash2 className="h-3 w-3" />
              </Button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Desktop table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mt-8 hidden lg:block glass-card rounded-2xl overflow-hidden"
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Exhibition</TableHead>
              <TableHead>Artworks</TableHead>
              <TableHead>Start Date</TableHead>
              <TableHead>End Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {exhibitions.map((exhibition) => (
              <TableRow key={exhibition.id}>
                <TableCell>
                  <div>
                    <span className="font-medium text-foreground">
                      {exhibition.title}
                    </span>
                    <p className="text-xs text-muted-foreground line-clamp-1 max-w-xs">
                      {exhibition.description}
                    </p>
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {exhibition.artworks.length}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {new Date(exhibition.startDate).toLocaleDateString()}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {new Date(exhibition.endDate).toLocaleDateString()}
                </TableCell>
                <TableCell>
                  <Badge variant={statusColors[exhibition.status]}>
                    {exhibition.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-1 rounded-full"
                    >
                      <Edit className="h-3 w-3" />
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8 rounded-full text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </motion.div>
    </div>
  )
}
