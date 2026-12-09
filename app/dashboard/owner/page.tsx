import OwnerReCharts from "@/components/owner/OwnerReCharts";
import StatCard from "@/components/admin/StatCard";

import { getOwnerAnalytics } from "@/lib/actions/analytics";
import { requireRole } from "@/lib/actions/core/server";

import {
  Package,
  CheckCircle2,
  Wallet,
  TrendingUp,
} from "lucide-react";

const OwnerPage = async () => {
  await requireRole("owner");

  const analytics = await getOwnerAnalytics();

  return (
    <div className="space-y-8 p-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Owner Dashboard
        </h1>

        <p className="text-sm text-gray-500">
          Overview of your equipment rental business
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          title="Total Listed Equipment"
          value={analytics.totalListedEquipment}
          icon={Package}
          variant="primary"
        />

        <StatCard
          title="Completed Rentals"
          value={analytics.completedRentals}
          icon={CheckCircle2}
          variant="secondary"
        />

        <StatCard
          title="Total Earnings"
          value={`$ ${analytics.totalEarnings.toLocaleString()}`}
          icon={Wallet}
          variant="accent"
        />

        <StatCard
          title="Monthly Earnings"
          value={`$ ${(
            analytics.monthlyEarnings[
              analytics.monthlyEarnings.length - 1
            ]?.totalEarnings || 0
          ).toLocaleString()}`}
          icon={TrendingUp}
          variant="primary"
        />
      </div>

      {/* Monthly Earnings Chart */}
      <OwnerReCharts data={analytics.monthlyEarnings} />
    </div>
  );
};

export default OwnerPage;