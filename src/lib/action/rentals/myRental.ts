import { env } from "@/config/env-config";
import { getJWTTokenServer } from "@/lib/jwt/getJwtTokenServer";
import type { RentalBooking, PaginationMeta } from "../../../../typescript/main";

export async function myRentals(
  query = ""
): Promise<{ data: RentalBooking[]; meta?: PaginationMeta }> {
  const token = await getJWTTokenServer();

  const response = await fetch(
    `${env.NEXT_PUBLIC_API_BASE_URL}/api/bookings/my-bookings?${query}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch your bookings");
  }

  return response.json();
}
