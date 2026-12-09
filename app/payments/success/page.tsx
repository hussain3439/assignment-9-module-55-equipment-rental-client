import Link from "next/link"
import { headers } from "next/headers"
import Stripe from "stripe"
import { stripe } from "@/lib/stripe"
import { auth } from "@/lib/auth"
import { getBookingDetail } from "@/lib/actions/booking"
import { verifyStripePayment } from "@/lib/actions/payment"

type SuccessPageProps = {
  searchParams: Promise<{ session_id?: string }>
}

// small error component
function Message({ text }: { text: string }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4">
      <p className="text-muted-foreground">{text}</p>
      <Link
        href="/dashboard"
        className="rounded-lg bg-primary px-4 py-2 text-center text-primary-foreground"
      >
        Go to Dashboard
      </Link>
    </div>
  )
}

export default async function PaymentSuccessPage({ searchParams }: SuccessPageProps) {
  const { session_id } = await searchParams

  // 1. session_id have or not
  if (!session_id) {
    return <Message text="Invalid payment session." />
  }

  // 2. loggin or not
  const userSession = await auth.api.getSession({ headers: await headers() })
  if (!userSession?.user) {
    return <Message text="Please login to view this page." />
  }

  // 3. Stripe session also receipt
  let session: Stripe.Checkout.Session
  try {
    session = await stripe.checkout.sessions.retrieve(session_id, {
      expand: ["payment_intent.latest_charge", "payment_intent.payment_method"],
    })
  } catch (error) {
    console.error("Retrieve session error:", error)
    return <Message text="Payment session not found." />
  }

  // 4. Ownership check:
  if (session.metadata?.customerId !== userSession.user.id) {
    return <Message text="You are not allowed to view this payment." />
  }

  // 5. Check Stripe payment status
const stripePaid = session.payment_status === "paid"

let paymentVerified = false

// 6. Verify payment with our Express backend
if (stripePaid && session.metadata?.bookingId) {
  try {
    const verification = await verifyStripePayment(session_id)

    paymentVerified = verification.success === true
  } catch (error) {
    console.error("Backend payment verification error:", error)
  }
}

// Only show success after backend verification
const isPaid = stripePaid && paymentVerified

  const amount = (session.amount_total ?? 0) / 100
  const currency = (session.currency ?? "usd").toUpperCase()
  const paidAt = new Date(session.created * 1000).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  })

  const paymentIntent = session.payment_intent as Stripe.PaymentIntent | null
  const transactionId = paymentIntent?.id
  const charge = paymentIntent?.latest_charge as Stripe.Charge | null
  const receiptUrl = charge?.receipt_url
  const paymentMethod = paymentIntent?.payment_method as Stripe.PaymentMethod | null
  const card = paymentMethod?.card

  
  // 6. booking info backend
  const bookingId = session.metadata?.bookingId
  const bookingResult = bookingId ? await getBookingDetail(bookingId) : null
  const booking = bookingResult?.success ? bookingResult.booking : null

  return (
    <div className="min-h-screen bg-background px-4 py-10">
      <div className="mx-auto max-w-2xl space-y-6">
        {/* Header */}
        <div className="rounded-2xl border bg-white p-8 text-center shadow-sm">
          <div
            className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full text-3xl ${
              isPaid ? "bg-green-100 text-green-600" : "bg-accent/20 text-accent-foreground"
            }`}
          >
            {isPaid ? "✓" : "!"}
          </div>

          <h1 className="text-2xl font-bold text-foreground">
            {isPaid ? "Payment Successful" : "Payment Not Completed"}
          </h1>

          <p className="mt-2 text-muted-foreground">
            {isPaid
              ? "Thank you! Your payment has been received."
              : "We could not confirm your payment yet. If money was deducted, please wait a few minutes and check your dashboard."}
          </p>

          {isPaid && (
            <p className="mt-4 text-3xl font-bold text-foreground">
              ${amount.toFixed(2)}{" "}
              <span className="text-base font-medium text-muted-foreground">{currency}</span>
            </p>
          )}
        </div>

        {/* Payment details */}
        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-foreground">Payment Details</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Date</span>
              <span className="font-medium">{paidAt}</span>
            </div>
            {card && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Payment Method</span>
                <span className="font-medium capitalize">
                  {card.brand} •••• {card.last4}
                </span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-muted-foreground">Email</span>
              <span className="font-medium">{session.customer_details?.email}</span>
            </div>
            {transactionId && (
              <div className="flex justify-between gap-4">
                <span className="text-muted-foreground">Transaction ID</span>
                <span className="break-all text-right font-mono text-xs">
                  {transactionId}
                </span>
              </div>
            )}
          </div>

          {receiptUrl && (
            <a
              href={receiptUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm font-medium text-primary hover:underline"
            >
              View / Download Receipt
            </a>
          )}
        </div>

        {/* Booking summary */}
        {booking && (
          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold text-foreground">Booking Summary</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Booking ID</span>
                <span className="font-mono text-xs">{booking._id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Equipment</span>
                <span className="font-medium">{booking.equipmentName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Quantity</span>
                <span className="font-medium">{booking.quantity}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Rental Period</span>
                <span className="font-medium">
                  {booking.startDate} to {booking.endDate} ({booking.rentalDays} day
                  {booking.rentalDays > 1 ? "s" : ""})
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-muted-foreground">Delivery Address</span>
                <span className="text-right font-medium">{booking.deliveryAddress}</span>
              </div>
            </div>
          </div>
        )}

        {/* What's next */}
        {isPaid && (
          <div className="rounded-2xl border bg-secondary/20 p-6">
            <h2 className="mb-2 text-lg font-semibold text-foreground">What happens next?</h2>
            <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
              <li>The equipment owner will review and confirm your booking.</li>
              <li>You can track the status from your dashboard.</li>
              <li>A receipt has been sent to your email.</li>
            </ul>
          </div>
        )}

        {/* Buttons */}
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/dashboard/customer/my-rentals"
            className="flex-1 rounded-lg bg-primary px-4 py-2 text-center text-primary-foreground"
          >
            My Rentals
          </Link>
          <Link
            href="/all-equipments"
            className="flex-1 rounded-lg border border-border bg-background px-4 py-2 text-center text-foreground"
          >
            Browse More Equipment
          </Link>
        </div>
      </div>
    </div>
  )
}