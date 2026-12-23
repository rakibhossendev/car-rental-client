// ============================================================
// Central type definitions — Car Rental Platform (DriveFlow)
// Aligned 1:1 with the refactored Car Rental Backend schema.
// ============================================================

export type RentalType = "Daily" | "Weekly" | "Monthly";
export type CarStatus = "Pending" | "Approved" | "Rejected";
export type CarCondition = "New" | "Like New" | "Good" | "Fair" | "Used";
export type TransmissionType = "Automatic" | "Manual";
export type FuelType = "Petrol" | "Diesel" | "Hybrid" | "Electric" | "CNG";

export type CarCategory =
  | "Sedan"
  | "SUV"
  | "Hatchback"
  | "Coupe"
  | "Luxury"
  | "Convertible"
  | "Van / MPV"
  | "Pickup / Truck"
  | "Electric / Hybrid";

export interface OwnerInfo {
  id?: string;
  name: string;
  email: string;
  phone: string;
  address?: string;
}

export interface CarFormPayload {
  name: string;
  brand: string;
  model: string;
  year: number;
  category: CarCategory | string;
  registrationNumber: string;
  transmission: TransmissionType | string;
  fuelType: FuelType | string;
  seats: number;
  doors: number;
  mileage: number;
  color?: string;
  condition: CarCondition | string;
  description: string;
  location: string;
  rentalPrice: number;
  rentalType: RentalType;
  carImage: string;
  gallery?: string[];
  rentalTermsAndConditions?: string;
  ownerInformation: Omit<OwnerInfo, "id" | "email"> & { email?: string };
}

export type Car = {
  _id: string;
  ownerId?: string;
  ownerEmail?: string;
  name: string;
  brand: string;
  model: string;
  year: number;
  category: string;
  registrationNumber: string;
  transmission: TransmissionType | string;
  fuelType: FuelType | string;
  seats: number;
  doors?: number;
  mileage?: number;
  color?: string;
  condition?: string;
  description?: string;
  location: string;
  rentalPrice: number;
  rentalType: RentalType;
  carImage: string;
  gallery?: string[];
  rentalTermsAndConditions?: string;
  status?: CarStatus;
  createdAt?: string;
  updatedAt?: string;
  ownerInformation?: {
    id?: string;
    name?: string;
    email?: string;
    phone?: string;
    address?: string;
  };
};

export type CarFilterParams = {
  search?: string;
  category?: string;
  transmission?: TransmissionType;
  fuelType?: FuelType;
  seats?: number;
  rentalType?: RentalType;
  minPrice?: number;
  maxPrice?: number;
  sort?: "price-asc" | "price-desc" | "newest";
  page?: number;
  limit?: number;
};

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface CarListResponse {
  success?: boolean;
  message?: string;
  data: Car[];
  meta?: PaginationMeta;
}

// ------------------------------------------------------------
// Users, auth & admin
// ------------------------------------------------------------

export type UserRole = "customer" | "admin" | "owner";

export interface UserType {
  _id: string;
  name: string;
  email: string;
  emailVerified?: boolean;
  image?: string;
  createdAt: string;
  updatedAt: string;
  role: UserRole;
  phoneNumber?: string;
  address?: string;
}

export interface SignUpType {
  _id: string;
  name: string;
  email: string;
  profileImageUrl: string;
  phoneNumber?: string;
  address?: string;
  password: string;
  confirmPassword: string;
}

export interface UsersApiResponse {
  success: boolean;
  message: string;
  data: UserType[];
  meta?: PaginationMeta;
}

export interface ProfileUpdateData {
  name: string;
  image: string;
  phoneNumber: string;
  address: string;
}

// ------------------------------------------------------------
// Bookings & Payments (Stripe)
// ------------------------------------------------------------

export type BookingStatus = "Pending" | "Confirmed" | "Active" | "Completed" | "Cancelled";
export type PaymentStatus = "Pending" | "Paid" | "Failed";

export interface CreatePaymentPayload {
  carId: string;
  pickupDate: string;
  returnDate: string;
  contactNumber: string;
  pickupLocation: string;
  notes?: string;
}

export interface CreatePaymentResponse {
  checkoutUrl: string;
  bookingId: string;
}

export interface APIResponse {
  data: CreatePaymentResponse;
}

export interface CarAvailabilityResponse {
  carId: string;
  available: boolean;
  days: number;
  rentalDuration: number;
  rentalType: RentalType;
  estimatedTotal: number;
}

export type RentalBooking = {
  _id: string;
  carId: string;
  carName: string;
  brand?: string;
  model?: string;
  registrationNumber?: string;
  pickupDate: string;
  returnDate: string;
  rentalDays?: number;
  rentalDuration?: number;
  rentalType?: RentalType;
  createdAt: string;
  totalPay: number;
  paymentStatus: PaymentStatus;
  bookingStatus: BookingStatus;
};

export type OwnerBooking = {
  _id: string;
  customerInformation: {
    name: string;
    email: string;
    phone: string;
  };
  carInformation: {
    carId: string;
    name: string;
    brand: string;
    model: string;
    registrationNumber?: string;
    carImage?: string;
  };
  rentalDuration: {
    pickupDate: string;
    returnDate: string;
    duration: number | string;
    rentalType: string;
  };
  bookingAmount: number;
  paymentStatus: PaymentStatus;
  bookingStatus: BookingStatus;
  createdAt: string;
};

export type FavoriteCar = {
  _id: string;
  carId: string;
  userId: string;
  userEmail: string;
  carName: string;
  brand?: string;
  model?: string;
  category: string;
  carImage: string;
  createdAt: string;
};

export type AdminBooking = {
  _id: string;
  carId: string;
  carName: string;
  brand?: string;
  model?: string;
  registrationNumber?: string;
  userEmail: string;
  pickupDate: string;
  returnDate: string;
  rentalDays?: number;
  rentalDuration: number;
  rentalType: RentalType;
  totalPay: number;
  paymentStatus: PaymentStatus;
  bookingStatus: BookingStatus;
  createdAt: string;
  customerInformation: {
    name: string;
    email: string;
    phone: string;
  };
  ownerInformation: {
    name: string;
    email: string;
    phone: string;
  };
};

export type AdminPayment = {
  _id: string;
  bookingId: string;
  carId: string;
  userEmail: string;
  stripeSessionId: string;
  transactionId: string;
  amount: number;
  currency: string;
  paymentStatus: PaymentStatus;
  createdAt: string;
};

// ------------------------------------------------------------
// Homepage (GET /api/home-data)
// ------------------------------------------------------------

export type HomeStats = {
  totalCars: number;
  totalOwners: number;
  totalCustomers: number;
  completedRentals: number;
};

export type HomeData = {
  featuredCars: Car[];
  recentCars: Car[];
  categories: string[];
  stats: HomeStats;
};

export type CustomerReview = {
  name: string;
  initials: string;
  rating: number;
  comment: string;
};
