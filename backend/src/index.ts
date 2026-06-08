import "dotenv/config";
import express from "express";
import cors from "cors";
import fs from "node:fs";
import path from "node:path";

import { clerkMiddleware } from "@clerk/express";
import { clerkWebhookHandler } from "./webhooks/clerk";



import { getEnv } from "./lib/env";
import keepAliveCron from "./lib/cron";
import productRouter from "./routes/productRouter";
import meRouter from "./routes/meRouter";
import streamRouter from "./routes/streamRouter";
import checkoutRouter from "./routes/checkoutRouter"

import { polarWebhookHandler } from "./webhooks/polar";


/*
|--------------------------------------------------------------------------
| App Initialization
|--------------------------------------------------------------------------
| Creates the Express application and loads validated environment variables.
|--------------------------------------------------------------------------
*/

const env = getEnv();

const app = express();

/*
|--------------------------------------------------------------------------
| Clerk Webhook Route
|--------------------------------------------------------------------------
| IMPORTANT:
| This route MUST be registered before express.json()
| because Clerk webhook verification requires the raw request body.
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
| express.json() parses incoming JSON requests.
| cors() enables frontend-backend communication across origins.
| clerkMiddleware() attaches Clerk authentication/session helpers.
|--------------------------------------------------------------------------
*/

app.use(express.json());

app.use(cors());

app.use(clerkMiddleware());

/*
|--------------------------------------------------------------------------
| Health Check Endpoint
|--------------------------------------------------------------------------
| Used by uptime monitors, cron jobs, Docker health checks,
| Railway, Render, or keep-alive systems.
|--------------------------------------------------------------------------
*/

app.get("/health", (_req, res) => {
  res.status(200).json({
    ok: true,
  });
});

app.use("/api/me", meRouter);
app.use("/api/products", productRouter);
app.use("./api/stream", streamRouter);
app.use("./api/checkout", checkoutRouter);

/*
|--------------------------------------------------------------------------
| Static Frontend Hosting
|--------------------------------------------------------------------------
| Serves the built frontend application from /public.
| This allows frontend + backend deployment in one container.
|--------------------------------------------------------------------------
*/

const publicDir = path.join(process.cwd(), "public");

if (fs.existsSync(publicDir)) {
  /*
  |--------------------------------------------------------------------------
  | Serve Static Assets
  |--------------------------------------------------------------------------
  */

  app.use(express.static(publicDir));

  /*
  |--------------------------------------------------------------------------
  | SPA Fallback Route
  |--------------------------------------------------------------------------
  | Sends index.html for client-side routes.
  | Skips API and webhook endpoints.
  |--------------------------------------------------------------------------
  */

  app.get("/{*any}", (req, res, next) => {
    if (
      req.method !== "GET" &&
      req.method !== "HEAD"
    ) {
      next();
      return;
    }

    if (
      req.path.startsWith("/api") ||
      req.path.startsWith("/webhooks")
    ) {
      next();
      return;
    }

    res.sendFile(
      path.join(publicDir, "index.html"),
      (err) => next(err)
    );
  });
}

/*
|--------------------------------------------------------------------------
| Start HTTP Server
|--------------------------------------------------------------------------
| Starts the Express server on the configured port.
|--------------------------------------------------------------------------
*/

app.listen(env.PORT, () => {
  console.log(`🚀 Server listening on port ${env.PORT}`);

  /*
  |--------------------------------------------------------------------------
  | Production Keep-Alive Cron
  |--------------------------------------------------------------------------
  | Prevents free hosting providers from putting the server to sleep.
  |--------------------------------------------------------------------------
  */

  if (env.NODE_ENV === "production") {
    keepAliveCron.start();

    console.log("⏰ Keep-alive cron started");
  }
});