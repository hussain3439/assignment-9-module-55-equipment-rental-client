// "use client"

// import { useState } from "react"
// import { Button } from "@/components/ui/button"
// import { toast } from "sonner"
// // import { createCheckoutSession } from "@/lib/actions/booking"

// export function PayNowButton({ bookingId }: { bookingId: string }) {
//   const [loading, setLoading] = useState(false)

//   const handlePay = async () => {
//     try {
//       setLoading(true)

//       const payment = await createCheckoutSession(bookingId)

//       if (payment?.url) {
//         // Stripe-এর পেমেন্ট পেজে পাঠানো
//         window.location.href = payment.url
//       } else {
//         toast.error(payment?.message || "Could not start payment")
//         setLoading(false)
//       }
//     } catch (error) {
//       console.error(error)
//       toast.error("Something went wrong. Please try again.")
//       setLoading(false)
//     }
//   }

//   return (
//     <Button
//       size="sm"
//       onClick={handlePay}
//       disabled={loading}
//       className="bg-emerald-600 hover:bg-emerald-700"
//     >
//       {loading ? "Redirecting..." : "Pay Now"}
//     </Button>
//   )
// }