"use server"
import { EquipmentResponse, RentalsResponse } from "@/app/types/type"
import { authFetch, protectMutation } from "./core/server"

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL

export const updateEquipmentStatus = async (id: string, status: string) => {
  const api = `${BASE_URL}/equipments/${id}/status`
  const res = await protectMutation(api, "PATCH", { status })
  return res.json()
}

export const deleteEquipmentAdminAction = async (id: string) => {
  const api = `${BASE_URL}/equipments/${id}`
  const res = await protectMutation(api, "DELETE")
  return res.json()
}

// Admin: all Equipment (Pending, Approved, Rejected)
export const getAdminEquipments = async (query = ""): Promise<EquipmentResponse> => {
  const api = `${BASE_URL}/admin/equipments?${query}`

  const res = await authFetch(api)

  return res.json()
}

// show admin route all equipment rentals:
export const getAllRentals = async (page = ""):Promise<RentalsResponse> => {
  const api = `${BASE_URL}/admin/rentals?page=${page}`
  const res = await authFetch(api);
  return res.json()
}

// updated rental status
export const updateRentalStatus = async (id: string, status: string) => {
  const api = `${BASE_URL}/admin/rentals/${id}`
  const res = await protectMutation(api, "PATCH", { status })
  return res.json()
}
