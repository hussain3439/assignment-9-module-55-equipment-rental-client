import { FavoriteData } from "@/app/types/type";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export const createFavourates = async (data: FavoriteData) => {
  const res = await fetch(`${BASE_URL}/favorites`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await res.json();

  if (!res.ok) {
    throw new Error(result.message || "Failed to add favorite");
  }

  return result;
};

// favorites check api:
export const checkFavorite = async (customerId: string, equipmentId: string) => {
  const res = await fetch(`${BASE_URL}/favorites/check?customerId=${customerId}&equipmentId=${equipmentId}`);

  if (!res.ok) {
    throw new Error("Failed to check favorite");
  }

  return res.json();
};

// show all favorites:
export const getAllFavorites = async(customerId:string)=>{
    const res = await fetch(`${BASE_URL}/favorites?customerId=${customerId}`, {
        cache: 'no-store',
    })
    return res.json()
}

// delete favorites:
export const deleteFavorite = async(id:string) => {
    const res = await fetch(`${BASE_URL}/favorites/${id}`, {
        method: 'DELETE',
    })
    return res.json()
}