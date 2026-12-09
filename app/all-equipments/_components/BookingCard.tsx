"use client"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { CalendarDays, MapPin, Phone, ShieldCheck } from "lucide-react"
import { useSession } from "@/lib/auth-client"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { createBookings } from "@/lib/actions/booking"

// Rental Rate Type
export type Rate = {
  label: string
  value: number
}

// Props
type BookingCardProps = {
  price: number
  rentalType: string
  rates: Rate[]
  quantity: number
  today: string
  tomorrow: string
  equipmentId: string
  ownerId: string
}

// Price Format
const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-BD").format(price)

const BookingCard = ({
  price,
  rentalType,
  rates,
  quantity,
  today,
  tomorrow,
  equipmentId,
  ownerId,
}: BookingCardProps) => {
  const router = useRouter()
  const { data: session, isPending } = useSession()

  const [startDate, setStartDate] = useState(today)
  const [endDate, setEndDate] = useState(tomorrow)
  const [selectedQuantity, setSelectedQuantity] = useState("1")

  // Calculate rental days
  const getRentalDays = (start: string, end: string) => {
    if (!start || !end) return 0

    const startTime = new Date(`${start}T00:00:00Z`).getTime()
    const endTime = new Date(`${end}T00:00:00Z`).getTime()

    return (endTime - startTime) / (1000 * 60 * 60 * 24)
  }

  // Date validation
  const validateDates = () => {
    if (!startDate || !endDate) {
      return "Please select both dates"
    }

    if (startDate < today) {
      return "Start date cannot be in the past"
    }

    if (endDate <= startDate) {
      return "End date must be after start date"
    }

    return ""
  }

  // Quantity validation
  const validateQuantity = () => {
    const qty = Number(selectedQuantity)

    if (!selectedQuantity) {
      return "Please enter quantity"
    }

    if (!Number.isInteger(qty) || qty < 1) {
      return "Quantity must be at least 1"
    }

    if (qty > 100) {
      return "You can book a maximum of 100 items"
    }

    if (qty > quantity) {
      return `Only ${quantity} items are available`
    }

    return ""
  }

  const dateError = validateDates()
  const quantityError = validateQuantity()

  const rentalDays = getRentalDays(startDate, endDate)

  // koto dine 1 period
  const periodDays =
    rentalType === "daily" ? 1 : rentalType === "weekly" ? 7 : 30
  // 1 din er price
  const pricePerDay = price / periodDays

  const qtyNumber = Number(selectedQuantity)

  // Total = 1 diner price * days * quantity
  const totalDue =
    dateError || quantityError
      ? 0
      : Math.round(pricePerDay * rentalDays * qtyNumber)

  const isAvailable = quantity > 0

  // Booking form submit
  const handleCheckout = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const form = event.currentTarget

    // Check login
    if (isPending || !session?.user) {
      toast.error("Please login first")
      return
    }

    // Only customer can book
    if (session.user.role !== "customer") {
      toast.error("Only customers can book equipment")
      return
    }

    // Check date and quantity
    if (dateError || quantityError) {
      toast.error(dateError || quantityError)
      return
    }

    // Collect all form inputs
    const formData = new FormData(form)

    const formValues = Object.fromEntries(formData.entries())

    // Convert FormData values
    const phone = String(formValues.contactPhone).trim()
    const address = String(formValues.deliveryAddress).trim()
    const instructions = String(formValues.specialInstructions || "").trim()

    // Phone validation
    if (!/^01[3-9]\d{8}$/.test(phone)) {
      toast.error("Please enter a valid phone number")
      return
    }

    // Address validation
    if (!address) {
      toast.error("Delivery address is required")
      return
    }

    // Prepare booking data
    const bookingData = {
      customerId: session.user.id,
      customerName: session.user.name,
      customerEmail: session.user.email,

      equipmentId,

      startDate: String(formValues.startDate),
      endDate: String(formValues.endDate),

      quantity: Number(formValues.quantity),

      contactPhone: phone,
      deliveryAddress: address,
      specialInstructions: instructions,
    }

    try {
      const result = await createBookings(bookingData)

      if (result?.success && result?.insertedId) {
        router.push(`/payments/${result.insertedId}`)
      } else {
        toast.error(result?.message || "Booking failed")
      }
    } catch (error) {
      console.error(error)
      toast.error("Something went wrong. Please try again.")
    }
  }

  return (
    <div className="overflow-hidden rounded-2xl border bg-white shadow-lg">
      {/* Price Header */}
      <div className="bg-secondary p-6 text-secondary-foreground">
        <p className="text-sm text-secondary-foreground/90">Rental price</p>

        <p className="mt-1 text-4xl font-bold">
          ${formatPrice(price)}
          <span className="ml-2 text-sm font-normal text-secondary-foreground/90">
            / {rentalType}
          </span>
        </p>

        <div className="mt-4 grid grid-cols-3 gap-2">
          {rates.map((rate) => (
            <div
              key={rate.label}
              className="rounded-lg bg-white/20 px-2 py-2 text-center"
            >
              <p className="text-xs text-secondary-foreground/80">
                {rate.label}
              </p>

              <p className="text-sm font-semibold">
                ${formatPrice(rate.value)}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Booking Form */}
      <form onSubmit={handleCheckout} className="space-y-5 p-6">
        {isAvailable ? (
          <>
            {/* Start Date */}
            <div className="space-y-1.5">
              <Label htmlFor="start-date">
                <CalendarDays className="mr-1 inline size-4" />
                Start Date
              </Label>

              <Input
                id="start-date"
                name="startDate"
                type="date"
                min={today}
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                required
              />
            </div>

            {/* End Date */}
            <div className="space-y-1.5">
              <Label htmlFor="end-date">
                <CalendarDays className="mr-1 inline size-4" />
                End Date
              </Label>

              <Input
                id="end-date"
                name="endDate"
                type="date"
                min={startDate || today}
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                required
              />

              {dateError && <p className="text-sm text-destructive">{dateError}</p>}
            </div>

            {/* Quantity */}
            <div className="space-y-1.5">
              <Label htmlFor="quantity">Equipment Quantity</Label>

              <Input
                id="quantity"
                name="quantity"
                type="number"
                min={1}
                max={quantity}
                value={selectedQuantity}
                onChange={(e) => setSelectedQuantity(e.target.value)}
                required
              />

              <p className="text-xs text-muted-foreground">
                {quantity} items available
              </p>

              {quantityError && (
                <p className="text-sm text-destructive">{quantityError}</p>
              )}
            </div>

            <Separator />

            {/* Phone */}
            <div className="space-y-1.5">
              <Label htmlFor="phone">
                <Phone className="mr-1 inline size-4" />
                Contact Phone
              </Label>

              <Input
                id="phone"
                name="contactPhone"
                type="tel"
                placeholder="01XXXXXXXXX"
                pattern="01[3-9][0-9]{8}"
                title="Enter a valid Bangladesh phone number"
                required
              />
            </div>

            {/* Address */}
            <div className="space-y-1.5">
              <Label htmlFor="address">
                <MapPin className="mr-1 inline size-4" />
                Delivery Address
              </Label>

              <Input
                id="address"
                name="deliveryAddress"
                placeholder="Enter your address"
                required
              />
            </div>

            {/* Instructions */}
            <div className="space-y-1.5">
              <Label htmlFor="instructions">Special Instructions</Label>

              <textarea
                id="instructions"
                name="specialInstructions"
                rows={3}
                placeholder="Additional instructions..."
                className="w-full rounded-lg border border-input px-3 py-2 text-sm"
              />
            </div>
          </>
        ) : (
          <div className="rounded-xl bg-destructive/20 px-4 py-8 text-center">
            <p className="font-semibold text-destructive">Out of stock</p>
          </div>
        )}

        <p>Rental Duration: {rentalDays} Days</p>

        <Separator />

        {/* Total Due */}
        <div className="rounded-xl bg-primary/20 p-4">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-primary">Total Due</span>

            <span className="text-2xl font-bold text-primary">
              ${formatPrice(totalDue)}
            </span>
          </div>

          {!dateError && !quantityError && (
            <p className="mt-2 text-xs text-primary/80">
              {rentalDays} {rentalDays === 1 ? "day" : "days"} × $
              {pricePerDay.toFixed(2)}/day × {qtyNumber}{" "}
              {qtyNumber === 1 ? "item" : "items"}
            </p>
          )}
        </div>

        {/* Checkout Button */}
        <Button
          type="submit"
          size="lg"
          disabled={
            !isAvailable ||
            !!dateError ||
            !!quantityError ||
            isPending ||
            !session?.user ||
            session.user.role !== "customer" ||
            String(session.user.id) === String(ownerId)
          }
          className="h-12 w-full"
        >
          Instant Checkout
        </Button>

        <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
          <ShieldCheck className="size-4" />
          Secure payment with Stripe
        </p>
      </form>
    </div>
  )
}

export default BookingCard
