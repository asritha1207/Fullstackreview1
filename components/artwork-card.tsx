"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Heart, Eye } from "lucide-react"
import type { Artwork } from "@/lib/data"

export function ArtworkCard({ artwork, priority = false }: { artwork: Artwork; priority?: boolean }) {
  return (
    <Link href={`/artwork/${artwork.id}`}>
      <motion.div
        whileHover={{ y: -6 }}
        transition={{ duration: 0.3 }}
        className="group glass-card overflow-hidden rounded-xl"
      >
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src={artwork.image}
            alt={artwork.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            priority={priority}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1 text-sm text-primary-foreground">
                <Eye className="h-3.5 w-3.5" />
                {artwork.views}
              </span>
              <span className="flex items-center gap-1 text-sm text-primary-foreground">
                <Heart className="h-3.5 w-3.5" />
                {artwork.likes}
              </span>
            </div>
          </div>
          {artwork.status === "sold" && (
            <div className="absolute top-3 right-3 rounded-full bg-destructive px-3 py-1 text-xs font-medium text-primary-foreground">
              Sold
            </div>
          )}
        </div>
        <div className="p-4">
          <h3 className="font-serif text-lg font-semibold text-foreground">
            {artwork.title}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">{artwork.artist}</p>
          <div className="mt-3 flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {artwork.category}
            </span>
            <span className="font-semibold text-primary">
              ${artwork.price.toLocaleString()}
            </span>
          </div>
        </div>
      </motion.div>
    </Link>
  )
}
