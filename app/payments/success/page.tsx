import Link from "next/link"
import { CheckCircle2, XCircle, CalendarDays, Package, Receipt } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

type Props = {
  searchParams: Promise<{ session_id?: string }>
}

type PaymentResult = {
  paid: boolean
  amount: number
  email: string
  sessionId: string
  booking: {
    _id: string
    equipmentName: string
    startDate: string
    endDate: string
    rentalDays: number
    quantity: number
    totalAmount: number
    paidAt?: string
  } | null
}

// 2026-12-01 -> "1 Dec 2026"
function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  })
}

// Receipt-এর এক লাইন (বাম দিকে নাম, ডান দিকে মান)
function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 text-sm">
      <span className="text-slate-500">{label}</span>
      <span className="text-right font-medium text-slate-900">{value}</span>
    </div>
  )
}
const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL //http://localhost:5000 

export default async function PaymentSuccessPage({ searchParams }: Props) {
  const { session_id } = await searchParams

  let result: PaymentResult | null = null

  if (session_id) {
    try {
      const res = await fetch(
        `${BASE_URL}/verify-payment?session_id=${session_id}`,
        { cache: "no-store" }
      )
      const data = await res.json()
      if (data.success) result = data
    } catch (error) {
      console.error(error)
    }
  }

  /* ---------- পেমেন্ট নিশ্চিত হয়নি ---------- */
  if (!result?.paid) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
        <div className="w-full max-w-md rounded-2xl border bg-white p-10 text-center shadow-lg">
          <XCircle className="mx-auto size-16 text-red-500" />
          <h1 className="mt-4 text-2xl font-bold text-slate-900">
            Payment not confirmed
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            We could not verify your payment. If money was deducted, please
            contact support.
          </p>
          <Button  className="mt-6 w-full">
            <Link href="/dashboard/customer/my-rentals">Back to My Rentals</Link>
          </Button>
        </div>
      </div>
    )
  }

  const { booking } = result

  /* ---------- সফল পেমেন্ট ---------- */
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
      <div className="w-full max-w-lg overflow-hidden rounded-2xl border bg-white shadow-lg">
        {/* Header */}
        <div className="bg-emerald-50 px-8 py-8 text-center">
          <CheckCircle2 className="mx-auto size-16 text-emerald-600" />
          <h1 className="mt-4 text-2xl font-bold text-slate-900">
            Payment Successful!
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Thank you! Your booking is confirmed.
          </p>
          <p className="mt-4 text-4xl font-bold text-emerald-700">
            ${result.amount.toFixed(2)}
          </p>
        </div>

        <div className="space-y-6 p-8">
          {/* Booking details */}
          {booking && (
            <div className="space-y-3">
              <h2 className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                <Package className="size-4" />
                Booking Details
              </h2>
              <Row label="Equipment" value={booking.equipmentName} />
              <Row
                label="Rental Period"
                value={
                  <span className="inline-flex items-center gap-1">
                    <CalendarDays className="size-3.5" />
                    {formatDate(booking.startDate)} -{" "}
                    {formatDate(booking.endDate)}
                  </span>
                }
              />
              <Row label="Duration" value={`${booking.rentalDays} days`} />
              <Row label="Quantity" value={booking.quantity} />
            </div>
          )}

          <Separator />

          {/* Payment details */}
          <div className="space-y-3">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <Receipt className="size-4" />
              Payment Details
            </h2>
            <Row label="Status" value="Paid" />
            <Row label="Email" value={result.email} />
            {booking?.paidAt && (
              <Row label="Paid on" value={formatDate(booking.paidAt)} />
            )}
            <Row
              label="Reference"
              value={
                <span className="font-mono text-xs">
                  {result.sessionId.slice(-10).toUpperCase()}
                </span>
              }
            />
          </div>

          {/* Buttons */}
          <div className="flex flex-col gap-3 pt-2 sm:flex-row">
            <Button className="flex-1 bg-emerald-600 hover:bg-emerald-700">
              <Link href="/dashboard/customer/my-rentals">View My Rentals</Link>
            </Button>
            <Button variant="outline" className="flex-1">
              <Link href="/equipments">Browse More Equipment</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}