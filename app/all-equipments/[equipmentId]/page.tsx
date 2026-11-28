import Image from "next/image"
import Link from "next/link"
import { getSingleEquipment } from "@/lib/api/equipment"
import type { Equipment } from "@/app/types/type"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ChevronLeft, Mail, MapPin } from "lucide-react"
import BookingCard from "../_components/BookingCard"

/* ---------- Helpers ---------- */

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

const statusStyles: Record<
  Equipment["status"],
  { dot: string; label: string }
> = {
  approved: { dot: "bg-emerald-500", label: "Approved" },
  pending: { dot: "bg-amber-500", label: "Pending approval" },
  rejected: { dot: "bg-red-500", label: "Rejected" },
}

const capitalize = (text: string) =>
  text.charAt(0).toUpperCase() + text.slice(1)

/* ---------- Page ---------- */

const EquipmentDetailPage = async ({
  params,
}: {
  params: Promise<{ equipmentId: string }>
}) => {
  const { equipmentId } = await params
  const equipment = (await getSingleEquipment(equipmentId)) as Equipment

  console.log(equipment)
  if (!equipment) return

  const {
    name,
    description,
    category,
    location,
    price,
    rentalType,
    quantity,
    condition,
    brand,
    model,
    image,
    terms,
    status,
    ownerName,
    ownerEmail,
    ownerImage,
  } = equipment

  const isAvailable = quantity > 0
  const statusStyle = statusStyles[status] ?? statusStyles.pending
  const rates = getRentalRates(equipment)

  // Date input-এর default মান
  const now = new Date()
  const today = now.toISOString().slice(0, 10)
  now.setDate(now.getDate() + 1)
  const tomorrow = now.toISOString().slice(0, 10)

  const specs = [
    { label: "Category", value: category },
    { label: "Rental type", value: capitalize(rentalType) },
    { label: "Condition", value: condition },
    { label: "Brand", value: brand },
    { label: "Model", value: model },
    { label: "Available quantity", value: quantity },
  ]

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-6">
        <Link
          href="/all-equipments"
          className="inline-flex items-center gap-1 text-sm font-medium text-emerald-700 hover:underline"
        >
          <ChevronLeft className="size-4" />
          Back to equipment
        </Link>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* ---------- Left column ---------- */}
          <div className="space-y-6 lg:col-span-8">
            {/* Image */}
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-slate-200 shadow-md">
              <Image
                src={image}
                alt={name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 800px"
                className="object-cover"
              />
            </div>

            {/* Title block */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary">{category}</Badge>
                <Badge variant="outline">{capitalize(rentalType)} rental</Badge>
                <Badge
                  className={
                    isAvailable
                      ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-100"
                      : "bg-red-100 text-red-700 hover:bg-red-100"
                  }
                >
                  {isAvailable ? "Available" : "Out of stock"}
                </Badge>
                <span className="flex items-center gap-1.5 text-sm text-slate-500">
                  <span className={`size-2 rounded-full ${statusStyle.dot}`} />
                  {statusStyle.label}
                </span>
              </div>

              <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
                {name}
              </h1>

              <p className="flex items-center gap-1.5 text-slate-600">
                <MapPin className="size-4 text-emerald-600" />
                {location}
              </p>
            </div>

            {/* Description */}
            <Section title="Description">
              <p className="leading-relaxed text-slate-600">
                {description || "No description available for this equipment."}
              </p>
            </Section>

            {/* Specifications */}
            <Section title="Specifications">
              <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="rounded-lg border bg-slate-50 px-4 py-3"
                  >
                    <dt className="text-xs text-slate-500">{spec.label}</dt>
                    <dd className="mt-0.5 font-medium">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </Section>

            {/* Owner */}
            <Section title="Owner information">
              <div className="flex items-center gap-4">
                <Avatar className="size-14">
                  <AvatarImage
                    src={ownerImage}
                    alt={ownerName}
                    className="object-cover"
                  />
                  <AvatarFallback>
                    {ownerName?.charAt(0).toUpperCase() || "O"}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold">
                    {ownerName || "Unknown owner"}
                  </p>
                  <p className="flex items-center gap-1.5 text-sm text-slate-500">
                    <Mail className="size-3.5" />
                    {ownerEmail || "No email provided"}
                  </p>
                </div>
              </div>
            </Section>

            {/* Terms */}
            <Section title="Rental terms & conditions">
              <p className="text-sm leading-relaxed text-slate-600">
                {terms || "No specific terms provided by the owner."}
              </p>
            </Section>
          </div>

          {/* ---------- Right column ---------- */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <BookingCard
                price={price}
                rentalType={rentalType}
                rates={rates}
                quantity={quantity}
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

/* ---------- Small reusable pieces ---------- */

function Section({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  )
}

export default EquipmentDetailPage
