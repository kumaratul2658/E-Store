import type { Request, Response } from "express";
import { eq } from "drizzle-orm";
import { Webhook } from "standardwebhooks";

import { getEnv } from "../lib/env.js";
import { db } from "../db/index.js";
import {
  checkoutSessions,
  orderItems,
  orders,
} from "../db/schema.js";

/*
|--------------------------------------------------------------------------
| Helpers
|--------------------------------------------------------------------------
*/

function getHeader(
  headers: Request["headers"],
  name: string
): string | undefined {
  const value = headers[name];
  return Array.isArray(value) ? value[0] : value;
}

function getCheckoutSessionId(
  order: Record<string, unknown>
): string | undefined {
  const metadata = order.metadata;

  if (!metadata || typeof metadata !== "object") {
    return undefined;
  }

  const sessionId =
    (metadata as Record<string, unknown>)
      .checkout_session_id;

  return typeof sessionId === "string"
    ? sessionId
    : undefined;
}

/*
|--------------------------------------------------------------------------
| Idempotency Check
|--------------------------------------------------------------------------
*/

async function isAlreadyPaid(
  polarOrderId?: string,
  checkoutId?: string
): Promise<boolean> {
  if (polarOrderId) {
    const [order] = await db
      .select()
      .from(orders)
      .where(eq(orders.polarOrderId, polarOrderId))
      .limit(1);

    if (order?.status === "paid") {
      return true;
    }
  }

  if (checkoutId) {
    const [order] = await db
      .select()
      .from(orders)
      .where(eq(orders.polarCheckoutId, checkoutId))
      .limit(1);

    if (order?.status === "paid") {
      return true;
    }
  }

  return false;
}

/*
|--------------------------------------------------------------------------
| Fulfill Checkout Session
|--------------------------------------------------------------------------
*/

async function fulfillCheckoutSession(
  sessionId: string,
  polarOrderId?: string,
  checkoutId?: string
): Promise<boolean> {
  return db.transaction(async (tx) => {
    const [session] = await tx
      .select()
      .from(checkoutSessions)
      .where(eq(checkoutSessions.id, sessionId))
      .for("update");

    if (!session) {
      return false;
    }

    const [order] = await tx
      .insert(orders)
      .values({
        userId: session.userId,
        status: "paid",
        totalCents: session.totalCents,
        polarCheckoutId:
          checkoutId ??
          session.polarCheckoutId ??
          null,
        ...(polarOrderId
          ? { polarOrderId }
          : {}),
      })
      .returning();

    if (session.lines.length > 0) {
      await tx.insert(orderItems).values(
        session.lines.map((line) => ({
          orderId: order.id,
          productId: line.productId,
          quantity: line.quantity,
          unitPriceCents:
            line.unitPriceCents,
        }))
      );
    }

    await tx
      .delete(checkoutSessions)
      .where(
        eq(
          checkoutSessions.id,
          sessionId
        )
      );

    return true;
  });
}

/*
|--------------------------------------------------------------------------
| Polar Webhook Handler
|--------------------------------------------------------------------------
*/

export async function polarWebhookHandler(
  req: Request,
  res: Response
) {
  const env = getEnv();

  try {
    /*
    |--------------------------------------------------------------------------
    | Validate Configuration
    |--------------------------------------------------------------------------
    */

    if (!env.POLAR_WEBHOOK_SECRET) {
      return res.status(503).json({
        error:
          "POLAR_WEBHOOK_SECRET is missing",
      });
    }

    /*
    |--------------------------------------------------------------------------
    | Extract Raw Payload
    |--------------------------------------------------------------------------
    */

    const raw =
      req.body instanceof Buffer
        ? req.body
        : Buffer.from(String(req.body));

    /*
    |--------------------------------------------------------------------------
    | Verify Webhook Signature
    |--------------------------------------------------------------------------
    */

    const webhook = new Webhook(
      Buffer.from(
        env.POLAR_WEBHOOK_SECRET,
        "utf8"
      ).toString("base64")
    );

    const webhookId = getHeader(
      req.headers,
      "webhook-id"
    );

    const timestamp = getHeader(
      req.headers,
      "webhook-timestamp"
    );

    const signature = getHeader(
      req.headers,
      "webhook-signature"
    );

    if (
      !webhookId ||
      !timestamp ||
      !signature
    ) {
      return res.status(400).json({
        error:
          "Missing webhook headers",
      });
    }

    webhook.verify(raw, {
      "webhook-id": webhookId,
      "webhook-timestamp":
        timestamp,
      "webhook-signature":
        signature,
    });

    /*
    |--------------------------------------------------------------------------
    | Parse Event
    |--------------------------------------------------------------------------
    */

    const event = JSON.parse(
      raw.toString("utf8")
    ) as {
      type: string;
      data?: Record<
        string,
        unknown
      >;
    };

    console.log(
      "✅ Polar webhook verified:",
      event.type
    );

    /*
    |--------------------------------------------------------------------------
    | Handle order.paid
    |--------------------------------------------------------------------------
    */

    if (
      event.type === "order.paid" &&
      event.data
    ) {
      const data = event.data;

      const polarOrderId =
        typeof data.id === "string"
          ? data.id
          : undefined;

      const checkoutId =
        typeof data.checkout_id ===
        "string"
          ? data.checkout_id
          : undefined;

      if (
        await isAlreadyPaid(
          polarOrderId,
          checkoutId
        )
      ) {
        return res.json({
          ok: true,
          duplicate: true,
        });
      }

      const sessionId =
        getCheckoutSessionId(data);

      if (!sessionId) {
        return res.json({
          ok: true,
        });
      }

      const fulfilled =
        await fulfillCheckoutSession(
          sessionId,
          polarOrderId,
          checkoutId
        );

      if (fulfilled) {
        console.log(
          "✅ Order fulfilled:",
          sessionId
        );

        return res.json({
          ok: true,
        });
      }

      console.error(
        "❌ Checkout fulfillment failed",
        {
          sessionId,
          checkoutId,
        }
      );

      return res.status(500).json({
        error:
          "Checkout fulfillment failed",
      });
    }

    /*
    |--------------------------------------------------------------------------
    | Ignore Unsupported Events
    |--------------------------------------------------------------------------
    */

    return res.json({
      ok: true,
    });
  } catch (error) {
    console.error(
      "❌ Polar webhook error:",
      error
    );

    return res.status(400).json({
      error: "Invalid webhook",
    });
  }
}