import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { ENV } from "../env.js";
import path from "path";
import { fileURLToPath } from "url";

// Fix __dirname for ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// middlewares

// routes add here...

// Production static serve
if (ENV.NODE_ENV === "production") {
  const frontendPath = path.join(__dirname, "..", "..", "admin", "dist");
  console.log("Serving frontend from: ", frontendPath);

  // Serve static frontend files
  app.use(express.static(frontendPath));

  // Handle frontend routing (React)
  app.get("/*", (req, res) => {
    res.sendFile(path.join(frontendPath, "index.html"));
  });
}

app.listen(ENV.PORT, () => {
  console.log(`server running on port ${ENV.PORT}`);
});
