import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookie from "cookie-parser";

dotenv.config();
const port = process.env.PORT;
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

app.listen(port, () => {
  console.log(`server is running on port ${port}`);
});
