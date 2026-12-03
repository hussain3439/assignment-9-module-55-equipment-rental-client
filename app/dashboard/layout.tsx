import { SidebarProvider } from "@/components/ui/sidebar"
import { DashboardSidebar } from "./_components/DashboardSidebar"
import DashboardHeader from "./_components/DashboardHeader"


const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <SidebarProvider>
      <DashboardSidebar />

            {/* Main Content */}
      <main className="min-w-0 flex-1">

        {/* Dashboard Header */}
        <DashboardHeader />

        {/* Dashboard Page Content */}
        <div className="p-4 sm:p-6">
          {children}
          
          {/* <h1 className="text-3xl">Dynamic content</h1> */}
        </div>

      </main>

    </SidebarProvider>
  )
}

export default DashboardLayout