import { env } from "@/config/env-config";
import type { CarStatus } from "../../../../typescript/main";
import { getJWTTokenClient } from "@/lib/jwt/getTokenClient";

export async function updateCarStatus(id: string, status: CarStatus) {
  const token = await getJWTTokenClient();

  const response = await fetch(`${env.NEXT_PUBLIC_API_BASE_URL}/api/cars/${id}/status`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ status }),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to update car status");
  }

  return result;
}
