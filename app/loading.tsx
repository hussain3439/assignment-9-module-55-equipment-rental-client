// app/loading.tsx
// One skeleton for the whole project. Next.js shows it automatically
// while any page (without its own loading.tsx) is fetching data.

// Small building block: a pulsing grey box (follows light/dark theme)
function Bone({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`rounded-md bg-muted motion-safe:animate-pulse ${className}`}
    />
  )
}

// One equipment card skeleton (same shape as the real card)
function CardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border bg-card">
      {/* image */}
      <Bone className="aspect-[4/3] w-full rounded-none" />

      <div className="space-y-4 p-5">
        {/* category + rental type badges */}
        <div className="flex gap-2">
          <Bone className="h-5 w-20 rounded-full" />
          <Bone className="h-5 w-16 rounded-full" />
        </div>

        {/* title + location */}
        <div className="space-y-2">
          <Bone className="h-5 w-3/4" />
          <Bone className="h-4 w-1/2" />
        </div>

        {/* price + button */}
        <div className="flex items-center justify-between pt-2">
          <Bone className="h-7 w-24" />
          <Bone className="h-9 w-28 rounded-lg" />
        </div>
      </div>
    </div>
  )
}

export default function Loading() {
  return (
    <main
      role="status"
      aria-busy="true"
      aria-label="Loading content"
      className="mx-auto w-full max-w-7xl space-y-8 px-4 py-8 md:py-10"
    >
      {/* Page heading */}
      <div className="space-y-3">
        <Bone className="h-8 w-56 md:h-10 md:w-72" />
        <Bone className="h-4 w-full max-w-md" />
      </div>

      {/* Search + filters bar */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <Bone className="h-10 flex-1 rounded-lg" />
        <Bone className="h-10 w-full rounded-lg sm:w-40" />
        <Bone className="h-10 w-full rounded-lg sm:w-40" />
      </div>

      {/* Stat cards (useful for dashboard pages too) */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="flex items-center gap-4 rounded-2xl border bg-card p-5"
          >
            <Bone className="size-12 rounded-xl" />
            <div className="flex-1 space-y-2">
              <Bone className="h-3 w-20" />
              <Bone className="h-6 w-16" />
            </div>
          </div>
        ))}
      </div>

      {/* Card grid: 1 col mobile, 2 tablet, 3 desktop */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <CardSkeleton key={i} />
        ))}
      </div>

      <span className="sr-only">Loading...</span>
    </main>
  )
}