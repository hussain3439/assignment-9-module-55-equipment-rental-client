const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL


import { Equipment } from "@/app/types/type"

export const getFeaturedEquipments = async():Promise<Equipment[]> => {
  const res = await fetch(`${BASE_URL}/featured-equipments`)
  return res.json()
}
export const getCategoryEquipments = async (): Promise<string[]> => {
  const res = await fetch(`${BASE_URL}/category-equipments`)
  return res.json()
}
export const getRecentEquipments = async():Promise<Equipment[]> => {
  const res = await fetch(`${BASE_URL}/recent-equipments`)
  return res.json()
}
