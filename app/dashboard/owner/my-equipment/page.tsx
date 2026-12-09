import { getEquipments } from "@/lib/api/equipment"
import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { EquipmentTable } from "@/components/owner/EquipmentTable"

const MyEquipmentPage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  })
  const email = session?.user?.email
  // console.log(email)
  if (!email) redirect("/sign-in")

  const result = await getEquipments(email)
  // console.log(result)

  return (
    <div className="mx-auto w-full max-w-7xl p-4 sm:p-6 lg:p-8">
      <EquipmentTable equipments={result} />
    </div>
  )
}

export default MyEquipmentPage
