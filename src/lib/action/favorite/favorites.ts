import { env } from "@/config/env-config";
import type { FavoriteCar, PaginationMeta } from "../../../../typescript/main";
import { getJWTTokenServer } from "@/lib/jwt/getJwtTokenServer";

interface FavoritesResponse {
  data: FavoriteCar[];
  meta?: PaginationMeta;
}

export async function getFavorites(query = ""): Promise<FavoritesResponse> {
  const token = await getJWTTokenServer();
  const response = await fetch(`${env.NEXT_PUBLIC_API_BASE_URL}/api/favorites?${query}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to fetch favorites");
  }

  return result;
}
