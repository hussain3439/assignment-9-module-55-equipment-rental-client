import { NextResponse } from "next/server"
import { headers } from "next/headers"
import { stripe } from "@/lib/stripe"
import { auth } from "@/lib/auth" 
import { getBookingDetail } from "@/lib/actions/booking"

export async function POST(request: Request) {
  try {
    // 1. login user ache ki na
    const session = await auth.api.getSession({
      headers: await headers(),
    })

    if (!session?.user) {
      return NextResponse.json(
        { message: "Please login first" },
        { status: 401 }
      )
    }

    // 2. bookingId take
    const { bookingId } = await request.json()

    if (!bookingId) {
      return NextResponse.json(
        { message: "Booking ID is required" },
        { status: 400 }
      )
    }

    // 3. take original booking id
    const result = await getBookingDetail(bookingId)

    if (!result.success || !result.booking) {
      return NextResponse.json(
        { message: "Booking not found" },
        { status: 404 }
      )
    }

    const booking = result.booking

    // 4. Ownership check:
    if (booking.customerId !== session.user.id) {
      return NextResponse.json(
        { message: "You cannot pay for this booking" },
        { status: 403 }
      )
    }

    // 5. Status check
    if (booking.paymentStatus === "paid") {
      return NextResponse.json(
        { message: "This booking is already paid" },
        { status: 400 }
      )
    }

    if (["cancelled", "rejected"].includes(booking.bookingStatus)) {
      return NextResponse.json(
        { message: "This booking is not available for payment" },
        { status: 400 }
      )
    }

    // 6. Amount check er niche hobe na
    const amountInCents = Math.round(booking.totalAmount * 100)

    if (!Number.isFinite(amountInCents) || amountInCents < 50) {
      return NextResponse.json(
        { message: "Invalid payment amount" },
        { status: 400 }
      )
    }

    // 7. site url
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL

    // 8. metadata reuse
    const metadata = {
      bookingId: booking._id.toString(),
      customerId: booking.customerId,
      ownerId: booking.ownerId,
      equipmentId: booking.equipmentId,
    }

    // 9. Stripe Checkout Session
    const checkoutSession = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: booking.customerEmail,
      client_reference_id: booking._id.toString(),
      expires_at: Math.floor(Date.now() / 1000) + 30 * 60, // ৩০ munites

      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: booking.equipmentName,
              description: `${booking.quantity} item(s), ${booking.rentalDays} day(s), ${booking.startDate} to ${booking.endDate}`,
            },
            unit_amount: amountInCents,
          },
          quantity: 1,
        },
      ],

      metadata,

      payment_intent_data: {
        metadata,
        receipt_email: booking.customerEmail,
        description: `Rental: ${booking.equipmentName} (Booking ${booking._id})`,
      },

      success_url: `${siteUrl}/payments/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/payments/${bookingId}`,
    })

    return NextResponse.json({ url: checkoutSession.url })
  } catch (err) {
    // error only server log
    console.error("Checkout session error:", err)

    return NextResponse.json(
      { message: "Payment could not be started. Please try again." },
      { status: 500 }
    )
  }
}