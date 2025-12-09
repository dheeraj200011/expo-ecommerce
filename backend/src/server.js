import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { ENV } from "../env.js";
import path from "path";
import db from "./config/db.js";
import { clerkMiddleware } from "@clerk/express";
import { serve } from "inngest/express";
import { inngest, functions } from "./config/injest.js";

const __dirname = path.resolve();

const app = express();

// Middlewares
app.use(express.json());
app.use(cookieParser());
app.use(clerkMiddleware()); // req.auth me users ke data ko add karta hai
app.use(
  cors({
    origin: "http://localhost:5173", // frontend URL
    credentials: true,
  })
);

// Backend API route
app.get("/api", (req, res) => {
  res.json({ success: true, message: "Backend API working!" });
});

app.use("/api/inngest", serve({ client: inngest, functions }));

// ----------- Production Mode ----------- //
if (ENV.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../admin/dist")));

  app.get("/{*any}", (req, res) => {
    res.sendFile(path.join(__dirname, "../admin", "dist", "index.html"));
  });
}
// -------------------------------------- //

// Start server
const startServer = async () => {
  await db();
  app.listen(ENV.PORT, () => {
    console.log(`Server running at: http://localhost:${ENV.PORT}`);
  });
};

startServer();
