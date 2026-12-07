// app/not-found.tsx
// Shown automatically for any unknown URL (and when you call notFound()).

import Link from "next/link"
import { ArrowLeft, Compass, LayoutDashboard, Search, Settings } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"

const quickLinks = [
  {
    href: "/all-equipments",
    title: "Browse equipment",
    text: "Search and filter everything available to rent.",
    icon: Search,
  },
  {
    href: "/dashboard",
    title: "Your dashboard",
    text: "Check your rentals, favorites and profile.",
    icon: LayoutDashboard,
  },
  {
    href: "/#categories",
    title: "Explore categories",
    text: "Construction, photography, events and more.",
    icon: Compass,
  },
]

export default function NotFound() {
  return (
    <main className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden px-4 py-16">
      {/* soft background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.35] [background-image:linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />

      <div className="mx-auto w-full max-w-3xl text-center">
        {/* 4 [gear] 4 */}
        <div
          aria-hidden="true"
          className="flex items-center justify-center gap-2 text-[7rem] leading-none font-bold tracking-tighter text-foreground sm:gap-4 sm:text-[11rem]"
        >
          <span>4</span>
          <span className="flex size-[6rem] items-center justify-center rounded-full border-4 border-foreground sm:size-[9.5rem]">
            <Settings className="size-12 text-primary motion-safe:animate-[spin_12s_linear_infinite] sm:size-20" />
          </span>
          <span>4</span>
        </div>

        <h1 className="mt-8 text-2xl font-bold tracking-tight sm:text-4xl">
          This equipment is not in our inventory
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground sm:text-base">
          The page you are looking for may have been moved, removed, or the
          link may be typed incorrectly. Let us get you back on track.
        </p>

        {/* main actions */}
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/" className={buttonVariants({ size: "lg" })}>
            <ArrowLeft className="size-4" />
            Back to home
          </Link>
          <Link
            href="/all-equipments"
            className={buttonVariants({ size: "lg", variant: "outline" })}
          >
            Browse all equipment
          </Link>
        </div>

        {/* quick links */}
        <div className="mt-14 grid gap-4 text-left sm:grid-cols-3">
          {quickLinks.map(({ href, title, text, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="group rounded-2xl border bg-card p-5 transition-colors hover:border-primary/50 hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <div className="mb-3 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon className="size-5" />
              </div>
              <p className="font-semibold">{title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{text}</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}