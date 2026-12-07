"use client"

import Link from "next/link"
import { Calendar, Eye, Heart, MapPin, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import Image from "next/image"
import { deleteFavorite } from "@/lib/actions/favourate"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

type Favorite = {
  _id: string
  customerId: string
  equipmentId: string
  name: string
  image: string
  category: string
  price: number
  location: string
  createdAt: string
}

const MyFavoritesTable = ({ favorites }: { favorites: Favorite[] }) => {
  const router = useRouter()
  const handleRemove = async (id: string) => {
    const result = await deleteFavorite(id)
    if (result.deletedCount) {
      toast.success("Remove from favorite!")
      router.refresh()
    }else{
      toast.error('Your favourite is not deleted!')
    }
  }

  if (favorites.length === 0) {
    return (
      <div className="flex w-full flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-20 text-center shadow-sm">
        <div className="flex size-16 items-center justify-center rounded-full bg-red-50 ring-8 ring-red-50/50">
          <Heart className="size-7 text-red-400" />
        </div>
        <h3 className="mt-5 text-lg font-semibold text-gray-900">
          No favorites yet
        </h3>
        <p className="mt-1.5 max-w-sm text-sm text-gray-500">
          If you click a heart favorite then see this list.
        </p>
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      {/* Card header */}
      <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
        <div className="flex items-center gap-2.5">
          <div className="flex size-8 items-center justify-center rounded-lg bg-red-50">
            <Heart className="size-4 fill-red-500 text-red-500" />
          </div>
          <h2 className="text-base font-semibold text-gray-900">
            Saved Equipment
          </h2>
        </div>
        <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
          {favorites.length} {favorites.length === 1 ? "item" : "items"}
        </span>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-b border-gray-100 bg-gray-50/70 hover:bg-gray-50/70">
              <TableHead className="h-11 pl-6 text-xs font-semibold tracking-wider text-gray-500 uppercase">
                Equipment
              </TableHead>
              <TableHead className="h-11 text-xs font-semibold tracking-wider text-gray-500 uppercase">
                Category
              </TableHead>
              <TableHead className="h-11 text-xs font-semibold tracking-wider text-gray-500 uppercase">
                Location
              </TableHead>
              <TableHead className="h-11 text-xs font-semibold tracking-wider text-gray-500 uppercase">
                Price
              </TableHead>
              <TableHead className="h-11 text-xs font-semibold tracking-wider text-gray-500 uppercase">
                Added On
              </TableHead>
              <TableHead className="h-11 pr-6 text-right text-xs font-semibold tracking-wider text-gray-500 uppercase">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {favorites?.map((item) => (
              <TableRow
                key={item._id}
                className="group border-b border-gray-100 transition-colors last:border-0 hover:bg-gray-50/80"
              >
                {/* Image + Name */}
                <TableCell className="py-4 pl-6">
                  <div className="flex items-center gap-4">
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={56}
                      height={56}
                      className="size-14 rounded-xl object-cover ring-1 ring-gray-200 transition-transform group-hover:scale-105"
                    />
                    <span className="max-w-[180px] truncate font-medium text-gray-900">
                      {item.name}
                    </span>
                  </div>
                </TableCell>

                {/* Category */}
                <TableCell>
                  <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium whitespace-nowrap text-emerald-700 ring-1 ring-emerald-600/20 ring-inset">
                    {item.category}
                  </span>
                </TableCell>

                {/* Location */}
                <TableCell>
                  <div className="flex max-w-[200px] items-center gap-1.5 text-sm text-gray-600">
                    <MapPin className="size-4 shrink-0 text-gray-400" />
                    <span className="truncate">{item.location}</span>
                  </div>
                </TableCell>

                {/* Price */}
                <TableCell>
                  <span className="text-base font-semibold text-gray-900">
                    ${item.price}
                  </span>
                </TableCell>

                {/* Date */}
                <TableCell>
                  <div className="flex items-center gap-1.5 text-sm whitespace-nowrap text-gray-500">
                    <Calendar className="size-4 text-gray-400" />
                    {new Date(item.createdAt).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </div>
                </TableCell>

                {/* Actions */}
                <TableCell className="pr-6">
                  <div className="flex justify-end gap-2">
                    <Button
                      size="icon"
                      variant="outline"
                      title="View details"
                      className="size-9 rounded-lg border-gray-200 text-gray-600 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
                    >
                      <Link href={`/all-equipments/${item.equipmentId}`}>
                        <Eye className="size-4" />
                      </Link>
                    </Button>

                    <Button
                      size="icon"
                      variant="outline"
                      title="Remove favorite"
                      className="size-9 rounded-lg border-gray-200 text-gray-600 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                      onClick={() => handleRemove(item._id)}
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

export default MyFavoritesTable
