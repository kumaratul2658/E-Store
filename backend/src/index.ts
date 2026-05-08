import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import fs from "node:fs";
import path from "node:path";

import { clerkMiddleware } from '@clerk/express';
import { clerkMiddlewareHandler } from './webhooks/clerk';
import { getEnv } from './lib/env';



// the entry of the backend; sets up the server, routes and middleware

const env = getEnv();
const app = express();
app.use(express.json());
app.use(cors());
app.use(clerkMiddleware());

const rawJson = express.raw({ type: "application/json", limit: "1mb" });

app.post('/webhooks/clerk', rawJson, (req, res) => {
 void clerkMiddlewareHandler(req, res);
});


// serve the frontend if it exists; this allows us to deploy the frontend and backend together on platforms like Railway
const publicDir = path.join(process.cwd(), "public");
if (fs.existsSync(publicDir)) {
  app.use(express.static(publicDir));

  app.get("/{*any}", (req, res, next) => {
    if (req.method !== "GET" && req.method !== "HEAD") {
      next();
      return;
    }

    if (req.path.startsWith("/api") || req.path.startsWith("/webhooks")) {
      next();
      return;
    }

    res.sendFile(path.join(publicDir, "index.html"), (err) => next(err));
  });
}



app.listen(env.PORT, () => console.log(`Server running on port:`, env.PORT));

