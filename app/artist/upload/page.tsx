"use client"

import { motion } from "framer-motion"
import { Upload, ImagePlus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function UploadArtworkPage() {
  return (
    <div className="p-6 lg:p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="font-serif text-3xl font-bold text-foreground">
          Upload Artwork
        </h1>
        <p className="mt-1 text-muted-foreground">
          Share your art with the world
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mt-8 max-w-2xl"
      >
        <form className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <Label>Artwork Image</Label>
            <div className="flex items-center justify-center rounded-2xl border-2 border-dashed border-border bg-secondary/30 p-12 text-center cursor-pointer transition-colors hover:border-primary/50 hover:bg-secondary/50">
              <div className="flex flex-col items-center gap-2">
                <ImagePlus className="h-10 w-10 text-muted-foreground" />
                <p className="text-sm font-medium text-muted-foreground">
                  Click or drag to upload your artwork
                </p>
                <p className="text-xs text-muted-foreground">
                  PNG, JPG, WEBP up to 10MB
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              placeholder="Enter artwork title"
              className="rounded-xl"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label>Category</Label>
              <Select>
                <SelectTrigger className="rounded-xl">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="paintings">Paintings</SelectItem>
                  <SelectItem value="sculptures">Sculptures</SelectItem>
                  <SelectItem value="digital">Digital Art</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="price">Price ($)</Label>
              <Input
                id="price"
                type="number"
                placeholder="0.00"
                className="rounded-xl"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Describe your artwork..."
              className="min-h-24 rounded-xl"
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="history">Cultural History</Label>
            <Textarea
              id="history"
              placeholder="Share the cultural context and history behind this piece..."
              className="min-h-24 rounded-xl"
            />
          </div>

          <Button type="button" className="gap-2 rounded-full w-fit" size="lg">
            <Upload className="h-4 w-4" />
            Submit Artwork
          </Button>
        </form>
      </motion.div>
    </div>
  )
}
