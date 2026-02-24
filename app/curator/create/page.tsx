"use client"

import Image from "next/image"
import { useState } from "react"
import { motion } from "framer-motion"
import { Check, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { artworks } from "@/lib/data"

export default function CreateExhibitionPage() {
  const [selected, setSelected] = useState<string[]>([])

  const toggle = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    )
  }

  return (
    <div className="p-6 lg:p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="font-serif text-3xl font-bold text-foreground">
          Create Exhibition
        </h1>
        <p className="mt-1 text-muted-foreground">
          Curate a new exhibition from available artworks
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mt-8 max-w-3xl"
      >
        <form className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <Label htmlFor="title">Exhibition Title</Label>
            <Input
              id="title"
              placeholder="Enter exhibition title"
              className="rounded-xl"
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Describe the theme and vision of this exhibition..."
              className="min-h-24 rounded-xl"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="start">Start Date</Label>
              <Input id="start" type="date" className="rounded-xl" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="end">End Date</Label>
              <Input id="end" type="date" className="rounded-xl" />
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <Label>
              Select Artworks ({selected.length} selected)
            </Label>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
              {artworks.map((art) => {
                const isSelected = selected.includes(art.id)
                return (
                  <button
                    key={art.id}
                    type="button"
                    onClick={() => toggle(art.id)}
                    className={`relative overflow-hidden rounded-xl border-2 transition-all ${
                      isSelected
                        ? "border-primary ring-2 ring-primary/30"
                        : "border-border hover:border-muted-foreground"
                    }`}
                  >
                    <div className="relative aspect-square">
                      <Image
                        src={art.image}
                        alt={art.title}
                        fill
                        className="object-cover"
                      />
                      {isSelected && (
                        <div className="absolute inset-0 flex items-center justify-center bg-primary/30">
                          <div className="rounded-full bg-primary p-1">
                            <Check className="h-4 w-4 text-primary-foreground" />
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="p-2">
                      <p className="text-xs font-medium text-foreground truncate">
                        {art.title}
                      </p>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          <Button
            type="button"
            className="gap-2 rounded-full w-fit"
            size="lg"
          >
            <Send className="h-4 w-4" />
            Publish Exhibition
          </Button>
        </form>
      </motion.div>
    </div>
  )
}
