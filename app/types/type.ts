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
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface EquipmentResponse {
  success: boolean;
  equipments: Equipment[];
  pagination: Pagination;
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
  equipmentName: string
  startDate: string
  endDate: string
  createdAt: string
  totalAmount: number
  paymentStatus: "unpaid" | "paid" | "pending"
  bookingStatus: "pending" | "confirmed" | "cancelled"
}

export type FavoriteData = {
  customerId: string;
  equipmentId: string;
  name:string
  image:string
  category:string
  price:number
  location:string
};
