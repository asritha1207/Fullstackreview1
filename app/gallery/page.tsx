"use client"

import { useState, useMemo } from "react"
import { motion } from "framer-motion"
import { Search, SlidersHorizontal } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ArtworkCard } from "@/components/artwork-card"
import { AnimatedSection } from "@/components/animated-section"
import { artworks } from "@/lib/data"

export default function GalleryPage() {
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("all")
  const [sort, setSort] = useState("newest")
  const [showFilters, setShowFilters] = useState(false)

  const filtered = useMemo(() => {
    let result = [...artworks]

    if (search) {
      const q = search.toLowerCase()
      result = result.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.artist.toLowerCase().includes(q)
      )
    }
    if (category !== "all") {
      result = result.filter((a) => a.category === category)
    }
    if (sort === "price-low") result.sort((a, b) => a.price - b.price)
    if (sort === "price-high") result.sort((a, b) => b.price - a.price)
    if (sort === "popular") result.sort((a, b) => b.views - a.views)

    return result
  }, [search, category, sort])

  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-24 pb-12 px-4">
        <div className="mx-auto max-w-7xl">
          <AnimatedSection>
            <h1 className="font-serif text-4xl font-bold text-foreground md:text-5xl text-balance">
              Explore Gallery
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
              Discover extraordinary artworks from talented artists worldwide
            </p>
          </AnimatedSection>

          <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search artworks or artists..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 rounded-full"
              />
            </div>
            <Button
              variant="outline"
              className="gap-2 rounded-full md:hidden"
              onClick={() => setShowFilters(!showFilters)}
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </Button>
            <div
              className={`flex flex-col gap-3 sm:flex-row ${showFilters ? "flex" : "hidden md:flex"}`}
            >
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="w-full sm:w-[160px] rounded-full">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="Paintings">Paintings</SelectItem>
                  <SelectItem value="Sculptures">Sculptures</SelectItem>
                  <SelectItem value="Digital Art">Digital Art</SelectItem>
                </SelectContent>
              </Select>
              <Select value={sort} onValueChange={setSort}>
                <SelectTrigger className="w-full sm:w-[160px] rounded-full">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="popular">Most Popular</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="mt-4 text-sm text-muted-foreground">
            {filtered.length} artwork{filtered.length !== 1 ? "s" : ""} found
          </div>

          <motion.div
            layout
            className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {filtered.map((art, i) => (
              <AnimatedSection key={art.id} delay={i * 0.05}>
                <ArtworkCard artwork={art} priority={i < 4} />
              </AnimatedSection>
            ))}
          </motion.div>

          {filtered.length === 0 && (
            <div className="mt-16 text-center">
              <p className="text-lg font-medium text-muted-foreground">
                No artworks found matching your criteria
              </p>
              <Button
                variant="outline"
                className="mt-4 rounded-full"
                onClick={() => {
                  setSearch("")
                  setCategory("all")
                  setSort("newest")
                }}
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </main>
  )
}
