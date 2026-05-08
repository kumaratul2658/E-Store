import { Request, Response } from "express";
import { Webhook } from "svix";
import { eq } from "drizzle-orm";

import { getEnv } from "../lib/env";
import { parseRole } from "../lib/roles";
import { db } from "../db";
import { users } from "../db/schema";

type ClerkWebhookEvent = {
  type: string;
  data: any;
};

export async function clerkMiddlewareHandler(
  req: Request,
  res: Response
) {
  const env = getEnv();

  try {
    /*
    |--------------------------------------------------------------------------
    | Check Webhook Secret
    |--------------------------------------------------------------------------
    */

    if (!env.CLERK_WEBHOOK_SECRET) {
      return res.status(503).json({
        error: "CLERK_WEBHOOK_SECRET is missing",
      });
    }

    /*
    |--------------------------------------------------------------------------
    | Get Raw Body
    |--------------------------------------------------------------------------
    */

    const payload = req.body.toString("utf8");

    /*
    |--------------------------------------------------------------------------
    | Get Svix Headers
    |--------------------------------------------------------------------------
    */

    const headers = {
      "svix-id": req.headers["svix-id"] as string,
      "svix-timestamp": req.headers["svix-timestamp"] as string,
      "svix-signature": req.headers["svix-signature"] as string,
    };

    /*
    |--------------------------------------------------------------------------
    | Verify Webhook Signature
    |--------------------------------------------------------------------------
    */

    const wh = new Webhook(env.CLERK_WEBHOOK_SECRET);

    const evt = wh.verify(payload, headers) as ClerkWebhookEvent;

    console.log("✅ Clerk webhook verified:", evt.type);

    /*
    |--------------------------------------------------------------------------
    | User Created / Updated
    |--------------------------------------------------------------------------
    */

    if (
      evt.type === "user.created" ||
      evt.type === "user.updated"
    ) {
      const u = evt.data;

      const email =
        u.email_addresses?.find(
          (e: any) =>
            e.id === u.primary_email_address_id
        )?.email_address ??
        u.email_addresses?.[0]?.email_address ??
        null;

      const displayName =
        [u.first_name, u.last_name]
          .filter(Boolean)
          .join(" ") ||
        u.username ||
        null;

      const role = parseRole(u.public_metadata?.role);

      await db
        .insert(users)
        .values({
          clerkUserId: u.id,
          email,
          displayName,
          role,
        })
        .onConflictDoUpdate({
          target: users.clerkUserId,
          set: {
            email,
            displayName,
            role,
            updatedAt: new Date(),
          },
        });

      console.log("✅ User synced:", u.id);
    }

    /*
    |--------------------------------------------------------------------------
    | User Deleted
    |--------------------------------------------------------------------------
    */

    if (evt.type === "user.deleted") {
      const id = evt.data.id;

      if (id) {
        await db
          .delete(users)
          .where(eq(users.clerkUserId, id));

        console.log("🗑️ User deleted:", id);
      }
    }

    /*
    |--------------------------------------------------------------------------
    | Success Response
    |--------------------------------------------------------------------------
    */

    return res.status(200).json({
      success: true,
    });
  } catch (err) {
    console.error("❌ Clerk webhook error:", err);

    return res.status(400).json({
      error: "Invalid webhook",
    });
  }
}