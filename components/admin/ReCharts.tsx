"use client";

import { MonthlyBooking } from "@/app/types/type";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import type { TooltipContentProps } from "recharts";

const monthNames = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

interface Props {
  data: MonthlyBooking[];
}

function CustomTooltip({ active, payload, label }: TooltipContentProps) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-lg border bg-white px-4 py-2 shadow-lg">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="text-lg font-bold text-brand-primary">
        {payload[0].value} bookings
      </p>
    </div>
  );
}

export default function ReCharts({ data }: Props) {
  const chartData = data.map((item) => ({
    name: `${monthNames[item.month - 1]} ${item.year}`,
    bookings: item.totalBookings,
  }));

  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-900">Monthly Bookings</h2>
        <p className="text-sm text-gray-500">Number of bookings created each month</p>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <defs>
              <linearGradient id="bookingGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--brand-primary)" />
                <stop offset="100%" stopColor="var(--brand-secondary)" />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
            <XAxis dataKey="name" tickLine={false} axisLine={false} />
            <YAxis allowDecimals={false} tickLine={false} axisLine={false} />
            <Tooltip content={CustomTooltip} cursor={{ fill: "#f3f4f6" }} />
            <Bar
              dataKey="bookings"
              fill="url(#bookingGradient)"
              radius={[8, 8, 0, 0]}
              maxBarSize={48}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}