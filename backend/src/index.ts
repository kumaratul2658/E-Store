import "dotenv/config";
import express from "express";
import cors from "cors";

import fs from "node:fs";
import path from "node:path";

import * as Sentry from "@sentry/node";

import { clerkMiddleware } from "@clerk/express";
import { clerkWebhookHandler } from "./webhooks/clerk";
import { getEnv } from "./lib/env";
import keepAliveCron from "./lib/cron";

import productRouter from "./routes/productRouter";
import meRouter from "./routes/meRouter";
import streamRouter from "./routes/streamRouter";
import chekoutRouter from "./routes/checkoutRouter";
import adminRouter from "./routes/adminRouter";
import orderRouter from "./routes/orderRouter";

import { polarWebhookHandler } from "./webhooks/polar";
import { sentryClerkUserMiddleware } from "./middleware/sentryClerkUser";

// Application Setup
// Load validated environment variables and initialize Express.

const env = getEnv();
const app = express();

// Webhook Routes
// Webhook signature verification requires the raw request body,
// so these routes must be registered before express.json().

const rawJson = express.raw({
  type: "application/json",
  limit: "1mb",
});

app.post("/webhooks/clerk", rawJson, (req, res) => {
  void clerkWebhookHandler(req, res);
});

app.post("/webhooks/polar", rawJson, (req, res) => {
  void polarWebhookHandler(req, res);
});

// Global Middleware
// Configure request parsing, CORS, authentication,
// and Sentry user context.

app.use(express.json());
app.use(cors());
app.use(clerkMiddleware());
app.use(sentryClerkUserMiddleware);

// Health Check Endpoint
// Used by deployment platforms and uptime monitors.

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

// API Routes
// Register feature-specific route groups.

app.use("/api/me", meRouter);
app.use("/api/products", productRouter);
app.use("/api/stream", streamRouter);
app.use("/api/checkout", chekoutRouter);
app.use("/api/admin", adminRouter);
app.use("/api/orders", orderRouter);

// Frontend Hosting
// Serve the frontend build and allow client-side routing.

const publicDir = path.join(process.cwd(), "public");

if (fs.existsSync(publicDir)) {
  app.use(express.static(publicDir));

  app.get("/{*any}", (req, res, next) => {
    // Ignore non-browser requests
    if (req.method !== "GET" && req.method !== "HEAD") {
      next();
      return;
    }

    // Skip API and webhook routes
    if (
      req.path.startsWith("/api") ||
      req.path.startsWith("/webhooks")
    ) {
      next();
      return;
    }

    // Let the frontend router handle the route
    res.sendFile(
      path.join(publicDir, "index.html"),
      (err) => next(err)
    );
  });
}

// Error Handling
// Capture errors with Sentry and return a safe response
// without exposing internal application details.

Sentry.setupExpressErrorHandler(app);

app.use(
  (
    _err: unknown,
    _req: express.Request,
    res: express.Response,
    _next: express.NextFunction
  ) => {
    const sentryId = (
      res as express.Response & { sentry?: string }
    ).sentry;

    res.status(500).json({
      error: "Internal server error",
      ...(sentryId !== undefined && { sentryId }),
    });
  }
);

// Server Startup
// Start the server and enable keep-alive cron jobs
// in production environments.

app.listen(env.PORT, () => {
  console.log("Listening on port:", env.PORT);

  if (env.NODE_ENV === "production") {
    keepAliveCron.start();
  }
});