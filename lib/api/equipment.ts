'use server'
import { Equipment, EquipmentResponse } from "@/app/types/type"
import { authFetch } from "../actions/core/server"

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL

export const getEquipments = async (email: string): Promise<Equipment[]> => {
  const api = `${BASE_URL}/equipments/owner/${encodeURIComponent(email)}`
  const res = await authFetch(api)
  return res.json()
}

export const getAllEquipments = async (query = ""): Promise<EquipmentResponse> => {
  const res = await fetch(`${BASE_URL}/equipments?${query}`)
  return res.json()
}

export const getSingleEquipment = async (equipmentId: string) => {
  const api = `${BASE_URL}/equipments/${equipmentId}`
  const res = await authFetch(api)
  if (!res.ok) return null
  return res.json()
}
