"use client";

import { MonthlyEarning } from "@/app/types/type";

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
  data: MonthlyEarning[];
}

function CustomTooltip({ active, payload, label }: TooltipContentProps) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-lg border bg-white px-4 py-2 shadow-lg">
      <p className="text-sm text-gray-500">{label}</p>

      <p className="text-lg font-bold text-brand-primary">
        $ {Number(payload[0].value).toLocaleString()} earnings
      </p>
    </div>
  );
}

export default function OwnerReCharts({ data }: Props) {
  const chartData = data.map((item) => ({
    name: `${monthNames[item._id.month - 1]} ${item._id.year}`,
    earnings: item.totalEarnings,
  }));

  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-900">
          Monthly Earnings
        </h2>

        <p className="text-sm text-gray-500">
          Your total earnings from paid bookings each month
        </p>
      </div>

      <div className="h-80">
        {chartData.length === 0 ? (
          <div className="flex h-full items-center justify-center text-sm text-gray-500">
            No earnings data available yet.
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <defs>
                <linearGradient
                  id="earningGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0%" stopColor="var(--brand-primary)" />
                  <stop offset="100%" stopColor="var(--brand-secondary)" />
                </linearGradient>
              </defs>

              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#e5e7eb"
              />

              <XAxis
                dataKey="name"
                tickLine={false}
                axisLine={false}
              />

              <YAxis
                tickLine={false}
                axisLine={false}
              />

              <Tooltip
                content={CustomTooltip}
                cursor={{ fill: "#f3f4f6" }}
              />

              <Bar
                dataKey="earnings"
                fill="url(#earningGradient)"
                radius={[8, 8, 0, 0]}
                maxBarSize={48}
              />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}