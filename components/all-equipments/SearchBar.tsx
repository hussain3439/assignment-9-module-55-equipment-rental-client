'use client'
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import React from "react"
import { useRouter } from "next/navigation"

export function SearchBar() {
  const router = useRouter();


  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const data = Object.fromEntries(formData.entries())
    // console.log(data)

    const search = data.searchField;

    const params = new URLSearchParams();
    params.set('search', search as string)
    router.push(`/all-equipments?${params.toString()}`)

  }
  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="flex w-full items-center gap-3 rounded-lg border border-[#e2e2e9] bg-[#f0f0fa] p-2">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-gray-400" />

          <Input
            type="text"
            name="searchField"
            placeholder="Search by equipment name or location..."
            aria-label="Search equipment by name or location"
            className="h-10 border-0 bg-transparent pl-10 text-gray-700 shadow-none placeholder:text-gray-500 focus-visible:ring-0"
          />
        </div>

        {/* Search Button */}
        <Button
          type="submit"
          className="h-10 shrink-0 bg-white px-5 text-sm text-black hover:bg-gray-200"
        >
          Search
        </Button>
      </div>
    </form>
  )
}
