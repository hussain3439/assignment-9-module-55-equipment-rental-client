import { getOwnerRentals } from "@/lib/actions/booking"
import { auth } from "@/lib/auth"
import { headers } from "next/headers"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { Badge } from "@/components/ui/badge"
import { CalendarDays, Package, Users } from "lucide-react"
import PaginationPage from "@/components/shared/Pagination"

const MyRentalsPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>
}) => {
  // Get logged-in user session
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  if (!session?.user) {
    return (
      <div className="p-6 text-center">Please login to view your rentals.</div>
    )
  }

  const ownerId = session.user.id

  //   searchParams use for pagination
  const { page } = await searchParams

  const currentPage = Math.max(1, Number(page) || 1)

  const rentalsData = await getOwnerRentals(ownerId, currentPage)

  const rentals = rentalsData?.bookings ?? [] //server jeno crush na kore tai nullish coaling operator use kora holo

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    })
  }

  // Semantic status colors are preserved so users are not confused:
  // paid/completed = success (green), unpaid/cancelled = destructive (red),
  // pending/confirmed = attention / brand (accent / secondary).
  const paymentStyles = {
    paid: "bg-green-100 text-green-700 hover:bg-green-100",
    unpaid: "bg-red-100 text-red-700 hover:bg-red-100",
    pending: "bg-accent/20 text-accent-foreground hover:bg-accent/30",
  }

  const bookingStyles = {
    confirmed: "bg-secondary/20 text-secondary-foreground hover:bg-secondary/30",
    pending: "bg-accent/20 text-accent-foreground hover:bg-accent/30",
    cancelled: "bg-red-100 text-red-700 hover:bg-red-100",
    completed: "bg-green-100 text-green-700 hover:bg-green-100",
  }

  return (
    <div className="space-y-6 p-4 md:p-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          My Equipment Rentals
        </h1>

        <p className="mt-1 text-sm text-muted-foreground">
          Manage all rental bookings for your equipment.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="rounded-lg bg-secondary/20 p-3 text-secondary">
              <Package className="h-6 w-6" />
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Total Rentals</p>
              <h2 className="text-2xl font-bold">
                {rentalsData.totalBookings}
              </h2>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="rounded-lg bg-primary/20 p-3 text-primary">
              <Users className="h-6 w-6" />
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Total Customers</p>
              <h2 className="text-2xl font-bold">
                {" "}
                {rentalsData.totalCustomers}
              </h2>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Rentals Table */}
      <Card>
        <CardHeader>
          <CardTitle>Rental Information</CardTitle>
          <CardDescription>
            All customers who rented your equipment.
          </CardDescription>
        </CardHeader>

        <CardContent>
          {rentals.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <CalendarDays className="mb-3 h-12 w-12 text-muted-foreground" />

              <h3 className="text-lg font-semibold">No Rentals Found</h3>

              <p className="mt-1 text-sm text-muted-foreground">
                You don t have any equipment rental bookings yet.
              </p>
            </div>
          ) : (
            <div className="w-full overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Customer Information</TableHead>
                    <TableHead>Equipment Information</TableHead>
                    <TableHead>Rental Duration</TableHead>
                    <TableHead>Required Quantity</TableHead>
                    <TableHead>Booking Amount</TableHead>
                    <TableHead>Payment Status</TableHead>
                    <TableHead>Booking Status</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {rentals.map((rental) => (
                    <TableRow key={rental._id}>
                      {/* Customer */}
                      <TableCell>
                        <div className="min-w-[180px] space-y-1">
                          <p className="font-medium">{rental.customerName}</p>

                          <p className="text-xs text-muted-foreground">
                            {rental.customerEmail}
                          </p>

                          <p className="text-xs text-muted-foreground">
                            {rental.contactPhone}
                          </p>
                        </div>
                      </TableCell>

                      {/* Equipment */}
                      <TableCell>
                        <div className="min-w-[150px]">
                          <p className="font-medium">{rental.equipmentName}</p>

                          <p className="text-xs text-muted-foreground">
                            ID: {rental.equipmentId}
                          </p>
                        </div>
                      </TableCell>

                      {/* Rental Duration */}
                      <TableCell>
                        <div className="min-w-[150px] space-y-1 text-sm">
                          <p>{formatDate(rental.startDate)}</p>

                          <p className="text-muted-foreground">
                            to {formatDate(rental.endDate)}
                          </p>

                          <Badge variant="outline">
                            {rental.rentalDays} Days
                          </Badge>
                        </div>
                      </TableCell>

                      {/* Quantity */}
                      <TableCell>
                        <span className="font-semibold">
                          {rental.quantity} Items
                        </span>
                      </TableCell>

                      {/* Amount */}
                      <TableCell>
                        <span className="font-semibold text-primary">
                          ${rental?.totalAmount.toFixed(2)}
                        </span>
                      </TableCell>

                      {/* Payment Status */}
                      <TableCell>
                        <Badge className={paymentStyles[rental.paymentStatus]}>
                          {rental.paymentStatus}
                        </Badge>
                      </TableCell>

                      {/* Booking Status */}
                      <TableCell>
                        <Badge className={bookingStyles[rental.bookingStatus]}>
                          {rental.bookingStatus}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
      <PaginationPage
        currentPage={rentalsData.currentPage}
        totalPages={rentalsData.totalPages}
        basePath="/dashboard/owner/my-rentals"
      />
    </div>
  )
}

export default MyRentalsPage
