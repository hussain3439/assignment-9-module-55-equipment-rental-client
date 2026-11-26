import { Equipment } from "@/app/types/type"

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL


export const getEquipments = async (email: string):Promise<Equipment[]> => {
  const res = await fetch(`${BASE_URL}/equipments/${encodeURIComponent(email)}`)

  if (!res.ok) {
    throw new Error("Failed to get equipments")
  }
  return res.json()
}

export const getAllEquipments = async(query = ''):Promise<Equipment[]> => {
    const res = await fetch(`${BASE_URL}/equipments?${query}`)
    return res.json();
}

/**
 * Fetch equipments from the backend with search, filter and sort query params.
 * Only approved equipments are returned by the API.
 */
// export const fetchEquipments = async (
//   params: Record<string, string>
// ): Promise<Equipment[]> => {
//   const query = new URLSearchParams(params).toString()
//   const res = await fetch(`${BASE_URL}/equipments?${query}`, {
//     cache: "no-store",
//   })
//   if (!res.ok) {
//     throw new Error("Failed to fetch equipments")
//   }
//   return res.json()
// }
