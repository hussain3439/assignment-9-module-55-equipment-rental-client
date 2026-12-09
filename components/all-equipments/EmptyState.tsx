import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"

/**
 * Empty-state UI shown when no equipment matches the current search,
 * filters, or sorting. Static design element — no data fetching here.
 */
export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="size-20 rounded-full bg-muted flex items-center justify-center mb-6 border-border">
        <Search className="size-10 text-muted-foreground" />
      </div>
      <h3 className="text-lg font-semibold text-foreground">No equipments found</h3>
      <p className="mt-2 text-sm text-muted-foreground max-w-xs">
        Try adjusting your search keywords or filters.
      </p>
      <Button
        type="button"
        className="mt-6"
      >
        Clear All Filters
      </Button>
    </div>
  )
}
