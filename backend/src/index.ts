import "dotenv/config";
import express from "express";
import cors from "cors";
import fs from "node:fs";
import path from "node:path";
import * as Sentry from "@sentry/node";

import { clerkMiddleware } from "@clerk/express";

import { getEnv } from "./lib/env";
import keepAliveCron from "./lib/cron";

import { clerkWebhookHandler } from "./webhooks/clerk";
import { polarWebhookHandler } from "./webhooks/polar";
import { sentryClerkUserMiddleware } from "./middleware/sentryClerkUser";

import productRouter from "./routes/productRouter";
import meRouter from "./routes/meRouter";
import streamRouter from "./routes/streamRouter";
import checkoutRouter from "./routes/checkoutRouter";
import adminRouter from "./routes/adminRouter";
import orderRouter from "./routes/orderRouter";
/*
|--------------------------------------------------------------------------
| Application Setup
|--------------------------------------------------------------------------
| Load validated environment variables and create the Express app.
|--------------------------------------------------------------------------
*/

const env = getEnv();
const app = express();

/*
|--------------------------------------------------------------------------
| Webhook Routes
|--------------------------------------------------------------------------
| Webhook signature verification requires the original request body.
| These routes must be registered before express.json().
|--------------------------------------------------------------------------
*/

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

/*
|--------------------------------------------------------------------------
| Global Middleware
|--------------------------------------------------------------------------
| Configure request parsing, CORS, authentication, and Sentry user context.
|--------------------------------------------------------------------------
*/

app.use(express.json());

app.use(cors());

app.use(clerkMiddleware());

app.use(sentryClerkUserMiddleware);

/*
|--------------------------------------------------------------------------
| Health Check
|--------------------------------------------------------------------------
| Used by deployment platforms, uptime monitors, and keep-alive jobs
| to verify that the server is running.
|--------------------------------------------------------------------------
*/

app.get("/health", (_req, res) => {
  res.status(200).json({
    ok: true,
  });
});

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
| Feature-specific route groups.
|--------------------------------------------------------------------------
*/

app.use("/api/me", meRouter);
app.use("/api/products", productRouter);
app.use("/api/stream", streamRouter);
app.use("/api/checkout", checkoutRouter);
app.use("/api/admin", adminRouter);
app.use("/api/orders", orderRouter);


/*
|--------------------------------------------------------------------------
| Frontend Hosting
|--------------------------------------------------------------------------
| If a frontend build exists, serve static assets and return
| index.html for client-side routes.
|--------------------------------------------------------------------------
*/

const publicDir = path.join(process.cwd(), "public");

if (fs.existsSync(publicDir)) {
  app.use(express.static(publicDir));

  app.get("/{*any}", (req, res, next) => {
    // Ignore non-browser requests
    if (req.method !== "GET" && req.method !== "HEAD") {
      return next();
    }

    // Allow API and webhook routes to continue normally
    if (
      req.path.startsWith("/api") ||
      req.path.startsWith("/webhooks")
    ) {
      return next();
    }

    // Let the frontend router handle the route
    res.sendFile(
      path.join(publicDir, "index.html"),
      (err) => next(err)
    );
  });
}

/*
|--------------------------------------------------------------------------
| Error Handling
|--------------------------------------------------------------------------
| Capture unexpected errors with Sentry and return a safe response
| to the client without exposing internal details.
|--------------------------------------------------------------------------
*/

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
      ...(sentryId && { sentryId }),
    });
  }
);

/*
|--------------------------------------------------------------------------
| Server Startup
|--------------------------------------------------------------------------
| Start the HTTP server and enable the keep-alive cron job
| in production environments.
|--------------------------------------------------------------------------
*/

app.listen(env.PORT, () => {
  console.log(`🚀 Server listening on port ${env.PORT}`);

  if (env.NODE_ENV === "production") {
    keepAliveCron.start();
    console.log("⏰ Keep-alive cron started");
  }
});