import { Analytics, AnalyticsResponse, MonthlyBooking, MonthlyBookingsResponse } from "@/app/types/type";
import { authFetch } from "./core/server";
import {
  OwnerAnalytics,
  OwnerAnalyticsResponse,
} from "@/app/types/type";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL //http://localhost:5000

export const getAdminAnalytics = async (): Promise<Analytics> => {
  const res = await authFetch(`${BASE_URL}/admin/analytics`);
  const data: AnalyticsResponse = await res.json();
  return data.analytics;
};

// graph charts for admin:
export const getMonthlyBookings = async (): Promise<MonthlyBooking[]> => {
  const res = await authFetch(`${BASE_URL}/admin/monthly-bookings`);
  const data: MonthlyBookingsResponse = await res.json();
  return data.monthlyBookings;
};

// :::::::::::::::::Owner analytics::::::::::::::::::::::://


// Owner Analytics
export const getOwnerAnalytics = async (): Promise<OwnerAnalytics> => {
  const res = await authFetch(`${BASE_URL}/owner/analytics`);

  const data: OwnerAnalyticsResponse = await res.json();

  return data.analytics;
};