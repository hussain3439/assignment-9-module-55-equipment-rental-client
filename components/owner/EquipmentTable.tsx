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
import DeleteEquipment from "./DeleteEquipment"
import { useRouter } from "next/navigation"
import UpdateEquipment from "./UpdateEquipment"

type EquipmentTableProps = {
  equipments: Equipment[]
}

// Badge colors + dot color for each status.
// Approved/rejected keep semantic success/destructive colors; pending uses
// the brand accent as an attention indicator.
const statusStyles: Record<string, { badge: string; dot: string }> = {
  pending: {
    badge:
      "bg-accent/20 text-accent-foreground border-accent/30 dark:bg-accent/30 dark:text-accent-foreground dark:border-accent",
    dot: "bg-accent",
  },
  approved: {
    badge:
      "bg-green-100 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-300 dark:border-green-800",
    dot: "bg-green-600",
  },
  rejected: {
    badge:
      "bg-red-100 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-800",
    dot: "bg-red-500",
  },
}

export function EquipmentTable({ equipments }: EquipmentTableProps) {
  // Empty handler functions — fill these in with your own logic later
 
 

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
                          className="border-destructive/40 bg-destructive/20 text-destructive dark:border-destructive dark:bg-destructive/30 dark:text-destructive"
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
                          <Link href={`/all-equipments/${equipment._id}`}>
                            <Eye className="h-4 w-4" />
                            <span className="sr-only">View Details</span>
                          </Link>
                        </Button>

                        <UpdateEquipment equipment={equipment} />

                        <DeleteEquipment equipmentId={equipment._id} />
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