import UserAction from "@/components/admin/UserAction"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { getAllUsers } from "@/lib/actions/user"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search } from "lucide-react"
import PaginationPage from "@/components/shared/Pagination"

// Role badges use brand colors (not status semantics).
const roleColor: Record<string, string> = {
  admin: "bg-secondary text-secondary-foreground",
  owner: "bg-primary text-primary-foreground",
  customer: "bg-accent/20 text-accent-foreground",
}
const selectStyle =
  "h-10 cursor-pointer rounded-md border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"

const AdminAllUsersPage = async ({
  searchParams,
}: {
  searchParams: Promise<{
    search?: string
    role?: string
    sort?: string
    page?: string
  }>
}) => {
  const {
    search = "",
    role = "",
    sort = "newest",
    page = "1",
  } = await searchParams
  const users = await getAllUsers(search, role, sort)

  // pagination
  const limit = 5 
  const currentPage = Number(page) || 1
  const totalPages = Math.ceil(users.length / limit)
  const start = (currentPage - 1) * limit
  const pageUsers = users.slice(start, start + limit)

  // if the page change but search, filter, sort absouletly will 
  const query = new URLSearchParams({ search, role, sort }).toString()

  return (
    <div className="min-w-0 space-y-4 p-4 sm:p-6">
      <div>
        <h1 className="text-2xl font-bold">All Users</h1>
        <p className="text-sm text-muted-foreground">
          Total {users.length} users
        </p>
      </div>
      {/* search, filter or soort */}
      <form className="flex flex-col gap-3 rounded-xl border bg-card p-4 shadow-sm sm:flex-row sm:flex-wrap sm:items-center">
        {/* Search input,  icon */}
        <div className="relative sm:min-w-60 sm:flex-1">
          <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            key={search}
            name="search"
            defaultValue={search}
            placeholder="Search by name..."
            className="h-10 pl-9"
          />
        </div>

        <select
          key={`role-${role}`}
          name="role"
          defaultValue={role}
          className={selectStyle}
        >
          <option value="">All Roles</option>
          <option value="customer">Customer</option>
          <option value="owner">Owner</option>
          <option value="admin">Admin</option>
        </select>

        <select
          key={`sort-${sort}`}
          name="sort"
          defaultValue={sort}
          className={selectStyle}
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="name">Name (A-Z)</option>
        </select>

        <Button type="submit" className="h-10 px-6">
          Search
        </Button>
      </form>

      <div className="overflow-x-auto rounded-xl border bg-card shadow-sm">
        <Table className="min-w-[650px]">
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Registration Date</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {pageUsers.map((user) => {
              const role = user.role || "customer"

              return (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">{user.name}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {user.email}
                  </TableCell>
                  <TableCell>
                    <Badge className={`capitalize ${roleColor[role]}`}>
                      {role}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {new Date(user.createdAt).toLocaleDateString("en-GB", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                      timeZone: "Asia/Dhaka",
                    })}
                  </TableCell>
                  <TableCell>
                    <UserAction
                      userId={user.id}
                      currentRole={user.role || "customer"}
                    />{" "}
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </div>
      <PaginationPage
        currentPage={currentPage}
        totalPages={totalPages}
        query={query}
        basePath="/dashboard/admin/all-users"
      />
    </div>
  )
}

export default AdminAllUsersPage
