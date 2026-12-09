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
      <div className="flex w-full items-center gap-3 rounded-lg border border-input bg-muted/50 p-2">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />

          <Input
            type="text"
            name="searchField"
            placeholder="Search by equipment name or location..."
            aria-label="Search equipment by name or location"
            className="h-10 border-0 bg-transparent pl-10 text-foreground shadow-none placeholder:text-muted-foreground"
          />
        </div>

        {/* Search Button */}
        <Button
          type="submit"
          className="h-10 shrink-0 px-5"
        >
          Search
        </Button>
      </div>
    </form>
  )
}
