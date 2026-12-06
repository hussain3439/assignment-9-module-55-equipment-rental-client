'use server'
import { Booking, BookingData, OwnerRentalsResponse } from "@/app/types/type"
import { authFetch, protectMutation } from "./core/server"

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL //http://localhost:5000


export const createBookings = async (data: BookingData) => {
  const api = `${BASE_URL}/bookings`;
  const res = await protectMutation(api, 'POST', data)
  return res.json()
}

// customer er nijer booking rental
export const getCustomerRentals = async (customerId: string) => {
  const api = `${BASE_URL}/bookings?customerId=${customerId}`
  const res = await authFetch(api,)
  const data = await res.json()
  return {
    bookings: (data.bookings ?? []) as Booking[],
    totalBookings: (data.totalBookings ?? 0) as number,
  }
}
// owner er rental e kon kon customer booking koreche setar list:(only-nijer create kora equipments)
export const getOwnerRentals = async (ownerId: string,page: number = 1): Promise<OwnerRentalsResponse> => {
  const api = `${BASE_URL}/bookings?ownerId=${ownerId}&page=${page}`
  const res = await authFetch(api)
  return res.json()
}
// booking detail
export const getBookingDetail = async (bookingId: string) => {
  const api = `${BASE_URL}/bookings/${bookingId}`
  const res = await authFetch(api)
  return res.json()
}
