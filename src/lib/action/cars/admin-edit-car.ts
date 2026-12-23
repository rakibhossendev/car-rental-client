"use server";

import { env } from "@/config/env-config";
import type { CarFormPayload } from "../../../../typescript/main";
import { getJWTTokenServer } from "@/lib/jwt/getJwtTokenServer";

type AdminUpdateCarData = Partial<Omit<CarFormPayload, "ownerInformation">>;

export async function adminUpdateCar(id: string, updateData: AdminUpdateCarData) {
  const token = await getJWTTokenServer();

  const response = await fetch(`${env.NEXT_PUBLIC_API_BASE_URL}/api/admin/cars/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(updateData),
    cache: "no-store",
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to update car");
  }

  return result.data;
}
