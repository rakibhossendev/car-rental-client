import { env } from "@/config/env-config";
import type { UsersApiResponse } from "../../../../typescript/main";
import { getJWTTokenServer } from "@/lib/jwt/getJwtTokenServer";

export async function getUsers(query = ""): Promise<UsersApiResponse> {
  const token = await getJWTTokenServer();
  const response = await fetch(`${env.NEXT_PUBLIC_API_BASE_URL}/api/users?${query}`, {
    cache: "no-store",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  return response.json();
}
