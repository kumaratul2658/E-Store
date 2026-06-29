import type { Env } from "./env.js";

type CheckoutCreateBody = {
  products: string[];
  prices?: Record<
    string,
    Array<{
      amount_type: "fixed";
      price_amount: number;
      price_currency: string;
    }>
  >;
  success_url: string;
  return_url?: string;
  external_customer_id?: string;
  customer_email?: string;
  metadata?: Record<string, string | number | boolean>;
};

export async function polarCreateCheckout(
  env: Env,
  body: CheckoutCreateBody
) {
  const token = env.POLAR_ACCESS_TOKEN;

  if (!token) {
    throw new Error("POLAR_ACCESS_TOKEN is not configured");
  }

  console.log("\n========== POLAR DEBUG ==========");
  console.log("API BASE:", env.POLAR_API_BASE);
  console.log(
    "TOKEN:",
    token.substring(0, 20) + "..."
  );
  console.log(
    "PRODUCT:",
    env.POLAR_CHECKOUT_PRODUCT_ID
  );
  console.log(
    "BODY:",
    JSON.stringify(body, null, 2)
  );
  console.log("=================================\n");

  const res = await fetch(
    `${env.POLAR_API_BASE}/v1/checkouts/`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    }
  );

  console.log("POLAR STATUS:", res.status);

  const responseText = await res.text();

  console.log("POLAR RESPONSE:");
  console.log(responseText);

  if (!res.ok) {
    throw new Error(
      `Polar checkout failed: ${res.status} ${responseText}`
    );
  }

  const data = JSON.parse(responseText);

  return {
    id: data.id,
    url: data.url,
  };
}