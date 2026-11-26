import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

/**
 * Loading card used as a static design element to preview the loading state.
 * Matches the horizontal list card layout.
 */
export function EquipmentSkeleton() {
  return (
    <Card
      className="flex flex-col lg:flex-row gap-4 items-start p-4 border-[#e5e5e5]"
    >
      <div className="w-24 h-20 bg-[#f1f5f9] rounded-lg" />

      <div className="flex-1 min-w-0 space-y-3">
        <div className="space-y-2">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
        </div>
        <Skeleton className="h-3 w-1/3" />
        <div className="flex gap-2">
          <Skeleton className="h-6 w-16" />
          <Skeleton className="h-6 w-20" />
          <Skeleton className="h-6 w-20" />
        </div>
      </div>

      <Skeleton className="w-32 h-8" />
    </Card>
  )
}
