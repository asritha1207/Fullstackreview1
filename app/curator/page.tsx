"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { FolderOpen, Eye, PlusCircle, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { StatsCard } from "@/components/stats-card"
import { AnimatedSection } from "@/components/animated-section"
import { exhibitions, artworks } from "@/lib/data"

const statusColors: Record<string, "default" | "secondary" | "destructive"> = {
  published: "default",
  draft: "secondary",
  ended: "destructive",
}

export default function CuratorDashboard() {
  return (
    <div className="p-6 lg:p-8">
      <AnimatedSection>
        <h1 className="font-serif text-3xl font-bold text-foreground">
          Curator Dashboard
        </h1>
        <p className="mt-1 text-muted-foreground">
          Manage your exhibitions and curated collections
        </p>
      </AnimatedSection>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatsCard
          title="Total Exhibitions"
          value={exhibitions.length}
          icon={FolderOpen}
          delay={0}
        />
        <StatsCard
          title="Published"
          value={exhibitions.filter((e) => e.status === "published").length}
          icon={Eye}
          delay={0.1}
        />
        <StatsCard
          title="Total Artworks Curated"
          value={exhibitions.reduce((s, e) => s + e.artworks.length, 0)}
          icon={Calendar}
          delay={0.2}
        />
      </div>

      <div className="mt-8">
        <Button asChild className="gap-2 rounded-full">
          <Link href="/curator/create">
            <PlusCircle className="h-4 w-4" />
            Create Exhibition
          </Link>
        </Button>
      </div>

      <AnimatedSection delay={0.2} className="mt-8">
        <h2 className="font-serif text-xl font-semibold text-foreground">
          Recent Exhibitions
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {exhibitions.map((exhibition, i) => {
            const exhibitionArtworks = exhibition.artworks
              .map((id) => artworks.find((a) => a.id === id))
              .filter(Boolean)

            return (
              <motion.div
                key={exhibition.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="glass-card rounded-2xl overflow-hidden"
              >
                <div className="relative h-40">
                  {exhibitionArtworks[0] && (
                    <Image
                      src={exhibitionArtworks[0].image}
                      alt={exhibition.title}
                      fill
                      className="object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                  <Badge
                    variant={statusColors[exhibition.status]}
                    className="absolute top-3 right-3"
                  >
                    {exhibition.status}
                  </Badge>
                </div>
                <div className="p-4">
                  <h3 className="font-serif text-lg font-semibold text-foreground">
                    {exhibition.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                    {exhibition.description}
                  </p>
                  <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                    <span>
                      {new Date(exhibition.startDate).toLocaleDateString()} -{" "}
                      {new Date(exhibition.endDate).toLocaleDateString()}
                    </span>
                    <span>{exhibition.artworks.length} artworks</span>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </AnimatedSection>
    </div>
  )
}
