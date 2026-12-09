import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowUpRight, CreditCard, PackageOpen } from "lucide-react"
import type { Booking } from "@/app/types/type"
import Link from "next/link"

/* ---------- Helpers for dat formating ---------- */

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC", // timezone
  })
}

// 120 -> "$120"
function formatMoney(amount: number) {
  return `$${new Intl.NumberFormat("en-BD").format(amount)}`
}

// Semantic status colors are preserved: paid = success, unpaid = destructive,
// cancelled = neutral. Pending/confirmed use brand attention colors.
const statusStyles: Record<string, { badge: string; dot: string }> = {
  unpaid: { badge: "bg-destructive/20 text-destructive", dot: "bg-destructive" },
  paid: { badge: "bg-green-100 text-green-700", dot: "bg-green-600" },
  pending: { badge: "bg-accent/20 text-accent-foreground", dot: "bg-accent" },
  confirmed: { badge: "bg-secondary/20 text-secondary-foreground", dot: "bg-secondary" },
  cancelled: { badge: "bg-slate-100 text-slate-600", dot: "bg-slate-400" },
}

function StatusBadge({ status }: { status: string }) {
  const style = statusStyles[status] ?? statusStyles.pending

  return (
    <Badge
      variant="outline"
      className={`gap-1.5 border-transparent capitalize ${style.badge}`}
    >
      <span className={`size-1.5 rounded-full ${style.dot}`} />
      {status}
    </Badge>
  )
}

/* ---------- Component ---------- */

export function MyRentalsTable({ rentals, totalBookings }: { rentals: Booking[], totalBookings:number }) {

  if (rentals.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center gap-3 py-16 text-center">
          <PackageOpen className="size-12 text-muted-foreground" />
          <p className="font-medium text-foreground">No bookings found</p>
          <p className="text-sm text-muted-foreground">
            Equipment you rent will appear here.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between border-b">
        <CardTitle className="text-lg">My Rentals</CardTitle>
        <Badge variant="secondary">{totalBookings} total</Badge>
      </CardHeader>

      {/* for scrolling */}
      <CardContent className="overflow-x-auto p-0">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50 hover:bg-muted/50">
              <TableHead className="pl-6">Equipment Name</TableHead>
              <TableHead>Rental Start Date</TableHead>
              <TableHead>Rental End Date</TableHead>
              <TableHead>Booking Date</TableHead>
              <TableHead className="text-right">Total Amount</TableHead>
              <TableHead>Payment Status</TableHead>
              <TableHead className="pr-6">Booking Status</TableHead>

              <TableHead className="pr-6 text-right">Action</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {rentals.map((rental) => (
              <TableRow key={rental._id} className="hover:bg-muted/50">
                <TableCell className="pl-6 font-medium text-foreground">
                  {rental.equipmentName}
                </TableCell>

                <TableCell>{formatDate(rental.startDate)}</TableCell>

                <TableCell>{formatDate(rental.endDate)}</TableCell>

                <TableCell>{formatDate(rental.createdAt)}</TableCell>

                <TableCell className="text-right font-semibold">
                  {formatMoney(rental.totalAmount)}
                </TableCell>

                <TableCell>
                  <StatusBadge status={rental.paymentStatus} />
                </TableCell>

                <TableCell>
                  <StatusBadge status={rental.bookingStatus} />
                </TableCell>

                {/* Action column */}
                <TableCell className="pr-6 text-right">
                  {rental.paymentStatus === "unpaid" &&
                  rental.bookingStatus !== "cancelled" ? (
                    <Link
                      href={`/payments/${rental._id}`}
                      className="inline-flex items-center gap-1.5 rounded-md border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:border-primary/50 hover:bg-primary/20"
                    >
                      <CreditCard className="size-3.5" />
                      Pay Now
                      <ArrowUpRight className="size-3.5" />
                    </Link>
                  ) : (
                    <span className="text-sm text-muted-foreground">—</span>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
