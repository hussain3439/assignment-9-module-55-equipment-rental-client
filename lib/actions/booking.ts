import { BookingData } from "@/app/types/type"

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL //http://localhost:5000

export const createBookings = async (data: BookingData) => {
  const res = await fetch(`${BASE_URL}/bookings`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })
  return res.json()
}
export const getCustomerRentals = async (customerId: string) => {
  const res = await fetch(`${BASE_URL}/bookings?customerId=${customerId}`, {
    cache: "no-store",
  })
  return res.json()
}
// booking detail
export const getBookingDetail = async (bookingId: string) => {
  const res = await fetch(`${BASE_URL}/bookings/${bookingId}`, {
    cache: "no-store",
  })
  return res.json()
}

// stripe
// export const createCheckoutSession = async (bookingId: string) => {
//   const res = await fetch(`${BASE_URL}/create-checkout-session`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ bookingId }), // object response
//   })

//   return res.json()
// }
