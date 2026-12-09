"use client"

import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { MoreHorizontal, Check, CheckCheck, X } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { updateRentalStatus } from "@/lib/actions/adminEquipment"

type Props = {
  id: string
  bookingStatus: string
  paymentStatus: string
  endDate: string
}

const RentalAction = ({ id, bookingStatus, paymentStatus, endDate }: Props) => {
  const router = useRouter()
  const today = new Date().toLocaleDateString("en-CA", {
    timeZone: "Asia/Dhaka",
  })

  const changeStatus = async (status: string) => {
    const data = await updateRentalStatus(id, status)

    if (data.success) {
      toast.success(`Booking ${status} status updated successfully!`)
      router.refresh()
    } else {
      toast.error("Status is not update ")
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="rounded-md p-2 hover:bg-muted">
        <MoreHorizontal className="h-4 w-4" />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-40">
        <DropdownMenuItem
          disabled={bookingStatus !== "pending" || paymentStatus !== "paid"}
          onClick={() => changeStatus("confirmed")}
        >
          <Check className="mr-2 h-4 w-4 text-green-600" /> Confirm
        </DropdownMenuItem>

        <DropdownMenuItem
          disabled={
            bookingStatus !== "confirmed" ||
            paymentStatus !== "paid" ||
            endDate > today
          }
          onClick={() => changeStatus("completed")}
        >
          <CheckCheck className="mr-2 h-4 w-4 text-secondary" />
          Complete
        </DropdownMenuItem>

        <DropdownMenuItem
          disabled={bookingStatus !== "pending" || paymentStatus !== "unpaid"}
          onClick={() => changeStatus("cancelled")}
          className="text-red-600"
        >
          <X className="mr-2 h-4 w-4" /> Cancel
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default RentalAction
