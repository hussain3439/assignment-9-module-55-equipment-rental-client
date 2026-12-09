import { Navbar } from "@/components/shared/Navbar"
import { EmptyState } from "@/components/all-equipments/EmptyState"
import { EquipmentListSort } from "@/components/all-equipments/EquipmentListSort"
import { FilterSidebar } from "@/components/all-equipments/FilterSidebar"
import { SearchBar } from "@/components/all-equipments/SearchBar"
import { EquipmentCard } from "@/components/all-equipments/EquipmentCard"
import { getAllEquipments } from "@/lib/api/equipment"
import PaginationPage from "@/components/shared/Pagination"

export default async function AllEquipmentsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const search = await searchParams

  // 1 pagination: Current Page
  const page = Number(search.page) || 1

  const urlSearch = new URLSearchParams(search as Record<string, string>)

  // 2 pagination:
  urlSearch.set("page", String(page))
  urlSearch.set("limit", "6")

  // 3 pagination Link-এর জন্য বর্তমান Page বাদ দিয়ে বাকি Filter রাখব
  const paginationSearch = new URLSearchParams(urlSearch)
  paginationSearch.delete("page")

  const query = urlSearch.toString()

  // console.log(query, "the params is")

  const result = await getAllEquipments(query)
  // console.log(equipments, "the equipments data is")

  const equipments = result.equipments // age result theke array paitam ekhon pagination object pabo; backend theke object pathano hocche,
  const pagination = result.pagination

  // console.log(equipments, "all equipments data is")

  return (
    <div className="min-h-screen bg-white text-black">
      <Navbar />

      <section className="px-4 py-8 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl">
          {/* Page Heading */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold tracking-tight">All Equipment</h1>

            <p className="mt-2 text-sm text-muted-foreground">
              Browse and rent equipment for your next project or event.
            </p>
          </div>

          {/* Search UI */}
          <div className="mb-6">
            <SearchBar />
          </div>

          {/* Sidebar + Equipment Results */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Sidebar */}
            <aside className="lg:col-span-3">
              <div className="sticky top-24">
                <FilterSidebar />
              </div>
            </aside>

            {/* Right Content */}
            <div className="lg:col-span-9">
              {/* Results Header */}
              <div className="mb-5 flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-muted-foreground">
                  Found {pagination.total} Equipment
                </p>

                <EquipmentListSort />
              </div>

              {/* Equipment Grid */}
              {equipments.length === 0 ? (
                <EmptyState />
              ) : (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {equipments.map((equipment) => (
                    <EquipmentCard key={equipment._id} equipment={equipment} />
                  ))}
                </div>
              )}

              {/* Pagination */}
              <PaginationPage
                currentPage={pagination.page}
                totalPages={pagination.totalPages}
                query={paginationSearch.toString()}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
