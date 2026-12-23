import { env } from "@/config/env-config";
import type { CarFormPayload } from "../../../../typescript/main";
import { getJWTTokenClient } from "@/lib/jwt/getTokenClient";

export async function addCar(data: CarFormPayload) {
  const token = await getJWTTokenClient();
  const response = await fetch(`${env.NEXT_PUBLIC_API_BASE_URL}/api/cars`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to add car.");
  }

  return result;
}
