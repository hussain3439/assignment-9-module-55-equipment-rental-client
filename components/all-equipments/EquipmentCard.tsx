import Image from "next/image"
import Link from "next/link"
import { MapPin } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"

import type { Equipment } from "@/app/types/type"
import FavoriteButton from "./FavoriteButton"

interface EquipmentCardProps {
  equipment: Equipment
}

export function EquipmentCard({ equipment }: EquipmentCardProps) {
  const { _id, name, category, location, price, rentalType, image, quantity } =
    equipment

  const isAvailable = quantity > 0

  return (
    <Card className="group overflow-hidden rounded-xl border border-border/60 bg-white p-0 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg">
      {/* Image Section */}
      <div className="relative h-40 w-full overflow-hidden bg-muted">
        <Image
          src={image}
          alt={name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Favourite Icon - UI Only */}
        <FavoriteButton
          equipmentId={equipment._id}
          name={equipment.name}
          image={equipment.image}
          category={equipment.category}
          price={equipment.price}
          location={equipment.location}
        />

        {/* Availability Badge */}
        <Badge
          className={`absolute bottom-3 left-3 border-0 shadow-sm ${
            isAvailable
              ? "bg-primary text-primary-foreground hover:bg-primary/90"
              : "bg-destructive/10 text-destructive hover:bg-destructive/20"
          }`}
        >
          {isAvailable ? "Available" : "Unavailable"}
        </Badge>
      </div>

      {/* Card Content */}
      <CardContent className="space-y-3 p-4">
        {/* Name + Category */}
        <div className="space-y-1">
          <p className="text-xs font-medium tracking-wide text-primary uppercase">
            {category}
          </p>

          <h3 className="line-clamp-1 text-base font-bold text-foreground transition-colors group-hover:text-primary">
            {name}
          </h3>
        </div>

        {/* Location */}
        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPin className="size-4 shrink-0 text-primary" />
          <span className="truncate">{location}</span>
        </div>

        {/* Price + Rental Type */}
        <div className="flex items-center justify-between border-t border-border pt-3">
          <div>
            <p className="text-xs text-muted-foreground">Rental Price</p>

            <p className="text-lg font-bold text-foreground">
              ${price.toLocaleString("en-BD")}
              <span className="ml-1 text-xs font-normal text-muted-foreground">
                / {rentalType}
              </span>
            </p>
          </div>

          <Badge
            variant="outline"
            className="border-border bg-muted/50 text-xs font-medium text-muted-foreground capitalize"
          >
            {rentalType}
          </Badge>
        </div>

        {/* View Details */}
        <Link
          href={_id ? `/all-equipments/${_id}` : "/all-equipments"}
          className="flex w-full items-center justify-center rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          View Details
        </Link>
      </CardContent>
    </Card>
  )
}
