"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { MoreHorizontal, Check, X, Pencil, Trash2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { deleteEquipmentAdminAction, updateEquipmentStatus, } from "@/lib/actions/adminEquipment";

const EquipmentActions = ({ id, status }: { id: string; status: string }) => {
  const router = useRouter();

  const changeStatus = async (newStatus: string) => {
    const data = await updateEquipmentStatus(id, newStatus);

    if (data.success) {
      toast.success(`Equipment ${newStatus} হয়েছে`);
      router.refresh(); // টেবিল নতুন data দেখাবে
    } else {
      toast.error("Status update হয়নি");
    }
  };

  const handleDelete = async () => {

    const data = await deleteEquipmentAdminAction(id);

    if (data.success) {
      toast.success("Equipment delete successfully!");
      router.refresh();
    } else {
      toast.error("Delete not succes");
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="rounded-md p-2 hover:bg-muted">
        <MoreHorizontal className="h-4 w-4" />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-40">
        <DropdownMenuItem
          disabled={status === "approved"}
          onClick={() => changeStatus("approved")}
        >
          <Check className="mr-2 h-4 w-4 text-green-600" /> Approve
        </DropdownMenuItem>

        <DropdownMenuItem
          disabled={status === "rejected"}
          onClick={() => changeStatus("rejected")}
        >
          <X className="mr-2 h-4 w-4 text-orange-600" /> Reject
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={() => router.push(`/dashboard/admin/edit-equipment/${id}`)}
        >
          <Pencil className="mr-2 h-4 w-4" /> Update
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <DropdownMenuItem onClick={handleDelete} className="text-red-600">
          <Trash2 className="mr-2 h-4 w-4" /> Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default EquipmentActions;