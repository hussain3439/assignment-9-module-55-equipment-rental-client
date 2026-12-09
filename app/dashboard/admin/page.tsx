import ReCharts from "@/components/admin/ReCharts";
import StatCard from "@/components/admin/StatCard";
import { getAdminAnalytics, getMonthlyBookings } from "@/lib/actions/analytics";
import { requireRole } from "@/lib/actions/core/server";
import {
  Users,
  Package,
  CalendarCheck,
  Clock,
  CheckCircle2,
  Wallet,
} from "lucide-react";


const AdminPage = async () => {
  await requireRole("admin");

  const analytics = await getAdminAnalytics();
  const monthlyBookings = await getMonthlyBookings()

  return (
    <div className="space-y-8 p-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500">
          Overview of your equipment rental platform
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          title="Total Users"
          value={analytics.totalUsers}
          icon={Users}
          variant="primary"
        />
        <StatCard
          title="Total Equipments"
          value={analytics.totalEquipments}
          icon={Package}
          variant="secondary"
        />
        <StatCard
          title="Total Bookings"
          value={analytics.totalBookings}
          icon={CalendarCheck}
          variant="accent"
        />
        <StatCard
          title="Pending Approvals"
          value={analytics.pendingApprovals}
          icon={Clock}
          variant="primary"
        />
        <StatCard
          title="Completed Rentals"
          value={analytics.completedRentals}
          icon={CheckCircle2}
          variant="secondary"
        />
        <StatCard
          title="Total Revenue"
          value={`$ ${analytics.totalRevenue.toLocaleString()}`}
          icon={Wallet}
          variant="accent"
        />
      </div>

      {/* Chart */}
      <ReCharts data={monthlyBookings} />
    </div>
  );
};

export default AdminPage;