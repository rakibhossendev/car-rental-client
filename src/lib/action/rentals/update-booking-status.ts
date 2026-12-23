import { env } from "@/config/env-config";
import type { BookingStatus } from "../../../../typescript/main";
import { getJWTTokenClient } from "@/lib/jwt/getTokenClient";

export async function updateBookingStatus(bookingId: string, bookingStatus: BookingStatus) {
  const token = await getJWTTokenClient();

  const response = await fetch(
    `${env.NEXT_PUBLIC_API_BASE_URL}/api/bookings/${bookingId}/status`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ bookingStatus }),
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to update booking status");
  }

  return result.data;
}
