import { env } from "@/config/env-config";
import type { CarAvailabilityResponse } from "../../../../typescript/main";

export async function checkCarAvailability(
  carId: string,
  pickupDate: string,
  returnDate: string
): Promise<CarAvailabilityResponse> {
  const params = new URLSearchParams({ pickupDate, returnDate });
  const response = await fetch(
    `${env.NEXT_PUBLIC_API_BASE_URL}/api/cars/${carId}/availability?${params.toString()}`,
    { cache: "no-store" }
  );

  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message || "Failed to check car availability");
  }

  return result.data;
}
