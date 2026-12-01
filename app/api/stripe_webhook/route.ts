import { NextResponse } from "next/server"
import Stripe from "stripe"
import { stripe } from "@/lib/stripe"

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL

export async function POST(request: Request) {
  // 1. Stripe-এর পাঠানো কাঁচা বার্তা ও সই (signature) নাও
  const body = await request.text()
  const signature = request.headers.get("stripe-signature")

  if (!signature) {
    return NextResponse.json({ message: "No signature" }, { status: 400 })
  }

  // 2. বার্তাটা সত্যিই Stripe-এর কিনা যাচাই
  let event: Stripe.Event
  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    )
  } catch (error) {
    console.error("Webhook signature error:", error)
    return NextResponse.json({ message: "Invalid signature" }, { status: 400 })
  }

  // 3. পেমেন্ট সফল হলে booking আপডেট
  if (
    event.type === "checkout.session.completed" ||
    event.type === "checkout.session.async_payment_succeeded"
  ) {
    const session = event.data.object as Stripe.Checkout.Session

    if (session.payment_status === "paid") {
      const bookingId = session.metadata?.bookingId

      if (bookingId) {
        const res = await fetch(`${BASE_URL}/bookings/${bookingId}/payment`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            "x-internal-secret": process.env.INTERNAL_API_SECRET!,
          },
          body: JSON.stringify({
            paymentIntentId: session.payment_intent as string,
          }),
        })

        // আপডেট ব্যর্থ হলে 500 দাও, Stripe নিজে আবার চেষ্টা করবে
        if (!res.ok) {
          return NextResponse.json({ message: "Update failed" }, { status: 500 })
        }
      }
    }
  }

  // 4. Stripe-কে জানাও বার্তা পেয়েছি
  return NextResponse.json({ received: true })
}