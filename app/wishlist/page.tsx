"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Heart, Trash2, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { AnimatedSection } from "@/components/animated-section"
import { artworks } from "@/lib/data"

export default function WishlistPage() {
  const wishlistItems = artworks.slice(0, 4)

  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-24 pb-12 px-4">
        <div className="mx-auto max-w-7xl">
          <AnimatedSection>
            <div className="flex items-center gap-3">
              <Heart className="h-8 w-8 text-primary" />
              <h1 className="font-serif text-4xl font-bold text-foreground">
                My Wishlist
              </h1>
            </div>
            <p className="mt-2 text-muted-foreground text-lg">
              {wishlistItems.length} saved artworks
            </p>
          </AnimatedSection>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {wishlistItems.map((art, i) => (
              <motion.div
                key={art.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="glass-card rounded-xl overflow-hidden group"
              >
                <Link href={`/artwork/${art.id}`}>
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image
                      src={art.image}
                      alt={art.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </Link>
                <div className="p-4">
                  <h3 className="font-serif text-lg font-semibold text-foreground">
                    {art.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{art.artist}</p>
                  <p className="mt-2 font-bold text-primary">
                    ${art.price.toLocaleString()}
                  </p>
                  <div className="mt-3 flex gap-2">
                    {art.status === "available" && (
                      <Button
                        asChild
                        size="sm"
                        className="gap-1 rounded-full flex-1"
                      >
                        <Link href={`/purchase/${art.id}`}>
                          <ShoppingCart className="h-3 w-3" />
                          Buy
                        </Link>
                      </Button>
                    )}
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8 rounded-full text-destructive hover:text-destructive"
                      aria-label="Remove from wishlist"
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {wishlistItems.length === 0 && (
            <div className="mt-16 text-center">
              <Heart className="mx-auto h-16 w-16 text-muted-foreground/30" />
              <h2 className="mt-4 font-serif text-2xl font-bold text-foreground">
                Your wishlist is empty
              </h2>
              <p className="mt-2 text-muted-foreground">
                Start exploring and save artworks you love
              </p>
              <Button asChild className="mt-4 rounded-full">
                <Link href="/gallery">Explore Gallery</Link>
              </Button>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </main>
  )
}
