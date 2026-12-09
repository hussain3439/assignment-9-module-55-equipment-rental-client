import Image from "next/image"
import Link from "next/link"

import { getSingleEquipment } from "@/lib/api/equipment"
import type { Equipment } from "@/app/types/type"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

import { ChevronLeft, Mail, MapPin } from "lucide-react"
import BookingCard from "../_components/BookingCard"
import { notFound } from "next/navigation"

function getRentalRates({ price, rentalType }: Equipment) {
  if (rentalType === "daily") {
    return [
      { label: "Daily", value: price },
      { label: "Weekly", value: price * 7 },
      { label: "Monthly", value: price * 30 },
    ]
  }

  if (rentalType === "weekly") {
    return [
      { label: "Daily", value: Math.round(price / 7) },
      { label: "Weekly", value: price },
      { label: "Monthly", value: Math.round((price / 7) * 30) },
    ]
  }

  return [
    { label: "Daily", value: Math.round(price / 30) },
    { label: "Weekly", value: Math.round((price / 30) * 7) },
    { label: "Monthly", value: price },
  ]
}

const EquipmentDetailPage = async ({
  params,
}: {
  params: Promise<{ equipmentId: string }>
}) => {
  // 1. Get equipment ID
  const { equipmentId } = await params

  // 2. Get equipment data
  const equipment = (await getSingleEquipment(equipmentId)) as Equipment

  if (!equipment) notFound()

 

  const rates = getRentalRates(equipment)

  // 4. Check availability
  const isAvailable = equipment.quantity > 0

  // 5. Get current date and tomorrow
  const now = new Date()

  const today = now.toISOString().slice(0, 10)

  now.setDate(now.getDate() + 1)

  const tomorrow = now.toISOString().slice(0, 10)

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 py-6">
        {/* Back Button */}
        <Link
          href="/all-equipments"
          className="flex items-center gap-1 text-primary"
        >
          <ChevronLeft size={18} />
          Back to equipment
        </Link>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Side */}
          <div className="space-y-6 lg:col-span-8">
            {/* Equipment Image */}
            <div className="relative aspect-video overflow-hidden rounded-2xl bg-muted">
              <Image
                src={equipment.image}
                alt={equipment.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 800px"
                className="object-cover"
              />
            </div>

            {/* Equipment Information */}
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">{equipment.category}</Badge>

                <Badge variant="outline">{equipment.rentalType} rental</Badge>

                <Badge
                  className={
                    isAvailable
                      ? "bg-primary/20 text-primary"
                      : "bg-destructive/20 text-destructive"
                  }
                >
                  {isAvailable ? "Available" : "Out of stock"}
                </Badge>

                <Badge variant="outline">{equipment.status}</Badge>
              </div>

              <h1 className="text-3xl font-bold md:text-4xl">
                {equipment.name}
              </h1>

              <p className="flex items-center gap-2 text-muted-foreground">
                <MapPin size={17} />
                {equipment.location}
              </p>
            </div>

            {/* Description */}
            <Card>
              <CardHeader>
                <CardTitle>Description</CardTitle>
              </CardHeader>

              <CardContent>
                <p className="leading-relaxed text-muted-foreground">
                  {equipment.description || "No description available."}
                </p>
              </CardContent>
            </Card>

            {/* Specifications */}
            <Card>
              <CardHeader>
                <CardTitle>Specifications</CardTitle>
              </CardHeader>

              <CardContent>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-sm text-muted-foreground">Category</p>
                    <p className="font-medium">{equipment.category}</p>
                  </div>

                  <div>
                    <p className="text-sm text-muted-foreground">Rental Type</p>
                    <p className="font-medium">{equipment.rentalType}</p>
                  </div>

                  <div>
                    <p className="text-sm text-muted-foreground">Condition</p>
                    <p className="font-medium">{equipment.condition}</p>
                  </div>

                  <div>
                    <p className="text-sm text-muted-foreground">Brand</p>
                    <p className="font-medium">{equipment.brand}</p>
                  </div>

                  <div>
                    <p className="text-sm text-muted-foreground">Model</p>
                    <p className="font-medium">{equipment.model}</p>
                  </div>

                  <div>
                    <p className="text-sm text-muted-foreground">Available Quantity</p>
                    <p className="font-medium">{equipment.quantity}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Owner Information */}
            <Card>
              <CardHeader>
                <CardTitle>Owner Information</CardTitle>
              </CardHeader>

              <CardContent>
                <div className="flex items-center gap-4">
                  <Avatar className="size-14">
                    <AvatarImage
                      src={equipment.ownerImage}
                      alt={equipment.ownerName}
                    />

                    <AvatarFallback>
                      {equipment.ownerName?.charAt(0) || "O"}
                    </AvatarFallback>
                  </Avatar>

                  <div>
                    <p className="font-semibold">
                      {equipment.ownerName || "Unknown owner"}
                    </p>

                    <p className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Mail size={15} />
                      {equipment.ownerEmail || "No email available"}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Rental Terms */}
            <Card>
              <CardHeader>
                <CardTitle>Rental Terms & Conditions</CardTitle>
              </CardHeader>

              <CardContent>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {equipment.terms || "No terms provided."}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Right Side - Booking */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24">
              <BookingCard
                price={equipment.price}
                rentalType={equipment.rentalType}
                quantity={equipment.quantity}
                rates={rates}
                today={today}
                tomorrow={tomorrow}
                equipmentId={equipment._id}
                ownerId={equipment.ownerId}
              />
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}

export default EquipmentDetailPage
