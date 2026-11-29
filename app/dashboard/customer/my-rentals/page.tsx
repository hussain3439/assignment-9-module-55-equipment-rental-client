import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { getCustomerRentals } from "@/lib/actions/booking"
import { MyRentalsTable } from "@/components/customer/MyRentalsTable"

/**
 * My Rentals page (Server Component)
 * 1. Get the logged-in user on the server with BetterAuth
 * 2. Redirect to /sign-in if not logged in
 * 3. Fetch the user's bookings with getMyBookings(customerId)
 * 4. Pass bookings to the table component
 */
export default async function MyRentalsPage() {
  // Step 1: Get session on the server
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  // Step 2: Not logged in? Go to sign-in
  if (!session?.user) {
    redirect("/sign-in")
  }

  // Step 3: Fetch bookings for this user
  const rentals = await getCustomerRentals(session.user.id)

  // Step 4: Render the table
  return (
    <div className="mx-auto w-full max-w-7xl p-4 sm:p-6 lg:p-8">
      <MyRentalsTable rentals={rentals} />
    </div>
  )
}
