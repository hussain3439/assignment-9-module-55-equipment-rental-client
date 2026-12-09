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
      <div className="flex w-full flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-white px-6 py-20 text-center shadow-sm">
        <div className="flex size-16 items-center justify-center rounded-full bg-primary/20 ring-8 ring-primary/30">
          <Heart className="size-7 text-primary" />
        </div>
        <h3 className="mt-5 text-lg font-semibold text-foreground">
          No favorites yet
        </h3>
        <p className="mt-1.5 max-w-sm text-sm text-muted-foreground">
          If you click a heart favorite then see this list.
        </p>
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
      {/* Card header */}
      <div className="flex items-center justify-between border-b border-border px-6 py-4">
        <div className="flex items-center gap-2.5">
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary/20">
            <Heart className="size-4 fill-primary text-primary" />
          </div>
          <h2 className="text-base font-semibold text-foreground">
            Saved Equipment
          </h2>
        </div>
        <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
          {favorites.length} {favorites.length === 1 ? "item" : "items"}
        </span>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-b border-border bg-muted/50 hover:bg-muted/50">
              <TableHead className="h-11 pl-6 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                Equipment
              </TableHead>
              <TableHead className="h-11 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                Category
              </TableHead>
              <TableHead className="h-11 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                Location
              </TableHead>
              <TableHead className="h-11 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                Price
              </TableHead>
              <TableHead className="h-11 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                Added On
              </TableHead>
              <TableHead className="h-11 pr-6 text-right text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {favorites?.map((item) => (
              <TableRow
                key={item._id}
                className="group border-b border-border transition-colors last:border-0 hover:bg-muted/50"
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
                    <span className="max-w-[180px] truncate font-medium text-foreground">
                      {item.name}
                    </span>
                  </div>
                </TableCell>

                {/* Category */}
                <TableCell>
                  <span className="inline-flex items-center rounded-full bg-accent/20 px-3 py-1 text-xs font-medium whitespace-nowrap text-accent-foreground ring-1 ring-accent/30 ring-inset">
                    {item.category}
                  </span>
                </TableCell>

                {/* Location */}
                <TableCell>
                  <div className="flex max-w-[200px] items-center gap-1.5 text-sm text-muted-foreground">
                    <MapPin className="size-4 shrink-0 text-muted-foreground" />
                    <span className="truncate">{item.location}</span>
                  </div>
                </TableCell>

                {/* Price */}
                <TableCell>
                  <span className="text-base font-semibold text-foreground">
                    ${item.price}
                  </span>
                </TableCell>

                {/* Date */}
                <TableCell>
                  <div className="flex items-center gap-1.5 text-sm whitespace-nowrap text-muted-foreground">
                    <Calendar className="size-4 text-muted-foreground" />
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
                      className="size-9 rounded-lg border-border text-muted-foreground hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
                    >
                      <Link href={`/all-equipments/${item.equipmentId}`}>
                        <Eye className="size-4" />
                      </Link>
                    </Button>

                    <Button
                      size="icon"
                      variant="outline"
                      title="Remove favorite"
                      className="size-9 rounded-lg border-border text-muted-foreground hover:border-destructive/40 hover:bg-destructive/20 hover:text-destructive"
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
