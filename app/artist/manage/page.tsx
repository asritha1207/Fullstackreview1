"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Edit, Trash2 } from "lucide-react"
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
import { artworks } from "@/lib/data"

export default function ManageArtworksPage() {
  const myArtworks = artworks.slice(0, 5)

  return (
    <div className="p-6 lg:p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="font-serif text-3xl font-bold text-foreground">
          Manage Artworks
        </h1>
        <p className="mt-1 text-muted-foreground">
          View, edit, and manage your uploaded artworks
        </p>
      </motion.div>

      {/* Mobile cards */}
      <div className="mt-8 flex flex-col gap-4 lg:hidden">
        {myArtworks.map((art, i) => (
          <motion.div
            key={art.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="glass-card rounded-xl p-4"
          >
            <div className="flex gap-4">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg">
                <Image
                  src={art.image}
                  alt={art.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-foreground truncate">
                  {art.title}
                </h3>
                <p className="text-sm text-muted-foreground">{art.category}</p>
                <p className="text-sm font-semibold text-primary mt-1">
                  ${art.price.toLocaleString()}
                </p>
              </div>
              <Badge
                variant={
                  art.status === "sold"
                    ? "destructive"
                    : art.status === "available"
                      ? "default"
                      : "secondary"
                }
                className="h-fit"
              >
                {art.status}
              </Badge>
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
              <TableHead>Artwork</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Views</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {myArtworks.map((art) => (
              <TableRow key={art.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="relative h-12 w-12 overflow-hidden rounded-lg">
                      <Image
                        src={art.image}
                        alt={art.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <span className="font-medium text-foreground">
                      {art.title}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {art.category}
                </TableCell>
                <TableCell className="font-semibold text-foreground">
                  ${art.price.toLocaleString()}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {art.views}
                </TableCell>
                <TableCell>
                  <Badge
                    variant={
                      art.status === "sold"
                        ? "destructive"
                        : art.status === "available"
                          ? "default"
                          : "secondary"
                    }
                  >
                    {art.status}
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
