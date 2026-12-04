import { headers } from "next/headers"
import { auth } from "../auth"
import { User } from "@/app/types/type"

export const getAllUsers = async (
  search = "",
  role = "",
  sort = "newest"
): Promise<User[]> => {
  const data = await auth.api.listUsers({
    query: {
      sortBy: "name", // The field to sort by.
      sortDirection: "desc", // The direction to sort by.
    },
    // This endpoint requires session cookies.
    headers: await headers(),
  })
  const text = search.trim().toLowerCase()

  // search or filter
  const users: User[] = data.users.filter((user) => {
    const matchName = user.name.toLowerCase().includes(text)
    const matchRole = role === "" || (user.role || "customer") === role

    return matchName && matchRole
  })

  // sort
  return users.sort((a, b) => {
    if (sort === "name") return a.name.localeCompare(b.name)

    const timeA = new Date(a.createdAt).getTime()
    const timeB = new Date(b.createdAt).getTime()

    return sort === "oldest" ? timeA - timeB : timeB - timeA
  })
}
