import type { Request, Response, NextFunction } from "express";
import { getEnv } from "../lib/env";
import z from "zod";
import { getAuth } from "@clerk/express";
import { getLocalUser } from "../lib/users";
import { db } from "../db";
import { checkoutSessions, products } from "../db/schema";
import { and, eq, inArray } from "drizzle-orm";
import { polarCreateCheckout } from "../lib/polar";

const env = getEnv();

const cartSchema = z.object({
  items: z.array(
    z.object({
      productId: z.string().uuid(),
      quantity: z.number().int().positive(),
    })
  ).min(1),
});

export async function createCheckout(req: Request, res: Response, next: NextFunction) {
  try {
    const { userId, isAuthenticated } = getAuth(req);

    if (!isAuthenticated || !userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const parsed = cartSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        error: "Invalid cart",
        details: parsed.error.flatten(),
      });
    }

    if (!env.POLAR_ACCESS_TOKEN || !env.POLAR_CHECKOUT_PRODUCT_ID) {
      return res.status(503).json({ error: "Payments not configured" });
    }

    const localUser = await getLocalUser(userId);

    if (!localUser) {
      return res.status(503).json({ error: "Account not synced yet" });
    }

    const ids = parsed.data.items.map(i => i.productId);

    const prodRows = await db
      .select()
      .from(products)
      .where(and(inArray(products.id, ids), eq(products.active, true)));

    if (prodRows.length !== ids.length) {
      return res.status(400).json({ error: "Invalid products" });
    }

    const byId = new Map(prodRows.map(p => [p.id, p]));

    let totalCents = 0;

    const lines = parsed.data.items.map(item => {
      const product = byId.get(item.productId);

      if (!product) {
        throw new Error("Product missing during checkout build");
      }

      totalCents += product.priceCents * item.quantity;

      return {
        productId: product.id,
        quantity: item.quantity,
        unitPriceCents: product.priceCents,
      };
    });

    if (totalCents < 10) {
      return res.status(400).json({
        error: "Minimum checkout amount not met",
      });
    }

    const [session] = await db.insert(checkoutSessions).values({
      userId: localUser.id,
      lines,
      totalCents,
      currency: "INR",
    }).returning();

    const checkout = await polarCreateCheckout(env, {
      products: [env.POLAR_CHECKOUT_PRODUCT_ID],
      prices: {
        [env.POLAR_CHECKOUT_PRODUCT_ID]: [
          {
            amount_type: "fixed",
            price_currency: "inr",
            price_amount: totalCents,
          },
        ],
      },
      success_url: `${env.FRONTEND_URL}/checkout/return?checkout_id={CHECKOUT_ID}`,
      return_url: `${env.FRONTEND_URL}/cart`,
      external_customer_id: userId,
      metadata: {
        checkout_session_id: session.id,
      },
    });

    await db
      .update(checkoutSessions)
      .set({ polarCheckoutId: checkout.id })
      .where(eq(checkoutSessions.id, session.id));

    return res.json({ checkoutUrl: checkout.url });
  } catch (err) {
    console.error("Checkout error:", err);
    next(err);
  }
}