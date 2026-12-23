import { env } from "@/config/env-config";
import { getJWTTokenServer } from "@/lib/jwt/getJwtTokenServer";

export async function profileData() {
  const token = await getJWTTokenServer();
  const response = await fetch(`${env.NEXT_PUBLIC_API_BASE_URL}/api/users/profile`, {
    cache: "no-store",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }
  const result = await response.json();
  return result.data;
}
