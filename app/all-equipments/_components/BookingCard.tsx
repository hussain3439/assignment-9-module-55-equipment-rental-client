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

// Parent Component থেকে আসা Props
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

// Price Format করার Function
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

  // Step 1: Form-এর State তৈরি
  const [startDate, setStartDate] = useState(today)
  const [endDate, setEndDate] = useState(tomorrow)
  const [selectedQuantity, setSelectedQuantity] = useState("1")

  const [phone, setPhone] = useState("")
  const [address, setAddress] = useState("")
  const [instructions, setInstructions] = useState("")

  //   date validation function:step-1
  const getRentalDays = (startDate: string, endDate: string) => {
    if (!startDate || !endDate) {
      return 0
    }
    const start = new Date(`${startDate}T00:00:00Z`)
    const end = new Date(`${endDate}T00:00:00Z`)

    const difference = end.getTime() - start.getTime()

    const days = difference / (1000 * 60 * 60 * 24)

    return days
  }

  //   date validation function:step-2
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
  const dateError = validateDates()
  // validate quantity  step-3
  const validateQuantity = () => {
    const qty = Number(selectedQuantity)

    if (!selectedQuantity) {
      return "Please enter quantity"
    }

    if (!Number.isInteger(qty) || qty < 1) {
      return "Quantity must be at least 1"
    }

    if (qty > quantity) {
      return `Only ${quantity} items are available`
    }

    return ""
  }
  //   validate phone number
  const validatePhone = () => {
    if (!phone) {
      return "Phone number is required"
    }

    if (!/^01[3-9]\d{8}$/.test(phone)) {
      return "Please enter a valid phone number"
    }

    return ""
  }
  //   validate address
  const validateAddress = () => {
    if (!address.trim()) {
      return "Delivery address is required"
    }

    return ""
  }
  const phoneError = validatePhone()
  const addressError = validateAddress()
  const rentalDays = getRentalDays(startDate, endDate)

  //   step-4
  const periodDays =
    rentalType === "daily" ? 1 : rentalType === "weekly" ? 7 : 30

  // step-5
  const rentalUnits = Math.ceil(rentalDays / periodDays)

  //   step-6
  const qtyNumber = Number(selectedQuantity)

  const quantityError = validateQuantity()

  // Step 7: Total calculation
  const totalDue =
    dateError || quantityError ? 0 : price * rentalUnits * qtyNumber

  const { data: session } = useSession()

  // handle checkout functin:
  const handleCheckout = async () => {
    // Check all validations
    if (dateError || quantityError || phoneError || addressError) {
      return
    }

    // Collect booking information
    const bookingData = {
      // now customer personal info:
      customerId: session?.user.id,
      customerName: session?.user.name,
      customerEmail: session?.user.email,

      equipmentId, //kon product/equipment buy kortese
      ownerId, //kon owner er equipment

      startDate,
      endDate,
      rentalDays,
      rentalUnits,
      quantity: qtyNumber,
      price,
      rentalType,
      totalAmount: totalDue,
      contactPhone: phone,
      deliveryAddress: address,
      specialInstructions: instructions,
    }

    try {
      const result = await createBookings(bookingData)

      if (result) {
        toast.success("The Booking equipment added successfully!")
        router.push("/dashboard/customer")
      }
    } catch (error) {
      console.error(error)
      toast.error("Something went wrong. Please try again.")
    }
    // console.log("Booking Data:", bookingData)
  }
  // Equipment Available কি না
  const isAvailable = quantity > 0

  return (
    <div className="overflow-hidden rounded-2xl border bg-white shadow-lg">
      {/* Price Header */}
      <div className="bg-slate-900 p-6 text-white">
        <p className="text-sm text-slate-300">Rental price</p>

        <p className="mt-1 text-4xl font-bold">
          ${formatPrice(price)}
          <span className="ml-2 text-sm font-normal text-slate-300">
            / {rentalType}
          </span>
        </p>

        <div className="mt-4 grid grid-cols-3 gap-2">
          {rates.map((rate) => (
            <div
              key={rate.label}
              className="rounded-lg bg-white/10 px-2 py-2 text-center"
            >
              <p className="text-xs text-slate-300">{rate.label}</p>

              <p className="text-sm font-semibold">
                ${formatPrice(rate.value)}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Booking Form */}
      <div className="space-y-5 p-6">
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
                type="date"
                min={today}
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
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
                type="date"
                min={today}
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
              {dateError && <p className="text-sm text-red-500">{dateError}</p>}
            </div>

            {/* Quantity */}
            <div className="space-y-1.5">
              <Label htmlFor="quantity">Equipment Quantity</Label>

              <Input
                id="quantity"
                type="number"
                min={1}
                max={quantity}
                value={selectedQuantity}
                onChange={(e) => setSelectedQuantity(e.target.value)}
              />

              <p className="text-xs text-muted-foreground">
                {quantity} items available
              </p>
              {quantityError && (
                <p className="text-sm text-red-500">{quantityError}</p>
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
                type="tel"
                placeholder="01XXXXXXXXX"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              {phoneError && (
                <p className="text-sm text-red-500">{phoneError}</p>
              )}
            </div>

            {/* Address */}
            <div className="space-y-1.5">
              <Label htmlFor="address">
                <MapPin className="mr-1 inline size-4" />
                Delivery Address
              </Label>

              <Input
                id="address"
                placeholder="Enter your address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
              {addressError && (
                <p className="text-sm text-red-500">{addressError}</p>
              )}
            </div>

            {/* Instructions */}
            <div className="space-y-1.5">
              <Label htmlFor="instructions">Special Instructions</Label>

              <textarea
                id="instructions"
                rows={3}
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                placeholder="Additional instructions..."
                className="w-full rounded-lg border border-input px-3 py-2 text-sm"
              />
            </div>
          </>
        ) : (
          <div className="rounded-xl bg-red-50 px-4 py-8 text-center">
            <p className="font-semibold text-red-700">Out of stock</p>
          </div>
        )}
        <p>Rental Duration: {rentalDays} Days</p>
        <Separator />

        <div className="rounded-xl bg-emerald-50 p-4">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-emerald-900">Total Due</span>

            <span className="text-2xl font-bold text-emerald-700">
              ${formatPrice(totalDue)}
            </span>
          </div>

          {!dateError && !quantityError && (
            <p className="mt-2 text-xs text-emerald-800">
              {rentalUnits} {rentalType} × {qtyNumber} items
            </p>
          )}
        </div>
        <Button
          size="lg"
          disabled={
            !isAvailable ||
            !!dateError ||
            !!quantityError ||
            !!phoneError ||
            !!addressError
          }
          onClick={handleCheckout}
          className="h-12 w-full bg-emerald-600 hover:bg-emerald-700"
        >
          Instant Checkout
        </Button>

        <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
          <ShieldCheck className="size-4" />
          Secure payment with Stripe
        </p>
      </div>
    </div>
  )
}

export default BookingCard

// "use client"

// import { useState } from "react"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import { Separator } from "@/components/ui/separator"
// import { CalendarDays, MapPin, Phone, ShieldCheck } from "lucide-react"

// export type Rate = { label: string; value: number }

// type BookingCardProps = {
//   price: number
//   rentalType: string
//   rates: Rate[]
//   quantity: number // মোট কতগুলো available আছে
//   today: string // "2026-11-28" এই format-এ
//   tomorrow: string
// }

// /* ============ Helper function (সাধারণ JS, কোনো React নেই) ============ */

// const formatPrice = (price: number) =>
//   new Intl.NumberFormat("en-BD").format(price)

// // দুই তারিখের মধ্যে কত দিন? (একই দিন হলে ১ দিন ধরা হবে)
// function getRentalDays(startDate: string, endDate: string) {
//   const oneDay = 1000 * 60 * 60 * 24 // এক দিনে কত millisecond
//   const difference = new Date(endDate).getTime() - new Date(startDate).getTime()
//   const days = Math.round(difference / oneDay)
//   return Math.max(1, days)
// }

// // তারিখ ঠিক আছে কিনা। ঠিক থাকলে "" ফেরত দেয়, ভুল থাকলে message
// function validateDates(startDate: string, endDate: string, today: string) {
//   if (!startDate || !endDate) return "Please select both dates."
//   if (startDate < today) return "Start date cannot be in the past."
//   if (endDate < startDate) return "End date cannot be before start date."
//   return ""
// }

// // quantity ঠিক আছে কিনা
// function validateQuantity(qty: string, maxQuantity: number) {
//   const number = Number(qty)
//   if (!qty || number < 1) return "Quantity must be at least 1."
//   if (!Number.isInteger(number)) return "Quantity must be a whole number."
//   if (number > maxQuantity) return `Only ${maxQuantity} available.`
//   return ""
// }

// /* ============ Component ============ */

// const BookingCard = ({price,rentalType,rates,quantity,today,tomorrow}: BookingCardProps) => {
//   // ১. State: ইউজার যা বদলাতে পারে, সেগুলো state-এ রাখি
//   const [startDate, setStartDate] = useState(today)
//   const [endDate, setEndDate] = useState(tomorrow)
//   const [qty, setQty] = useState("1") // input-এর মান string, তাই string রাখলাম

//   // ২. state বদলালেই নিচের লাইনগুলো নতুন করে চলে (আলাদা state লাগে না)
//   const dateError = validateDates(startDate, endDate, today)
//   const quantityError = validateQuantity(qty, quantity)
//   const hasError = dateError !== "" || quantityError !== ""

//   const dailyRate = rates[0].value // rates-এর প্রথমটা সবসময় Daily
//   const days = getRentalDays(startDate, endDate)
//   const qtyNumber = Number(qty)

//   // ৩. Total = দিন × দৈনিক ভাড়া × quantity (ভুল থাকলে 0)
//   const total = hasError ? 0 : days * dailyRate * qtyNumber

//   const isAvailable = quantity > 0

//   const handleCheckout = () => {
//     // TODO: এখানে পরে backend-এ booking পাঠাবেন
//     console.log({ startDate, endDate, quantity: qtyNumber, total })
//   }

//   return (
//     <div className="overflow-hidden rounded-2xl border bg-white shadow-lg">
//       {/* ---------- Price header ---------- */}
//       <div className="bg-slate-900 p-6 text-white">
//         <p className="text-sm text-slate-300">Rental price</p>
//         <p className="mt-1 flex items-baseline gap-1">
//           <span className="text-4xl font-bold">${formatPrice(price)}</span>
//           <span className="text-slate-300">/ {rentalType}</span>
//         </p>

//         <div className="mt-4 grid grid-cols-3 gap-2">
//           {rates.map((rate) => (
//             <div
//               key={rate.label}
//               className="rounded-lg bg-white/10 px-2 py-2 text-center"
//             >
//               <p className="text-xs text-slate-300">{rate.label}</p>
//               <p className="text-sm font-semibold">${formatPrice(rate.value)}</p>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* ---------- Form ---------- */}
//       <div className="space-y-5 p-6">
//         {isAvailable ? (
//           <>
//             {/* Dates */}
//             <div className="space-y-1.5">
//               <div className="grid grid-cols-2 gap-3">
//                 <div className="space-y-1.5">
//                   <Label htmlFor="start-date" className="flex items-center gap-1.5">
//                     <CalendarDays className="size-3.5 text-emerald-600" />
//                     Start date
//                   </Label>
//                   <Input
//                     id="start-date"
//                     type="date"
//                     min={today}
//                     value={startDate}
//                     onChange={(e) => setStartDate(e.target.value)}
//                     aria-invalid={dateError !== ""}
//                   />
//                 </div>
//                 <div className="space-y-1.5">
//                   <Label htmlFor="end-date" className="flex items-center gap-1.5">
//                     <CalendarDays className="size-3.5 text-emerald-600" />
//                     End date
//                   </Label>
//                   <Input
//                     id="end-date"
//                     type="date"
//                     min={startDate}
//                     value={endDate}
//                     onChange={(e) => setEndDate(e.target.value)}
//                     aria-invalid={dateError !== ""}
//                   />
//                 </div>
//               </div>
//               {dateError && <p className="text-xs text-red-600">{dateError}</p>}
//             </div>

//             {/* Quantity */}
//             <div className="space-y-1.5">
//               <Label htmlFor="quantity">Quantity</Label>
//               <Input
//                 id="quantity"
//                 type="number"
//                 min={1}
//                 max={quantity}
//                 value={qty}
//                 onChange={(e) => setQty(e.target.value)}
//                 aria-invalid={quantityError !== ""}
//               />
//               {quantityError ? (
//                 <p className="text-xs text-red-600">{quantityError}</p>
//               ) : (
//                 <p className="text-xs text-muted-foreground">
//                   {quantity} {quantity === 1 ? "item" : "items"} available
//                 </p>
//               )}
//             </div>

//             <Separator />

//             {/* Contact */}
//             <div className="space-y-1.5">
//               <Label htmlFor="contact-phone" className="flex items-center gap-1.5">
//                 <Phone className="size-3.5 text-emerald-600" />
//                 Contact phone
//               </Label>
//               <Input id="contact-phone" type="tel" placeholder="01XXXXXXXXX" />
//             </div>

//             <div className="space-y-1.5">
//               <Label
//                 htmlFor="delivery-address"
//                 className="flex items-center gap-1.5"
//               >
//                 <MapPin className="size-3.5 text-emerald-600" />
//                 Delivery address
//               </Label>
//               <Input
//                 id="delivery-address"
//                 placeholder="e.g. Barishal, Bangladesh"
//               />
//             </div>

//             <div className="space-y-1.5">
//               <Label htmlFor="special-instructions">
//                 Special instructions (optional)
//               </Label>
//               <textarea
//                 id="special-instructions"
//                 rows={3}
//                 placeholder="Delivery notes, operator needed, etc."
//                 className="w-full rounded-lg border border-input bg-transparent px-3 py-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
//               />
//             </div>

//             {/* Total */}
//             <div className="rounded-xl bg-emerald-50 px-4 py-3">
//               <div className="flex items-center justify-between">
//                 <span className="text-sm font-medium text-emerald-900">
//                   Total due
//                 </span>
//                 <span className="text-2xl font-bold text-emerald-700">
//                   ${formatPrice(total)}
//                 </span>
//               </div>
//               {!hasError && (
//                 <p className="mt-1 text-xs text-emerald-800">
//                   {days} {days === 1 ? "day" : "days"} × ৳{formatPrice(dailyRate)}{" "}
//                   × {qtyNumber} {qtyNumber === 1 ? "item" : "items"}
//                 </p>
//               )}
//             </div>
//           </>
//         ) : (
//           <div className="rounded-xl bg-red-50 px-4 py-8 text-center">
//             <p className="font-semibold text-red-700">Out of stock</p>
//             <p className="mt-1 text-sm text-red-600">
//               This equipment is not available for booking right now.
//             </p>
//           </div>
//         )}

//         <Button
//           size="lg"
//           disabled={!isAvailable || hasError}
//           onClick={handleCheckout}
//           className="h-12 w-full bg-emerald-600 text-base hover:bg-emerald-700"
//         >
//           {isAvailable ? "Instant checkout" : "Unavailable"}
//         </Button>

//         <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
//           <ShieldCheck className="size-3.5" />
//           Secure payment with Stripe
//         </p>
//       </div>
//     </div>
//   )
// }

// export default BookingCard
