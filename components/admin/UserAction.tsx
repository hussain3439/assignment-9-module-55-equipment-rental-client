"use client"

import { MoreHorizontal } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import { updateUserRole } from "@/lib/api/user"
import { toast } from "sonner"
import { useRouter } from "next/navigation"

type Props = {
  userId: string
  currentRole: string
}

const UserAction = ({ userId, currentRole }: Props) => {
  const router = useRouter()

  const handleChangeRole = async (role: "customer" | "owner" | "admin") => {
    const result = await updateUserRole(userId, role)
    // console.log(result)

    if (result.modifiedCount > 0) {
      toast.success(`Role ${role} updated successfully`)
      router.refresh()
    } else {
      toast.error("The user role is not update")
    }
  }
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="rounded-md p-2 hover:bg-muted">
        <MoreHorizontal className="h-4 w-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuItem
          disabled={currentRole === "customer"}
          onClick={() => handleChangeRole("customer")}
        >
          Make Customer
        </DropdownMenuItem>
        <DropdownMenuItem
          disabled={currentRole === "owner"}
          onClick={() => handleChangeRole("owner")}
        >
          Make Owner
        </DropdownMenuItem>
        <DropdownMenuItem
          disabled={currentRole === "admin"}
          onClick={() => handleChangeRole("admin")}
        >
          Make Admin
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>Manage User</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default UserAction
