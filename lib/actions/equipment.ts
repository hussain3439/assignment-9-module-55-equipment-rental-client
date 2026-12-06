'use server'
const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL //http://localhost:5000
import { Equipment, UpdateEquipmentData } from "@/app/types/type"
import { protectMutation } from "./core/server"

export const postEquipment = async (data: Equipment) => {
  const api = `${BASE_URL}/equipments`
  const res = await protectMutation(api, 'POST', data)
  return res.json()
}

// delete equipment for owner
export const  deleteEquipment = async(equipmentId: string) => {
  const api = `${BASE_URL}/equipments/${equipmentId}`;
  const res = await protectMutation(api, "DELETE",)
  return res.json()
}

// update equipment for owner
export const updateEquipment = async(equipmentId: string, updatedData:UpdateEquipmentData) => {
  const api = `${BASE_URL}/equipments/${equipmentId}`
  const res = await protectMutation(api, 'PATCH',updatedData)
  return res.json()
}