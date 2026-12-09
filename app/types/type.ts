export type RentalType = "daily" | "weekly" | "monthly"
export type EquipmentStatus = "pending" | "approved" | "rejected"

export interface Equipment {
  _id: string
  name: string
  description: string
  category: string
  location: string
  price: number
  rentalType: RentalType
  quantity: number
  condition: string
  brand: string
  model: string
  image: string
  terms: string
  status: EquipmentStatus
  ownerId: string
  ownerName: string
  ownerEmail: string
  ownerImage: string
}
export interface Pagination {
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface EquipmentResponse {
  success: boolean
  equipments: Equipment[]
  pagination: Pagination
}

export type BookingData = {
  customerId: string
  customerName: string
  customerEmail: string
  equipmentId: string
  startDate: string
  endDate: string
  quantity: number
  contactPhone: string
  deliveryAddress: string
  specialInstructions: string
}

export type Booking = {
  _id: string
  equipmentId: string
  equipmentName: string

  customerId: string
  customerName: string
  customerEmail: string

  startDate: string
  endDate: string
  rentalDays: number
  quantity: number

  totalAmount: number

  contactPhone: string
  deliveryAddress: string

  paymentStatus: "unpaid" | "paid" | "pending"

  createdAt: string

  ownerId: string
  ownerName?: string
  ownerEmail?: string

  bookingStatus: "pending" | "confirmed" | "completed" | "cancelled"
}

export type FavoriteData = {
  customerId: string
  equipmentId: string
  name: string
  image: string
  category: string
  price: number
  location: string
}
export type UpdateEquipmentData = Omit<
  Equipment,
  "_id" | "ownerId" | "ownerName" | "ownerEmail" | "ownerImage"
>

export type RentalsResponse = {
  success?: boolean
  bookings: Booking[]
  currentPage: number
  totalPages: number
  totalBookings: number
  totalCustomers?: number
}

export type UserRole = "customer" | "owner" | "admin";

export type User = {
  id: string;
  name: string;
  email: string;
  role?: string;
  createdAt: Date;
  image?: string | null;
};
export interface EquipmentResponse {
  success: boolean;
  equipments: Equipment[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

// :::::::::::admin analytics:::::::::::://
export interface Analytics {
  totalUsers: number;
  totalEquipments: number;
  totalBookings: number;
  pendingApprovals: number;
  completedRentals: number;
  totalRevenue: number;
}

export interface AnalyticsResponse {
  success: boolean;
  analytics: Analytics;
}

// for bookings charts
export interface MonthlyBooking {
  year: number;
  month: number;
  totalBookings: number;
}

export interface MonthlyBookingsResponse {
  success: boolean;
  monthlyBookings: MonthlyBooking[];
}
// ::::::::::::::::::owner analytics:::::::::::::::::::://
export interface MonthlyEarning {
  _id: {
    year: number;
    month: number;
  };
  totalEarnings: number;
}

export interface OwnerAnalytics {
  totalListedEquipment: number;
  completedRentals: number;
  totalEarnings: number;
  monthlyEarnings: MonthlyEarning[];
}

export interface OwnerAnalyticsResponse {
  success: boolean;
  analytics: OwnerAnalytics;
}