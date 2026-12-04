import { Booking, RentalsResponse } from "@/app/types/type"

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL

export const updateEquipmentStatus = async (id: string, status: string) => {
  const res = await fetch(`${BASE_URL}/equipments/${id}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  })
  return res.json()
}

export const deleteEquipmentAdminAction = async (id: string) => {
  const res = await fetch(`${BASE_URL}/equipments/${id}`, {
    method: "DELETE",
  })
  return res.json()
}


// show admin route all rentals:
export const getAllRentals = async (page = ""):Promise<RentalsResponse> => {
  const res = await fetch(`${BASE_URL}/admin/rentals?page=${page}`, {
    cache: "no-store",
  })
  return res.json()
}

// updated rental status
export const updateRentalStatus = async (id: string, status: string) => {
  const res = await fetch(`${BASE_URL}/admin/rentals/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  })
  return res.json()
}
