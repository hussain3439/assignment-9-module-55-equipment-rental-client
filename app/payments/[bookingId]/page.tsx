import CheckoutButton from "@/components/payments/CheckoutButton"
import { getBookingDetail } from "@/lib/actions/booking"

type CheckoutPageProps = {
  params: Promise<{
    bookingId: string
  }>
}

export default async function CheckoutPage({ params }: CheckoutPageProps) {
  const { bookingId } = await params

  const result = await getBookingDetail(bookingId)

  if (!result.success || !result.booking) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-gray-500">Booking not found.</p>
      </div>
    )
  }

  const booking = result.booking
  const isPaid = booking.paymentStatus === "paid"

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-3xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900">
            Review Your Booking
          </h1>
          <p className="mt-2 text-gray-500">
            Please check the details before making payment
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {/* Left side: booking details */}
          <div className="space-y-6 md:col-span-2">
            {/* Equipment */}
            <div className="rounded-2xl border bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Equipment</p>
                  <h2 className="text-xl font-semibold text-gray-900">
                    {booking.equipmentName}
                  </h2>
                </div>
                <span className="rounded-full bg-yellow-100 px-3 py-1 text-sm font-medium text-yellow-700 capitalize">
                  {booking.bookingStatus}
                </span>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-gray-50 p-4">
                  <p className="text-sm text-gray-500">Quantity</p>
                  <p className="text-lg font-semibold">{booking.quantity}</p>
                </div>
                <div className="rounded-xl bg-gray-50 p-4">
                  <p className="text-sm text-gray-500">Rental Days</p>
                  <p className="text-lg font-semibold">{booking.rentalDays}</p>
                </div>
                <div className="rounded-xl bg-gray-50 p-4">
                  <p className="text-sm text-gray-500">Start Date</p>
                  <p className="font-semibold">{booking.startDate}</p>
                </div>
                <div className="rounded-xl bg-gray-50 p-4">
                  <p className="text-sm text-gray-500">End Date</p>
                  <p className="font-semibold">{booking.endDate}</p>
                </div>
              </div>
            </div>

            {/* Customer */}
            <div className="rounded-2xl border bg-white p-6 shadow-sm">
              <h3 className="mb-4 text-lg font-semibold text-gray-900">
                Customer Information
              </h3>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Name</span>
                  <span className="font-medium">{booking.customerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Email</span>
                  <span className="font-medium">{booking.customerEmail}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Phone</span>
                  <span className="font-medium">{booking.contactPhone}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-gray-500">Address</span>
                  <span className="text-right font-medium">
                    {booking.deliveryAddress}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right side: payment summary */}
          <div className="md:col-span-1">
            <div className="rounded-2xl border bg-white p-6 shadow-sm md:sticky md:top-6">
              <h3 className="mb-4 text-lg font-semibold text-gray-900">
                Payment Summary
              </h3>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Price</span>
                  <span>${booking.price}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Quantity</span>
                  <span>x {booking.quantity}</span>
                </div>
              </div>

              <hr className="my-4" />

              <div className="flex items-center justify-between">
                <span className="font-semibold">Total</span>
                <span className="text-2xl font-bold text-gray-900">
                  ${booking.totalAmount}
                </span>
              </div>

              <div className="my-4 text-center">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${
                    isPaid
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {booking.paymentStatus}
                </span>
              </div>

              <CheckoutButton bookingId={booking._id.toString()} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
