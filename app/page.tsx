"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  ArrowRight,
  Palette,
  Box,
  Monitor,
  Star,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { AnimatedSection } from "@/components/animated-section"
import { ArtworkCard } from "@/components/artwork-card"
import { artworks, testimonials, categories } from "@/lib/data"

const categoryIcons: Record<string, React.ReactNode> = {
  Palette: <Palette className="h-8 w-8" />,
  Box: <Box className="h-8 w-8" />,
  Monitor: <Monitor className="h-8 w-8" />,
}

function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/hero-gallery.jpg"
          alt="Art gallery interior"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center pt-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="font-serif text-5xl font-bold leading-tight tracking-tight text-foreground md:text-7xl lg:text-8xl text-balance">
            Explore Art Like Never Before
          </h1>
        </motion.div>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl"
        >
          Discover virtual galleries, dive into cultural history, and acquire
          extraordinary artworks from talented artists around the globe.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Button asChild size="lg" className="gap-2 rounded-full px-8">
            <Link href="/gallery">
              Explore Gallery
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="gap-2 rounded-full px-8"
          >
            <Link href="/tour">Start Virtual Tour</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}

function FeaturedCarousel() {
  const [current, setCurrent] = useState(0)
  const featured = artworks.slice(0, 4)

  const next = () => setCurrent((c) => (c + 1) % featured.length)
  const prev = () => setCurrent((c) => (c - 1 + featured.length) % featured.length)

  return (
    <section className="py-24 px-4">
      <div className="mx-auto max-w-7xl">
        <AnimatedSection>
          <h2 className="font-serif text-4xl font-bold text-foreground md:text-5xl text-center text-balance">
            Featured Artworks
          </h2>
          <p className="mt-3 text-center text-muted-foreground text-lg">
            Handpicked masterpieces from our collection
          </p>
        </AnimatedSection>

        <div className="relative mt-12">
          <div className="overflow-hidden rounded-2xl">
            <motion.div
              key={current}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="relative aspect-[16/9] md:aspect-[21/9]"
            >
              <Image
                src={featured[current].image}
                alt={featured[current].title}
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/40 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 md:p-12">
                <span className="text-xs font-medium uppercase tracking-widest text-primary">
                  {featured[current].category}
                </span>
                <h3 className="mt-2 font-serif text-3xl font-bold text-foreground md:text-4xl">
                  {featured[current].title}
                </h3>
                <p className="mt-1 text-muted-foreground">
                  by {featured[current].artist}
                </p>
                <p className="mt-4 text-2xl font-bold text-primary">
                  ${featured[current].price.toLocaleString()}
                </p>
              </div>
            </motion.div>
          </div>
          <div className="mt-6 flex items-center justify-center gap-4">
            <Button
              variant="outline"
              size="icon"
              className="rounded-full"
              onClick={prev}
              aria-label="Previous artwork"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <div className="flex gap-2">
              {featured.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === current
                      ? "w-8 bg-primary"
                      : "w-2 bg-muted-foreground/30"
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
            <Button
              variant="outline"
              size="icon"
              className="rounded-full"
              onClick={next}
              aria-label="Next artwork"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

function CategoriesSection() {
  return (
    <section className="py-24 px-4 bg-secondary/30">
      <div className="mx-auto max-w-7xl">
        <AnimatedSection>
          <h2 className="font-serif text-4xl font-bold text-foreground md:text-5xl text-center text-balance">
            Browse Categories
          </h2>
          <p className="mt-3 text-center text-muted-foreground text-lg">
            Find art that speaks to your soul
          </p>
        </AnimatedSection>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {categories.map((cat, i) => (
            <AnimatedSection key={cat.name} delay={i * 0.15}>
              <Link href={`/gallery?category=${cat.name}`}>
                <motion.div
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="glass-card flex flex-col items-center rounded-2xl p-8 text-center transition-shadow hover:shadow-lg cursor-pointer"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    {categoryIcons[cat.icon]}
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-semibold text-foreground">
                    {cat.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {cat.count} artworks
                  </p>
                </motion.div>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}

function TestimonialsSection() {
  return (
    <section className="py-24 px-4">
      <div className="mx-auto max-w-7xl">
        <AnimatedSection>
          <h2 className="font-serif text-4xl font-bold text-foreground md:text-5xl text-center text-balance">
            What Our Community Says
          </h2>
        </AnimatedSection>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <AnimatedSection key={t.name} delay={i * 0.15}>
              <div className="glass-card rounded-2xl p-6">
                <div className="flex gap-1">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star
                      key={j}
                      className="h-4 w-4 fill-accent text-accent"
                    />
                  ))}
                </div>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  {`"${t.text}"`}
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                    {t.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {t.name}
                    </p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function LandingPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <FeaturedCarousel />
      <CategoriesSection />

      {/* Gallery Preview */}
      <section className="py-24 px-4 bg-secondary/30">
        <div className="mx-auto max-w-7xl">
          <AnimatedSection>
            <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
              <div>
                <h2 className="font-serif text-4xl font-bold text-foreground md:text-5xl text-balance">
                  Latest Artworks
                </h2>
                <p className="mt-2 text-muted-foreground text-lg">
                  Fresh additions to our ever-growing collection
                </p>
              </div>
              <Button asChild variant="outline" className="rounded-full gap-2">
                <Link href="/gallery">
                  View All
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </AnimatedSection>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {artworks.slice(0, 4).map((art, i) => (
              <AnimatedSection key={art.id} delay={i * 0.1}>
                <ArtworkCard artwork={art} priority={i < 2} />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <TestimonialsSection />

      {/* CTA Section */}
      <section className="py-24 px-4">
        <div className="mx-auto max-w-4xl text-center">
          <AnimatedSection>
            <h2 className="font-serif text-4xl font-bold text-foreground md:text-5xl text-balance">
              Ready to Start Your Art Journey?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Join thousands of art lovers and creators on Artivista
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild size="lg" className="rounded-full px-8 gap-2">
                <Link href="/signup">
                  Get Started Free
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-full px-8"
              >
                <Link href="/gallery">Browse Gallery</Link>
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </main>
  )
}
