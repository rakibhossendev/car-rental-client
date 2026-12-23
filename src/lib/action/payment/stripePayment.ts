import { env } from "@/config/env-config";
import { getJWTTokenClient } from "@/lib/jwt/getTokenClient";
import type {
  APIResponse,
  CreatePaymentPayload,
  CreatePaymentResponse,
} from "../../../../typescript/main";

export async function createStripePayment(
  payload: CreatePaymentPayload
): Promise<CreatePaymentResponse> {
  const token = await getJWTTokenClient();
  const response = await fetch(`${env.NEXT_PUBLIC_API_BASE_URL}/api/payments/stripe`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(payload),
  });

  const result: APIResponse = await response.json();

  if (!response.ok) {
    throw new Error(
      (result as { message?: string }).message || "Failed to create payment session"
    );
  }

  return result.data;
}
