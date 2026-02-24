"use client"

import { use } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  Heart,
  ShoppingCart,
  ArrowLeft,
  Eye,
  Calendar,
  Ruler,
  Paintbrush,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ArtworkCard } from "@/components/artwork-card"
import { AnimatedSection } from "@/components/animated-section"
import { artworks } from "@/lib/data"

export default function ArtworkDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const artwork = artworks.find((a) => a.id === id)
  const related = artworks.filter(
    (a) => a.id !== id && a.category === artwork?.category
  )

  if (!artwork) {
    return (
      <main className="min-h-screen">
        <Navbar />
        <div className="flex items-center justify-center pt-32">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground">
              Artwork not found
            </h1>
            <Button asChild className="mt-4 rounded-full">
              <Link href="/gallery">Back to Gallery</Link>
            </Button>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-24 pb-12 px-4">
        <div className="mx-auto max-w-7xl">
          <Button
            asChild
            variant="ghost"
            className="mb-6 gap-2 rounded-full"
          >
            <Link href="/gallery">
              <ArrowLeft className="h-4 w-4" />
              Back to Gallery
            </Link>
          </Button>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative aspect-[4/5] overflow-hidden rounded-2xl"
            >
              <Image
                src={artwork.image}
                alt={artwork.title}
                fill
                className="object-cover"
                priority
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col"
            >
              <Badge variant="secondary" className="w-fit rounded-full">
                {artwork.category}
              </Badge>
              <h1 className="mt-3 font-serif text-4xl font-bold text-foreground md:text-5xl">
                {artwork.title}
              </h1>
              <p className="mt-2 text-lg text-muted-foreground">
                by{" "}
                <span className="font-medium text-foreground">
                  {artwork.artist}
                </span>
              </p>

              <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Eye className="h-4 w-4" /> {artwork.views} views
                </span>
                <span className="flex items-center gap-1">
                  <Heart className="h-4 w-4" /> {artwork.likes} likes
                </span>
              </div>

              <Separator className="my-6" />

              <p className="leading-relaxed text-muted-foreground">
                {artwork.description}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2 glass-card rounded-xl p-3">
                  <Calendar className="h-4 w-4 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Year</p>
                    <p className="text-sm font-medium text-foreground">
                      {artwork.year}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 glass-card rounded-xl p-3">
                  <Paintbrush className="h-4 w-4 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Medium</p>
                    <p className="text-sm font-medium text-foreground">
                      {artwork.medium}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 glass-card rounded-xl p-3 col-span-2">
                  <Ruler className="h-4 w-4 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Dimensions</p>
                    <p className="text-sm font-medium text-foreground">
                      {artwork.dimensions}
                    </p>
                  </div>
                </div>
              </div>

              <Separator className="my-6" />

              <div>
                <h3 className="font-serif text-lg font-semibold text-foreground">
                  Cultural History
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  {artwork.culturalHistory}
                </p>
              </div>

              <div className="mt-auto pt-8">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Price</p>
                    <p className="text-3xl font-bold text-primary">
                      ${artwork.price.toLocaleString()}
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      size="icon"
                      className="rounded-full h-12 w-12"
                      aria-label="Add to wishlist"
                    >
                      <Heart className="h-5 w-5" />
                    </Button>
                    {artwork.status === "available" ? (
                      <Button asChild size="lg" className="rounded-full gap-2 px-8">
                        <Link href={`/purchase/${artwork.id}`}>
                          <ShoppingCart className="h-4 w-4" />
                          Buy Now
                        </Link>
                      </Button>
                    ) : (
                      <Button size="lg" className="rounded-full px-8" disabled>
                        {artwork.status === "sold" ? "Sold" : "Pending"}
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {related.length > 0 && (
            <section className="mt-20">
              <AnimatedSection>
                <h2 className="font-serif text-3xl font-bold text-foreground">
                  Related Artworks
                </h2>
              </AnimatedSection>
              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {related.slice(0, 4).map((art, i) => (
                  <AnimatedSection key={art.id} delay={i * 0.1}>
                    <ArtworkCard artwork={art} />
                  </AnimatedSection>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
      <Footer />
    </main>
  )
}
