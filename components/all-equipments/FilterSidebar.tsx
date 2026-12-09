"use client"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useRouter, useSearchParams } from "next/navigation"
import { useState } from "react"
import { toast } from "sonner"

const CATEGORIES = [
  "All Categories",
  "Construction Equipment",
  "Photography Equipment",
  "Vehicles & Transportation",
  "Agriculture Equipment",
  "Electronics",
  "Event Equipment",
]

const RENTAL_TYPES = ["daily", "weekly", "monthly"]

export function FilterSidebar() {
  const [minPrice, setMinPrice] = useState("")
  const [maxPrice, setMaxPrice] = useState("")

  const router = useRouter()

  // Common filter handler
  const handleFilterChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const params = new URLSearchParams(window.location.search)

    // const name = event.target.name
    // const value = event.target.value

    // params.set(name, value)

    const { name, value } = event.target

    if (!value || value === "All Categories" || value === "all") {
      params.delete(name)
    } else {
      params.set(name, value)
    }
    // 1 pagination:  Filter পরিবর্তন হলে প্রথম Page থেকে শুরু
    params.set("page", "1")
    router.push(`/all-equipments?${params.toString()}`)
  }

  // Price range handler
  const handlePriceFilter = () => {
    const min = Number(minPrice)
    const max = Number(maxPrice)

    if (minPrice && (!Number.isFinite(min) || min < 0)) {
      return toast.error("Enter a valid minimum price")
    }

    if (maxPrice && (!Number.isFinite(max) || max < 0)) {
      return toast.error("Enter a valid maximum price")
    }

    if (minPrice && maxPrice && min > max) {
      return toast.error("Minimum price cannot exceed maximum price")
    }

    const params = new URLSearchParams(window.location.search)

    if (minPrice) {
      params.set("minPrice", minPrice)
    } else {
      params.delete("minPrice")
    }

    if (maxPrice) {
      params.set("maxPrice", maxPrice)
    } else {
      params.delete("maxPrice")
    }
    // 1 pagination: Filter পরিবর্তন হলে প্রথম Page থেকে শুরু
    params.set("page", "1")
    router.push(`/all-equipments?${params.toString()}`)
  }

  return (
    <div className="space-y-5 rounded-xl border bg-white p-5 shadow-sm">
      {/* Heading */}
      <div>
        <h3 className="text-lg font-bold text-foreground">Filters</h3>
        <p className="text-sm text-muted-foreground">Find the right equipment</p>
      </div>

      <Separator />

      {/* Category */}
      <div className="space-y-3">
        <Label className="font-semibold text-foreground">
          Equipment Category
        </Label>

        {CATEGORIES.map((category) => (
          <label
            key={category}
            className="flex cursor-pointer items-center gap-2 text-sm text-muted-foreground"
          >
            <input
              type="radio"
              name="category"
              value={category}
              onChange={handleFilterChange}
            />
            {category}
          </label>
        ))}
      </div>

      <Separator />

      {/* Rental Type */}
      <div className="space-y-2">
        <Label className="font-semibold text-foreground">Rental Type</Label>

        {RENTAL_TYPES.map((type) => (
          <label key={type} className="mb-2 flex items-center gap-2">
            <input
              type="radio"
              name="rentalType"
              value={type}
              onChange={handleFilterChange}
            />

            <span className="capitalize">{type}</span>
          </label>
        ))}
      </div>

      <Separator />

      {/* Price Range */}
      <div className="space-y-3">
        <h3 className="font-semibold">Price Range</h3>

        <div className="flex gap-2">
          <input
            type="number"
            min="0"
            step="1"
            placeholder="Min Price"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="w-full rounded border p-2"
          />

          <input
            type="number"
            min="0"
            step="1"
            placeholder="Max Price"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="w-full rounded border p-2"
          />
        </div>

        <button
          onClick={handlePriceFilter}
          className="w-full rounded bg-primary p-2 text-primary-foreground hover:bg-primary/90 transition-colors"
        >
          Apply Price Filter
        </button>
      </div>

      <Separator />

      {/* Availability */}
      <div className="space-y-2">
        <Label className="font-semibold text-foreground">
          Availability Status
        </Label>

        <select
          name="availability"
          onChange={handleFilterChange}
          className="w-full rounded border p-2"
        >
          <option value="available">Available</option>
          <option value="unavailable">Unavailable</option>
        </select>
      </div>
    </div>
  )
}
