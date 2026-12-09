"use client"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"
import { Skeleton } from "@/components/ui/skeleton"
import { useSession } from "@/lib/auth-client"
import type { LucideIcon } from "lucide-react"
import {
  CalendarCheck,
  ClipboardList,
  Heart,
  Home,
  LayoutDashboard,
  Package,
  PackagePlus,
  Users,
  User,
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect } from "react"

export type Role = "customer" | "owner" | "admin"

export type MenuItem = {
  id: string
  name: string
  url: string
  icon: LucideIcon
}

// Menus follow the assignment: Customer / Owner / Admin dashboards
const menuItemsByRole: Record<Role, MenuItem[]> = {
  customer: [
    {
      id: "customer-dashboard",
      name: "Dashboard",
      url: "/dashboard/customer",
      icon: LayoutDashboard,
    },
    {
      id: "customer-rentals",
      name: "My Rentals",
      url: "/dashboard/customer/my-rentals",
      icon: CalendarCheck,
    },
    {
      id: "customer-favorites",
      name: "Favorites",
      url: "/dashboard/customer/my-favorites",
      icon: Heart,
    },
    { id: "customer-profile", name: "Profile", url: "/profile", icon: User },
  ],
  
  owner: [
    {
      id: "owner-dashboard",
      name: "Dashboard",
      url: "/dashboard/owner",
      icon: LayoutDashboard,
    },
    {
      id: "owner-add-equipment",
      name: "Add Equipment",
      url: "/dashboard/owner/add-equipment",
      icon: PackagePlus,
    },
    {
      id: "owner-my-equipment",
      name: "My Equipment",
      url: "/dashboard/owner/my-equipment",
      icon: Package,
    },
    {
      id: "owner-rentals",
      name: "My Equipment Rental",
      url: "/dashboard/owner/my-rentals",
      icon: ClipboardList,
    },
    { id: "owner-profile", name: "My Profile", url: "/profile", icon: User },
  ],
  admin: [
    {
      id: "admin-dashboard",
      name: "Dashboard",
      url: "/dashboard/admin",
      icon: LayoutDashboard,
    },
    {
      id: "admin-users",
      name: "All Users",
      url: "/dashboard/admin/all-users",
      icon: Users,
    },
    {
      id: "admin-equipment",
      name: "All Equipment",
      url: "/dashboard/admin/my-all-equipments",
      icon: Package,
    },
    {
      id: "admin-rentals",
      name: "All Rentals",
      url: "/dashboard/admin/my-all-rentals",
      icon: ClipboardList,
    },
    { id: "admin-profile", name: "My Profile", url: "/profile", icon: User },
  ],
}

function isRole(value: unknown): value is Role {
  return value === "customer" || value === "owner" || value === "admin"
}

// Design: menu button-common style 
const menuButtonClass =
  "h-10 rounded-lg px-3 font-medium text-gray-600 transition-colors " +
  "hover:bg-brand-primary/5 hover:text-brand-primary " +
  "data-[active=true]:bg-brand-primary/10 data-[active=true]:text-brand-primary " +
  "data-[active=true]:font-semibold"

export function DashboardSidebar() {
  const pathname = usePathname()
  const { data: session, isPending } = useSession()

  const { setOpenMobile } = useSidebar() // shadcn hook

  // page change korle sidebar mobile screen e off hobe,
  useEffect(() => {
    setOpenMobile(false)
  }, [pathname, setOpenMobile])

  const role: Role = isRole(session?.user?.role)
    ? session.user.role
    : "customer"
  const menuItems = menuItemsByRole[role]

  // The dashboard root (e.g. /dashboard/owner) must match exactly,
  // other items stay active on nested routes too.
  const isActive = (url: string) =>
    url === `/dashboard/${role}`
      ? pathname === url
      : pathname === url || pathname.startsWith(`${url}/`)

  return (
    <Sidebar>
      {/* Logo */}
      <SidebarHeader className="border-b px-4 py-5">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-brand-primary to-brand-secondary text-lg font-bold text-white shadow-sm">
            R
          </div>
          <span className="text-xl font-bold tracking-tight text-gray-900">
            Rent<span className="text-brand-primary">hobe</span>
          </span>
        </Link>
      </SidebarHeader>

      {/* Menu */}
      <SidebarContent className="px-2 py-4">
        <SidebarGroup>
          <SidebarMenu className="gap-1">
            {isPending ? (
              Array.from({ length: 5 }).map((_, i) => (
                <SidebarMenuItem key={i}>
                  <div className="flex h-10 items-center gap-3 px-3">
                    {/* Icon Skeleton */}
                    <Skeleton className="h-4 w-4 rounded-md" />

                    {/* Text Skeleton */}
                    <Skeleton
                      className={`h-4 ${i % 2 === 0 ? "w-3/4" : "w-1/2"}`}
                    />
                  </div>
                </SidebarMenuItem>
              ))
            ) : (
              <>
                {menuItems.map((item) => (
                  <SidebarMenuItem key={item.id}>
                    <SidebarMenuButton
                      isActive={isActive(item.url)}
                      className={menuButtonClass}
                      render={<Link href={item.url} />}
                    >
                      <item.icon className="h-5 w-5" />
                      <span>{item.name}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}

                <SidebarMenuItem>
                  <SidebarMenuButton
                    isActive={pathname === "/"}
                    className={menuButtonClass}
                    render={<Link href="/" />}
                  >
                    <Home className="h-5 w-5" />
                    <span>Home</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </>
            )}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      {/* User info */}
      <SidebarFooter className="border-t p-4">
        {isPending ? (
          <div className="flex items-center gap-3">
            <Skeleton className="h-10 w-10 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-3 w-36" />
            </div>
          </div>
        ) : (
          session?.user && (
            <div className="flex items-center gap-3">
              {/* নামের প্রথম অক্ষর */}
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-secondary/10 text-sm font-bold text-brand-secondary">
                {session.user.name?.charAt(0).toUpperCase()}
              </div>

              <div className="min-w-0 flex-1 text-sm">
                <p className="truncate font-semibold text-gray-900">
                  {session.user.name}
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  {session.user.email}
                </p>
              </div>

              {/* Role badge */}
              <span className="shrink-0 rounded-full bg-brand-primary/10 px-2 py-0.5 text-[10px] font-semibold uppercase text-brand-primary">
                {role}
              </span>
            </div>
          )
        )}
      </SidebarFooter>
    </Sidebar>
  )
}