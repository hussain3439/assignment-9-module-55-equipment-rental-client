"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { ArrowRight, CalendarDays, CreditCard, Play, Search, ShieldCheck } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

type BannerProps = {
  youtubeVideoId?: string
  videoTitle?: string
}

const CATEGORIES = [
  "Construction Equipment",
  "Photography Equipment",
  "Event Equipment",
  "Electronics",
]

const BENEFITS = [
  { icon: ShieldCheck, label: "Approved listings" },
  { icon: CalendarDays, label: "Daily, weekly, monthly" },
  { icon: CreditCard, label: "Secure Stripe payment" },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

export function Banner({
  youtubeVideoId = "b23PY0J_MjY",
  videoTitle = "Why rent equipment",
}: BannerProps) {
  const router = useRouter()
  const [query, setQuery] = React.useState("")
  const [playing, setPlaying] = React.useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    router.push(`/all-equipments?search=${encodeURIComponent(query.trim())}`)
  }

  return (
    <section className="relative w-full overflow-hidden bg-background">
      {/* background glow decorations using brand colors */}
      <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-primary/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 -bottom-32 h-96 w-96 rounded-full bg-secondary/20 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
        {/* Left: content */}
        <motion.div
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.12 }}
          className="min-w-0 space-y-6"
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary"
          >
            <span className="h-2 w-2 rounded-full bg-primary" />
            Equipment Rental Platform
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="text-4xl leading-tight font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl"
          >
            Rent the right gear,{" "}
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              right when you need it
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            Browse equipment from owners, book for the days you need and pay
            securely online. No need to buy what you will use only once.
          </motion.p>

          <motion.form
            variants={fadeUp}
            onSubmit={handleSubmit}
            className="flex max-w-xl flex-col gap-2 rounded-2xl bg-card p-2 shadow-2xl sm:flex-row ring-1 ring-inset ring-foreground/10"
          >
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name or location"
              aria-label="Search equipment"
              className="h-12 flex-1 border-0 bg-transparent text-foreground shadow-none"
            />
            <Button
              type="submit"
              className="h-12 rounded-xl px-6"
            >
              <Search className="mr-2 h-4 w-4" />
              Search
            </Button>
          </motion.form>

          <motion.div variants={fadeUp} className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => (
              <Link
                key={category}
                href={`/all-equipments?category=${encodeURIComponent(category)}`}
                className="rounded-full border border-primary/30 px-3 py-1.5 text-xs text-primary transition hover:bg-primary/10 hover:text-primary"
              >
                {category}
              </Link>
            ))}
          </motion.div>

          <motion.div variants={fadeUp}>
            <Link
              href="/all-equipments"
              className="group inline-flex items-center gap-2 font-semibold text-primary hover:text-primary/90"
            >
              Explore all equipment
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </motion.div>

        {/* Right: video */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="min-w-0 space-y-4"
        >
          <div className="rounded-3xl border border-border/50 bg-card p-2 shadow-2xl">
            <div className="relative aspect-video overflow-hidden rounded-2xl bg-black">
              {playing ? (
                <iframe
                  className="absolute inset-0 h-full w-full"
                  src={`https://www.youtube.com/embed/${youtubeVideoId}?autoplay=1&rel=0`}
                  title={videoTitle}
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setPlaying(true)}
                  aria-label={`Play video: ${videoTitle}`}
                  className="group absolute inset-0 cursor-pointer"
                >
                  <Image
                    src={`https://img.youtube.com/vi/${youtubeVideoId}/hqdefault.jpg`}
                    alt={videoTitle}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/30">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-xl transition group-hover:scale-110">
                      <Play className="ml-1 h-6 w-6 fill-primary text-primary" />
                    </span>
                  </span>
                </button>
              )}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {BENEFITS.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-2 rounded-xl border border-border/50 bg-muted/50 p-3 text-xs text-primary"
              >
                <Icon className="h-5 w-5 shrink-0 text-primary" />
                {label}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Banner
