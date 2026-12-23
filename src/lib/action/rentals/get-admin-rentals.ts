import { env } from "@/config/env-config";
import type { AdminBooking, PaginationMeta } from "../../../../typescript/main";
import { getJWTTokenServer } from "@/lib/jwt/getJwtTokenServer";

export async function getAllRentals(
  query = ""
): Promise<{ data: AdminBooking[]; meta?: PaginationMeta; message: string }> {
  const token = await getJWTTokenServer();

  const response = await fetch(`${env.NEXT_PUBLIC_API_BASE_URL}/api/admin/bookings?${query}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to fetch bookings");
  }

  return result;
}
