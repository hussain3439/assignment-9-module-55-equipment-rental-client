import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"

/**
 * Empty-state UI shown when no equipment matches the current search,
 * filters, or sorting. Static design element — no data fetching here.
 */
export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="size-20 rounded-full bg-[#f1f5f9] flex items-center justify-center mb-6 border-[#e5e5e5]">
        <Search className="size-10 text-gray-400" />
      </div>
      <h3 className="text-lg font-semibold text-[#0f172a]">No equipments found</h3>
      <p className="mt-2 text-sm text-gray-500 max-w-xs">
        Try adjusting your search keywords or filters.
      </p>
      <Button
        type="button"
        className="mt-6 bg-[#7a5af8] text-white hover:bg-[#6d4ff0] transition-colors"
      >
        Clear All Filters
      </Button>
    </div>
  )
}
