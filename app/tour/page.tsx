"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, Maximize2, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { artworks } from "@/lib/data"

const rooms = [
  {
    id: 1,
    name: "Classical Wing",
    description: "Featuring masterpieces from the Renaissance and Baroque periods",
    artworks: artworks.filter((a) => ["1", "3", "6"].includes(a.id)),
    color: "from-amber-900/20 to-background",
  },
  {
    id: 2,
    name: "Modern Gallery",
    description: "Bold contemporary works pushing the boundaries of expression",
    artworks: artworks.filter((a) => ["2", "7", "8"].includes(a.id)),
    color: "from-indigo-900/20 to-background",
  },
  {
    id: 3,
    name: "Digital Pavilion",
    description: "Cutting-edge digital art and new media installations",
    artworks: artworks.filter((a) => ["4", "5"].includes(a.id)),
    color: "from-cyan-900/20 to-background",
  },
]

export default function VirtualTourPage() {
  const [currentRoom, setCurrentRoom] = useState(0)
  const [selectedArtwork, setSelectedArtwork] = useState<string | null>(null)
  const room = rooms[currentRoom]

  const nextRoom = () => setCurrentRoom((c) => (c + 1) % rooms.length)
  const prevRoom = () =>
    setCurrentRoom((c) => (c - 1 + rooms.length) % rooms.length)

  const selectedArt = selectedArtwork
    ? artworks.find((a) => a.id === selectedArtwork)
    : null

  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-20 pb-12">
        <div className="mx-auto max-w-7xl px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h1 className="font-serif text-4xl font-bold text-foreground md:text-5xl">
              Virtual Gallery Tour
            </h1>
            <p className="mt-2 text-muted-foreground text-lg">
              Walk through our curated gallery rooms
            </p>
          </motion.div>

          {/* Room Navigation */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <Button
              variant="outline"
              size="icon"
              className="rounded-full"
              onClick={prevRoom}
              aria-label="Previous room"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <div className="flex gap-2">
              {rooms.map((r, i) => (
                <button
                  key={r.id}
                  onClick={() => setCurrentRoom(i)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                    i === currentRoom
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-muted-foreground hover:bg-secondary/80"
                  }`}
                >
                  {r.name}
                </button>
              ))}
            </div>
            <Button
              variant="outline"
              size="icon"
              className="rounded-full"
              onClick={nextRoom}
              aria-label="Next room"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          {/* Room View */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentRoom}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="mt-8"
            >
              <div
                className={`relative rounded-3xl bg-gradient-to-b ${room.color} border border-border overflow-hidden`}
              >
                <div className="p-8">
                  <h2 className="font-serif text-2xl font-bold text-foreground">
                    {room.name}
                  </h2>
                  <p className="text-muted-foreground">{room.description}</p>
                </div>

                {/* Gallery Floor */}
                <div className="relative px-8 pb-8">
                  <div className="flex items-end justify-center gap-6 flex-wrap">
                    {room.artworks.map((art, i) => (
                      <motion.div
                        key={art.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: i * 0.15 }}
                        className="group cursor-pointer"
                        onClick={() => setSelectedArtwork(art.id)}
                      >
                        {/* Frame */}
                        <div className="relative rounded-lg border-4 border-accent/30 shadow-2xl overflow-hidden bg-card p-1">
                          <div className="relative w-48 h-60 md:w-56 md:h-72 overflow-hidden rounded">
                            <Image
                              src={art.image}
                              alt={art.title}
                              fill
                              className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          </div>
                          {/* Hover overlay */}
                          <div className="absolute inset-0 flex items-center justify-center bg-foreground/0 transition-colors group-hover:bg-foreground/20 rounded-lg">
                            <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                              <div className="rounded-full bg-background/90 p-2">
                                <Maximize2 className="h-4 w-4 text-foreground" />
                              </div>
                              <div className="rounded-full bg-background/90 p-2">
                                <Info className="h-4 w-4 text-foreground" />
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* Plaque */}
                        <div className="mt-3 text-center">
                          <p className="text-sm font-semibold text-foreground">
                            {art.title}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {art.artist}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Artwork Detail Modal */}
          <AnimatePresence>
            {selectedArt && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/50 p-4"
                onClick={() => setSelectedArtwork(null)}
              >
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  className="glass-card max-w-2xl w-full rounded-2xl p-6 overflow-hidden"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden">
                    <Image
                      src={selectedArt.image}
                      alt={selectedArt.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <h3 className="mt-4 font-serif text-2xl font-bold text-foreground">
                    {selectedArt.title}
                  </h3>
                  <p className="text-muted-foreground">
                    by {selectedArt.artist}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {selectedArt.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xl font-bold text-primary">
                      ${selectedArt.price.toLocaleString()}
                    </span>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        className="rounded-full"
                        onClick={() => setSelectedArtwork(null)}
                      >
                        Close
                      </Button>
                      <Button asChild className="rounded-full">
                        <Link href={`/artwork/${selectedArt.id}`}>
                          View Details
                        </Link>
                      </Button>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <Footer />
    </main>
  )
}
