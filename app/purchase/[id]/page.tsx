"use client"

import { use, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowLeft, CreditCard, Lock, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Navbar } from "@/components/navbar"
import { artworks } from "@/lib/data"

export default function PurchasePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const artwork = artworks.find((a) => a.id === id)
  const [confirmed, setConfirmed] = useState(false)

  if (!artwork) {
    return (
      <main className="min-h-screen">
        <Navbar />
        <div className="flex items-center justify-center pt-32">
          <p className="text-muted-foreground">Artwork not found</p>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-24 pb-12 px-4">
        <div className="mx-auto max-w-4xl">
          <Button asChild variant="ghost" className="mb-6 gap-2 rounded-full">
            <Link href={`/artwork/${artwork.id}`}>
              <ArrowLeft className="h-4 w-4" />
              Back to Artwork
            </Link>
          </Button>

          <AnimatePresence mode="wait">
            {!confirmed ? (
              <motion.div
                key="checkout"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="grid grid-cols-1 gap-8 lg:grid-cols-2"
              >
                {/* Order Summary */}
                <div className="glass-card rounded-2xl p-6">
                  <h2 className="font-serif text-2xl font-bold text-foreground">
                    Order Summary
                  </h2>
                  <div className="mt-4 flex gap-4">
                    <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-xl">
                      <Image
                        src={artwork.image}
                        alt={artwork.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-foreground">
                        {artwork.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        by {artwork.artist}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {artwork.medium} | {artwork.dimensions}
                      </p>
                    </div>
                  </div>
                  <Separator className="my-4" />
                  <div className="flex flex-col gap-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span className="text-foreground">
                        ${artwork.price.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Shipping</span>
                      <span className="text-foreground">$50</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Insurance</span>
                      <span className="text-foreground">$120</span>
                    </div>
                    <Separator className="my-2" />
                    <div className="flex justify-between">
                      <span className="font-semibold text-foreground">
                        Total
                      </span>
                      <span className="text-xl font-bold text-primary">
                        ${(artwork.price + 170).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Payment Form */}
                <div className="glass-card rounded-2xl p-6">
                  <div className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5 text-primary" />
                    <h2 className="font-serif text-2xl font-bold text-foreground">
                      Payment
                    </h2>
                  </div>
                  <form className="mt-6 flex flex-col gap-4">
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="card-name">Cardholder Name</Label>
                      <Input
                        id="card-name"
                        placeholder="John Doe"
                        className="rounded-xl"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="card-number">Card Number</Label>
                      <Input
                        id="card-number"
                        placeholder="4242 4242 4242 4242"
                        className="rounded-xl"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-2">
                        <Label htmlFor="expiry">Expiry Date</Label>
                        <Input
                          id="expiry"
                          placeholder="MM/YY"
                          className="rounded-xl"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <Label htmlFor="cvv">CVV</Label>
                        <Input
                          id="cvv"
                          placeholder="123"
                          className="rounded-xl"
                        />
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="address">Shipping Address</Label>
                      <Input
                        id="address"
                        placeholder="123 Art Street, NY 10001"
                        className="rounded-xl"
                      />
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mt-2">
                      <Lock className="h-3 w-3" />
                      Your payment information is encrypted and secure
                    </div>
                    <Button
                      type="button"
                      size="lg"
                      className="rounded-full mt-2"
                      onClick={() => setConfirmed(true)}
                    >
                      Complete Purchase
                    </Button>
                  </form>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="confirmation"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mx-auto max-w-lg text-center"
              >
                <div className="glass-card rounded-2xl p-10">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{
                      type: "spring",
                      stiffness: 200,
                      damping: 15,
                      delay: 0.2,
                    }}
                  >
                    <CheckCircle2 className="mx-auto h-16 w-16 text-green-500" />
                  </motion.div>
                  <h2 className="mt-4 font-serif text-3xl font-bold text-foreground">
                    Order Confirmed!
                  </h2>
                  <p className="mt-2 text-muted-foreground">
                    Thank you for your purchase. Your artwork will be shipped
                    within 5-7 business days.
                  </p>
                  <div className="mt-6 glass-card rounded-xl p-4 text-left">
                    <div className="flex gap-4">
                      <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-lg">
                        <Image
                          src={artwork.image}
                          alt={artwork.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">
                          {artwork.title}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          by {artwork.artist}
                        </p>
                        <p className="mt-1 font-bold text-primary">
                          ${(artwork.price + 170).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
                    <Button asChild className="rounded-full">
                      <Link href="/gallery">Continue Browsing</Link>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      className="rounded-full"
                    >
                      <Link href="/">Go Home</Link>
                    </Button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </main>
  )
}
