import { env } from "@/config/env-config";
import type { AdminPayment, PaginationMeta } from "../../../../typescript/main";
import { getJWTTokenServer } from "@/lib/jwt/getJwtTokenServer";

export async function getAdminPayments(
  query = ""
): Promise<{ data: AdminPayment[]; meta?: PaginationMeta; message: string }> {
  const token = await getJWTTokenServer();

  const response = await fetch(`${env.NEXT_PUBLIC_API_BASE_URL}/api/admin/payments?${query}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to fetch payments");
  }

  return result;
}
