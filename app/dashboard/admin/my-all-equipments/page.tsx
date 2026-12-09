
import EquipmentActions from "@/components/admin/EquipmentAction";

import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import PaginationPage from "@/components/shared/Pagination";
import { getAdminEquipments } from "@/lib/actions/adminEquipment";

// Status badges: approved/rejected keep semantic success/destructive colors;
// pending uses the brand accent as an attention indicator.
const statusColor: Record<string, string> = {
  pending: "bg-accent/20 text-accent-foreground",
  approved: "bg-green-100 text-green-700",
  rejected: "bg-red-100 text-red-700",
};

const MyAllEquipmentPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) => {
  const { page } = await searchParams;
  const data = await getAdminEquipments(`page=${page || 1}&limit=6`);
  const { equipments, pagination } = data;

  return (
    <div className="space-y-4 p-6">
      <div>
        <h1 className="text-2xl font-bold">All Equipment</h1>
        <p className="text-sm text-muted-foreground">
          Total {pagination.total} equipment
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Quantity</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {equipments.map((item) => {
              const status = item.status || "pending";

              return (
                <TableRow key={item._id}>
                  <TableCell className="font-medium">{item.name}</TableCell>
                  <TableCell>{item.category}</TableCell>
                  <TableCell>${item.price}</TableCell>
                  <TableCell>{item.quantity}</TableCell>
                  <TableCell>
                    <Badge className={`capitalize ${statusColor[status]}`}>
                      {status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <EquipmentActions id={item._id} status={status} />
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
     {/* Pagination */}
<PaginationPage
  currentPage={pagination.page}
  totalPages={pagination.totalPages}
  basePath="/dashboard/admin/my-all-equipments" 
/>
    </div>
  );
};

export default MyAllEquipmentPage;