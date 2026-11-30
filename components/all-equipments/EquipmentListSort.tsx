"use client"

import { ListSortAscending } from "lucide-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useRouter, useSearchParams } from "next/navigation"

const SORT_OPTIONS = [
  { value: "recently-added", label: "Recently Added" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
]

export function EquipmentListSort() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const handleSortChange = (value: string | null) => {
    const params = new URLSearchParams(window.location.search)

    if (!value) {
      params.delete("sort")
    } else {
      params.set("sort", value)
    }
    // 1 pagination:  Sorting change হলে প্রথম Page থেকে শুরু
    params.set("page", "1")
    router.push(`/all-equipments?${params.toString()}`)
  }

  return (
    <div className="flex items-center gap-2">
      <ListSortAscending className="size-5 shrink-0 text-gray-400" />
      <Select value={searchParams.get("sort")} onValueChange={handleSortChange}>
        <SelectTrigger className="h-10 w-64 border-[#e5e5e5] bg-white text-[#0f172a] focus:border-[#7a5af8]">
          <SelectValue placeholder="Sort by" />
        </SelectTrigger>
        <SelectContent className="border-[#e5e5e5] bg-white text-[#0f172a]">
          {SORT_OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
