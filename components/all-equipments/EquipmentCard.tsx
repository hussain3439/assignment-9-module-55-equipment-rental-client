
import Image from "next/image"
import Link from "next/link"
import { Heart, MapPin } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"

import type { Equipment } from "@/app/types/type"

interface EquipmentCardProps {
  equipment: Equipment
}

export function EquipmentCard({ equipment }: EquipmentCardProps) {
  const {
    _id,
    name,
    category,
    location,
    price,
    rentalType,
    image,
    quantity,
  } = equipment

  const isAvailable = quantity > 0

  return (
    <Card className="group overflow-hidden rounded-xl border border-gray-200 bg-white p-0 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg">

      {/* Image Section */}
      <div className="relative h-40 w-full overflow-hidden bg-gray-100">
        <Image
          src={image}
          alt={name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Favourite Icon - UI Only */}
        <span
          aria-label="Favourite"
          title="Add to favourites"
          className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-white/95 text-gray-600 shadow-sm backdrop-blur transition-colors hover:text-red-500"
        >
          <Heart className="size-4" />
        </span>

        {/* Availability Badge */}
        <Badge
          className={`absolute bottom-3 left-3 border-0 shadow-sm ${
            isAvailable
              ? "bg-emerald-600 text-white hover:bg-emerald-600"
              : "bg-red-500 text-white hover:bg-red-500"
          }`}
        >
          {isAvailable ? "Available" : "Unavailable"}
        </Badge>
      </div>

      {/* Card Content */}
      <CardContent className="space-y-3 p-4">

        {/* Name + Category */}
        <div className="space-y-1">
          <p className="text-xs font-medium uppercase tracking-wide text-emerald-600">
            {category}
          </p>

          <h3 className="line-clamp-1 text-base font-bold text-gray-900 transition-colors group-hover:text-emerald-700">
            {name}
          </h3>
        </div>

        {/* Location */}
        <div className="flex items-center gap-1.5 text-sm text-gray-500">
          <MapPin className="size-4 shrink-0 text-emerald-600" />
          <span className="truncate">{location}</span>
        </div>

        {/* Price + Rental Type */}
        <div className="flex items-center justify-between border-t border-gray-100 pt-3">
          <div>
            <p className="text-xs text-gray-500">Rental Price</p>

            <p className="text-lg font-bold text-gray-900">
              ${price.toLocaleString("en-BD")}
              <span className="ml-1 text-xs font-normal text-gray-500">
                / {rentalType}
              </span>
            </p>
          </div>

          <Badge
            variant="outline"
            className="border-gray-200 bg-gray-50 text-xs font-medium capitalize text-gray-600"
          >
            {rentalType}
          </Badge>
        </div>

        {/* View Details */}
        <Link
          href={_id ? `/all-equipments/${_id}` : "/all-equipments"}
          className="flex w-full items-center justify-center rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
        >
          View Details
        </Link>

      </CardContent>
    </Card>
  )
}
