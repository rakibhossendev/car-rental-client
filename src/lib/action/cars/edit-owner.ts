"use server";

import { env } from "@/config/env-config";
import type { CarFormPayload } from "../../../../typescript/main";
import { getJWTTokenServer } from "@/lib/jwt/getJwtTokenServer";

type UpdateMyCarData = Partial<
  Omit<CarFormPayload, "ownerInformation">
> & {
  ownerInformation?: {
    name?: string;
    phone?: string;
    address?: string;
  };
};

export async function updateMyCar(id: string, updateData: UpdateMyCarData) {
  const token = await getJWTTokenServer();

  const response = await fetch(`${env.NEXT_PUBLIC_API_BASE_URL}/api/cars/${id}`, {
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
