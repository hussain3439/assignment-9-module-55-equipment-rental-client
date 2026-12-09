import { Analytics, AnalyticsResponse, MonthlyBooking, MonthlyBookingsResponse } from "@/app/types/type";
import { authFetch } from "./core/server";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL //http://localhost:5000

export const getAdminAnalytics = async (): Promise<Analytics> => {
  const res = await authFetch(`${BASE_URL}/admin/analytics`);

  if (!res.ok) {
    throw new Error("Analytics আনতে সমস্যা হয়েছে");
  }

  const data: AnalyticsResponse = await res.json();
  return data.analytics;
};

// graph charts for admin:
export const getMonthlyBookings = async (): Promise<MonthlyBooking[]> => {
  const res = await authFetch(`${BASE_URL}/admin/monthly-bookings`);
  if (!res.ok) throw new Error("Monthly bookings আনতে সমস্যা হয়েছে");
  const data: MonthlyBookingsResponse = await res.json();
  return data.monthlyBookings;
};