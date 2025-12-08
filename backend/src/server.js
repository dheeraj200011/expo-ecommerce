import express from "express";
import cors from "cors";
import cookie from "cookie-parser";
import { ENV } from "../env.js";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());
app.use(cookie());
app.use(
  cors({
    origin: "http://localhost:5173/",
    credentials: true,
  })
);

// middlewares

// routes

// server

// ye lines important hai
if (ENV.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../admin/dist"))); // ye frontend ko store or serve karta hai

  // ye kisi bhi aisi link jo backend me nhi hai wha index.html ko dikhayega phir aage se routing kaam karegi
  app.get("/{*any}", (req, res) => {
    res.sendFile(path.join(__dirname, "../admin", "dist", "index.html"));
  });
}

app.listen(ENV.PORT, () => {
  console.log(`server is running on port ${ENV.PORT}`);
});
