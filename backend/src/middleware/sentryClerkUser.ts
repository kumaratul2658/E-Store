import type { RequestHandler } from "express";
import * as Sentry from "@sentry/node";
import { getAuth } from "@clerk/express";

/**
 * Attach Clerk user info to Sentry scope for better error tracing.
 * Safe against missing auth context or Sentry initialization issues.
 */
export const sentryClerkUserMiddleware: RequestHandler = (req, _res, next) => {
  try {
    const { userId } = getAuth(req);

    const user = userId
      ? {
          id: userId,
        }
      : null;

    // Prefer setting user on current scope (more common than isolationScope)
    Sentry.getCurrentScope().setUser(user);

    // Optional: also tag for quick filtering in Sentry UI
    if (userId) {
      Sentry.setTag("clerk.userId", userId);
    }

  } catch (err) {
    // Never block request pipeline because of logging issues
    Sentry.captureException(err);
  }

  next();
};