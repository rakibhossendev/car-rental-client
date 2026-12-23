import { env } from "@/config/env-config";
import { getJWTTokenClient } from "@/lib/jwt/getTokenClient";
import type { FavoriteCar } from "../../../../typescript/main";

export async function addFavorite(carId: string): Promise<FavoriteCar> {
  const token = await getJWTTokenClient();

  const response = await fetch(`${env.NEXT_PUBLIC_API_BASE_URL}/api/favorites`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ carId }),
    cache: "no-store",
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to add favorite");
  }

  return result.data;
}
