import { getAllFavorites } from "@/lib/actions/favourate"
import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import MyFavoritesTable from "@/components/customer/MyFavoritesTable"
import { notFound } from "next/navigation"

const MyFavoritesPage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  })
  if (!session) {
    return
  }

  const result = await getAllFavorites(session?.user.id as string)

  if (!result) notFound()

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-bold">My Favorites</h1>
        <p className="text-sm text-muted-foreground">
          Total saved equipment: {result.length}
        </p>
      </div>

      <MyFavoritesTable favorites={result} />
    </div>
  )
}

export default MyFavoritesPage
