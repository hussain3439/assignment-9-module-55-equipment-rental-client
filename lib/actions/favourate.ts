"use server"
import { FavoriteData } from "@/app/types/type"
import { authFetch, protectMutation } from "./core/server"

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL

export const createFavourates = async (data: FavoriteData) => {
  const api = `${BASE_URL}/favorites`
  const res = await protectMutation(api, "POST", data)
  const result = await res.json()

  if (!res.ok) {
    throw new Error(result.message || "Failed to add favorite")
  }

  return result
}

// favorites check api:
export const checkFavorite = async (
  customerId: string,
  equipmentId: string
) => {
  const res = await fetch(
    `${BASE_URL}/favorites/check?customerId=${customerId}&equipmentId=${equipmentId}`
  )

  if (!res.ok) {
    throw new Error("Failed to check favorite")
  }

  return res.json()
}

// show all favorites:
export const getAllFavorites = async (customerId: string) => {
  const api = `${BASE_URL}/favorites?customerId=${customerId}`
  const res = await authFetch(api)
  return res.json()
}

// delete favorites:
export const deleteFavorite = async (id: string) => {
  const api = `${BASE_URL}/favorites/${id}`
  const res = await protectMutation(api, "DELETE")
  return res.json()
}
