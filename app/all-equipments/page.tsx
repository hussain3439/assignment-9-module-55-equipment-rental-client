import { Navbar } from "@/components/shared/Navbar"
import { EmptyState } from "@/components/all-equipments/EmptyState"
import { EquipmentListSort } from "@/components/all-equipments/EquipmentListSort"
import { FilterSidebar } from "@/components/all-equipments/FilterSidebar"
import { SearchBar } from "@/components/all-equipments/SearchBar"
import { EquipmentCard } from "@/components/all-equipments/EquipmentCard"
import { getAllEquipments } from "@/lib/api/equipment"

export default async function AllEquipmentsPage({searchParams}:{searchParams: Promise<{ [key: string]: string | string[] | undefined }>}) {
 const search = await searchParams;
 const urlSearch = new URLSearchParams(search as Record<string, string>);
 const query = urlSearch.toString();

 console.log(query, 'the params is') 

  const equipments = await getAllEquipments(query)
  // console.log(equipments, "the equipments data is")
  // Only approved equipment should be displayed
  console.log(equipments,'all equipments data is')

  return (
    <div className="min-h-screen bg-white text-black">
      <Navbar />

      <section className="px-4 py-8 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl">
          {/* Page Heading */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold tracking-tight">All Equipment</h1>

            <p className="mt-2 text-sm text-gray-400">
              Browse and rent equipment for your next project or event.
            </p>
          </div>

          {/* Search UI */}
          <div className="mb-6">
            <SearchBar/>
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
                <p className="text-sm font-medium text-gray-300">
                  Found {equipments.length} Equipment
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
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
