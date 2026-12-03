import { Equipment, EquipmentResponse } from "@/app/types/type"

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL


export const getEquipments = async (email: string):Promise<Equipment[]> => {
  const res = await fetch(`${BASE_URL}/equipments/owner/${encodeURIComponent(email)}`)
  return res.json()
}

export const getAllEquipments = async(query = ''):Promise<EquipmentResponse> => {
    const res = await fetch(`${BASE_URL}/equipments?${query}`)
    return res.json();
}

export const getSingleEquipment = async(equipmentId:string) => {
  const res = await fetch(`${BASE_URL}/equipments/${equipmentId}`)
  return res.json()
}


