
import { getCategoryEquipments } from "@/lib/actions/featured&category"
import PopularClient from "./PopularClient"




export default async function PopularCategories() {
  const categories = await getCategoryEquipments()

  return (
 <PopularClient categories={categories} />
  )
}
