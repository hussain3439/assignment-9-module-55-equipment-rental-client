import { getFeaturedEquipments } from "@/lib/actions/featured&category"
import FeaturedClient from "./FeaturedClient"


export async function FeaturedEquipment() {
  const equipments = await getFeaturedEquipments()

  if (equipments.length === 0) {
    return (
      <section className="bg-background py-12">
        <div className="mx-auto max-w-7xl px-4">
          <p className="text-center text-muted-foreground">
            No featured equipment available.
          </p>
        </div>
      </section>
    )
  }

  return (
    <FeaturedClient equipments={equipments} />
  )
}

export default FeaturedEquipment
