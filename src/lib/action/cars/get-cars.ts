import { env } from "@/config/env-config";
import type { Car, CarListResponse } from "../../../../typescript/main";
import { getJWTTokenServer } from "@/lib/jwt/getJwtTokenServer";

export async function getAllCars(query = ""): Promise<CarListResponse> {
  const response = await fetch(`${env.NEXT_PUBLIC_API_BASE_URL}/api/cars?${query}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch cars");
  }

  return response.json();
}

export async function getAllCarsForAdmin(query = ""): Promise<CarListResponse> {
  const token = await getJWTTokenServer();
  const response = await fetch(`${env.NEXT_PUBLIC_API_BASE_URL}/api/admin/cars?${query}`, {
    cache: "no-store",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch cars");
  }

  return response.json();
}

export async function getCarDetails(id: string): Promise<Car> {
  const token = await getJWTTokenServer();
  const response = await fetch(`${env.NEXT_PUBLIC_API_BASE_URL}/api/cars/${id}`, {
    cache: "no-store",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch car details");
  }

  const result = await response.json();
  return result.data || result;
}
