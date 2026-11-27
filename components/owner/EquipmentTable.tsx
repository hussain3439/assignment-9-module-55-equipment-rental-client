"use client"

import Link from "next/link"
import { Eye, PackageOpen, Pencil, Plus, Trash2 } from "lucide-react"

import { Equipment } from "@/app/types/type"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

type EquipmentTableProps = {
  equipments: Equipment[]
}

// Badge colors + dot color for each status
const statusStyles: Record<string, { badge: string; dot: string }> = {
  pending: {
    badge:
      "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950 dark:text-amber-300 dark:border-amber-900",
    dot: "bg-amber-500",
  },
  approved: {
    badge:
      "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-900",
    dot: "bg-emerald-500",
  },
  rejected: {
    badge:
      "bg-red-50 text-red-700 border-red-200 dark:bg-red-950 dark:text-red-300 dark:border-red-900",
    dot: "bg-red-500",
  },
}

export function EquipmentTable({ equipments }: EquipmentTableProps) {
  // Empty handler functions — fill these in with your own logic later
  const handleUpdate = (id?: string) => {
    // TODO: implement update
  }

  const handleDelete = (id?: string) => {
    // TODO: implement delete
  }

  return (
    <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
      {/* Top bar: title, total count, add button */}
      <div className="flex flex-col gap-3 border-b px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <h2 className="text-lg font-semibold">My Equipment</h2>
          <p className="text-sm text-muted-foreground">
            {equipments.length} {equipments.length === 1 ? "item" : "items"} listed
          </p>
        </div>

        <Button  size="sm">
          <Link className="flex items-center" href="/dashboard/owner/add-equipment">
            <Plus className="mr-1 h-4 w-4" />
            Add Equipment
          </Link>
        </Button>
      </div>

      {/* Empty state */}
      {equipments.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-2 px-4 py-16 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-muted">
            <PackageOpen className="h-7 w-7 text-muted-foreground" />
          </div>
          <p className="font-medium">No equipment added yet</p>
          <p className="text-sm text-muted-foreground">
            Add your first equipment to start earning from rentals.
          </p>
        </div>
      ) : (
        // overflow-x-auto = scrolls sideways on small screens
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50 hover:bg-muted/50">
                <TableHead className="px-4 text-xs font-semibold uppercase tracking-wide sm:px-6">
                  Equipment Name
                </TableHead>
                <TableHead className="text-xs font-semibold uppercase tracking-wide">
                  Category
                </TableHead>
                <TableHead className="text-xs font-semibold uppercase tracking-wide">
                  Rental Price
                </TableHead>
                <TableHead className="text-xs font-semibold uppercase tracking-wide">
                  Available Quantity
                </TableHead>
                <TableHead className="text-xs font-semibold uppercase tracking-wide">
                  Status
                </TableHead>
                <TableHead className="px-4 text-right text-xs font-semibold uppercase tracking-wide sm:px-6">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {equipments.map((equipment) => {
                // Works with "Pending", "pending", or missing status
                const statusKey = (equipment.status || "pending").toLowerCase()
                const style = statusStyles[statusKey] || statusStyles.pending
                const statusLabel =
                  statusKey.charAt(0).toUpperCase() + statusKey.slice(1)

                return (
                  <TableRow key={equipment._id} className="hover:bg-muted/40">
                    {/* Name */}
                    <TableCell className="whitespace-nowrap px-4 font-medium sm:px-6">
                      {equipment.name}
                    </TableCell>

                    {/* Category */}
                    <TableCell className="whitespace-nowrap text-muted-foreground">
                      {equipment.category}
                    </TableCell>

                    {/* Price */}
                    <TableCell className="whitespace-nowrap">
                      <span className="font-semibold">${equipment.price}</span>
                      <span className="text-sm text-muted-foreground">
                        {" "}
                        / {equipment.rentalType}
                      </span>
                    </TableCell>

                    {/* Quantity */}
                    <TableCell>
                      {equipment.quantity > 0 ? (
                        <span className="font-medium">{equipment.quantity}</span>
                      ) : (
                        <Badge
                          variant="outline"
                          className="border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300"
                        >
                          Out of stock
                        </Badge>
                      )}
                    </TableCell>

                    {/* Status */}
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={`gap-1.5 ${style.badge}`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
                        {statusLabel}
                      </Badge>
                    </TableCell>

                    {/* Actions */}
                    <TableCell className="px-4 sm:px-6">
                      <div className="flex items-center justify-end gap-1">
                        <Button
                         
                          size="icon"
                          variant="ghost"
                          title="View Details"
                        >
                          <Link href={`/equipments/${equipment._id}`}>
                            <Eye className="h-4 w-4" />
                            <span className="sr-only">View Details</span>
                          </Link>
                        </Button>

                        <Button
                          size="icon"
                          variant="ghost"
                          title="Update"
                          onClick={() => handleUpdate(equipment._id)}
                        >
                          <Pencil className="h-4 w-4" />
                          <span className="sr-only">Update</span>
                        </Button>

                        <Button
                          size="icon"
                          variant="ghost"
                          title="Delete"
                          className="text-red-600 hover:bg-red-50 hover:text-red-700 dark:hover:bg-red-950"
                          onClick={() => handleDelete(equipment._id)}
                        >
                          <Trash2 className="h-4 w-4" />
                          <span className="sr-only">Delete</span>
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  )
}