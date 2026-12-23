import { env } from "@/config/env-config";
import type { CarListResponse } from "../../../../typescript/main";
import { getJWTTokenServer } from "@/lib/jwt/getJwtTokenServer";

export async function getMyCars(query = ""): Promise<CarListResponse> {
  const token = await getJWTTokenServer();

  const response = await fetch(`${env.NEXT_PUBLIC_API_BASE_URL}/api/cars/my-cars?${query}`, {
    cache: "no-store",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch your cars");
  }

  return response.json();
}
