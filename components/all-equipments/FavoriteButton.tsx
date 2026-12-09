"use client"

import { useEffect, useState } from "react"
import { createFavourates, checkFavorite } from "@/lib/actions/favourate"
import { useSession } from "@/lib/auth-client"
import { Heart } from "lucide-react"
import { toast } from "sonner"

type FavoritesButtonProps = {
  equipmentId: string
  name: string
  image: string
  category: string
  price: number
  location: string
}

const FavoriteButton = ({
  equipmentId,
  name,
  image,
  category,
  price,
  location,
}: FavoritesButtonProps) => {
  const { data: session } = useSession()

  const [isFavorite, setIsFavorite] = useState(false)

  // Check existing favorite from database
  useEffect(() => {
    const customerId = session?.user?.id

    if (!customerId || session?.user?.role !== "customer") {
      return
    }

    const getFavoriteStatus = async () => {
      try {
        const result = await checkFavorite(customerId, equipmentId)

        setIsFavorite(result.isFavorite)
      } catch (error) {
        // console.log("Check Favorite Error:", error)
      }
    }

    getFavoriteStatus()
  }, [session?.user?.id, session?.user?.role, equipmentId])
  const handleFavorites = async () => {
    if (!session?.user) {
      toast.error("Please login first")
      return
    }

    if (session.user.role !== "customer") {
      toast.error("Only customer can add favorites!")
      return
    }

    if (isFavorite) {
      toast.info("Already added to favorites!")
      return
    }

    try {
      const favoriteData = {
        customerId: session.user.id,
        equipmentId,
        name,
        image,
        category,
        price,
        location,
      }

      const result = await createFavourates(favoriteData)

      if (result.insertedId) {
        setIsFavorite(true)
        toast.success("Added to favorite successfully!")
      }
    } catch (error) {
      // console.log("Favorite Error:", error)

      toast.error(
        error instanceof Error ? error.message : "Something went wrong"
      )
    }
  }

  return (
    <div>
      <button
        onClick={handleFavorites}
        type="button"
        aria-label="Add to favourites"
        title="Add to favourites"
        className="absolute top-3 right-3 flex size-9 items-center justify-center rounded-full bg-white/95 text-muted-foreground shadow-sm backdrop-blur transition-colors hover:text-primary"
      >
        <Heart
          className={`size-4 ${
            isFavorite ? "fill-primary text-primary" : "text-muted-foreground"
          }`}
        />
      </button>
    </div>
  )
}

export default FavoriteButton
