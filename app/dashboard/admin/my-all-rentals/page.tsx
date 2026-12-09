import RentalAction from "@/components/admin/RentalAction"
import PaginationPage from "@/components/shared/Pagination"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { getAllRentals } from "@/lib/actions/adminEquipment"

// Booking/payment status colors keep their semantic meaning.
const colors: Record<string, string> = {
  pending: "bg-accent/20 text-accent-foreground",
  confirmed: "bg-secondary/20 text-secondary-foreground",
  completed: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
  paid: "bg-green-100 text-green-700",
  unpaid: "bg-red-100 text-red-700",
}

export default async function AllRentalsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>
}) {
  const { page } = await searchParams
  const data = await getAllRentals(page)
  const rentals = data.bookings

  return (
    <div className="min-w-0 space-y-4 p-4 sm:p-6">
      <div>
        <h1 className="text-2xl font-bold">All Rentals</h1>
        <p className="text-sm text-muted-foreground">
          Total {data.totalBookings} bookings
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl border bg-card shadow-sm">
        <Table className="min-w-[900px]">
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead>Customer</TableHead>
              <TableHead>Owner</TableHead>
              <TableHead>Equipment</TableHead>
              <TableHead>Duration</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Payment</TableHead>
              <TableHead>Booking</TableHead>
              <TableHead>Manage</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {rentals.map((item) => (
              <TableRow key={item._id}>
                <TableCell>
                  <p className="font-medium">{item.customerName}</p>
                  <p className="text-xs text-muted-foreground">
                    {item.customerEmail}
                  </p>
                </TableCell>
                <TableCell>
                  <p className="font-medium">{item.ownerName || "N/A"}</p>
                  <p className="text-xs text-muted-foreground">
                    {item.ownerEmail}
                  </p>
                </TableCell>
                <TableCell>{item.equipmentName}</TableCell>
                <TableCell>
                  <p>{item.rentalDays} days</p>
                  <p className="text-xs text-muted-foreground">
                    {item.startDate} → {item.endDate}
                  </p>
                </TableCell>
                <TableCell className="font-semibold">
                  ${item.totalAmount}
                </TableCell>
                <TableCell>
                  <Badge className={`capitalize ${colors[item.paymentStatus]}`}>
                    {item.paymentStatus}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge className={`capitalize ${colors[item.bookingStatus]}`}>
                    {item.bookingStatus}
                  </Badge>
                </TableCell>
                <TableCell>
                  <RentalAction
                    id={item._id}
                    bookingStatus={item.bookingStatus}
                    paymentStatus={item.paymentStatus}
                    endDate={item.endDate}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <PaginationPage
        currentPage={data.currentPage}
        totalPages={data.totalPages}
        basePath="/dashboard/admin/my-all-rentals" 
      />
    </div>
  )
}
