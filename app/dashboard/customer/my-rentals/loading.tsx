import { Skeleton } from "@/components/ui/skeleton"

/**
 * Loading skeleton shown while the page data is being fetched.
 */
export default function MyRentalsLoading() {
  return (
    <div className="mx-auto w-full max-w-7xl p-4 sm:p-6 lg:p-8">
      <h1 className="text-2xl font-bold mb-6">My Rentals</h1>
      <div className="overflow-x-auto">
        <div className="min-w-[700px] space-y-3">
          {[1, 2, 3].map((_, i) => (
            <div key={i} className="p-4 border rounded-lg">
              <div className="flex gap-4">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-4 w-20" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
