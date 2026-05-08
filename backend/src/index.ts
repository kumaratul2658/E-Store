import "dotenv/config";
import express from "express";
import cors from "cors";
import fs from "node:fs";
import path from "node:path";

import { clerkMiddleware } from "@clerk/express";
import { clerkMiddlewareHandler } from "./webhooks/clerk";
import { getEnv } from "./lib/env";

// Entry point of backend server

const env = getEnv();

const app = express();

/*
|--------------------------------------------------------------------------
| Clerk Webhook Route
|--------------------------------------------------------------------------
| MUST come before express.json()
| because Clerk needs the raw request body
|--------------------------------------------------------------------------
*/

const rawJson = express.raw({
  type: "application/json",
  limit: "1mb",
});

app.post("/webhooks/clerk", rawJson, (req, res) => {
  void clerkMiddlewareHandler(req, res);
});


/*
|--------------------------------------------------------------------------
| Normal Middleware
|--------------------------------------------------------------------------
*/

app.use(express.json());

app.use(cors());

app.use(clerkMiddleware());

/*
|--------------------------------------------------------------------------
| Frontend Static Files
|--------------------------------------------------------------------------
*/

const publicDir = path.join(process.cwd(), "public");

if (fs.existsSync(publicDir)) {
  app.use(express.static(publicDir));

  app.get("/{*any}", (req, res, next) => {
    if (req.method !== "GET" && req.method !== "HEAD") {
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
| Start Server
|--------------------------------------------------------------------------
*/

app.listen(env.PORT, () => {
  console.log(`🚀 Server running on port ${env.PORT}`);
});