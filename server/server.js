import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import authRoutes from "./routes/auth.js";
import bookRoutes from "./routes/books.js";
import cartRoutes from "./routes/cart.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// ---- Middleware ----
app.use(cors({ origin: ["http://localhost:3000", "http://localhost:5500"], credentials: true }));
app.use(express.json());

// ---- Database ----
mongoose
  .connect(process.env.MONGO_URI || "mongodb://localhost:27017/bookbazar")
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB error:", err.message));

// ---- Routes ----
app.use("/api/auth", authRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/cart", cartRoutes);

// ---- Health Check ----
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "BookBazar API is running 🚀" });
});

// ---- 404 Handler ----
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// ---- Global Error Handler ----
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Internal server error", error: err.message });
});

app.listen(PORT, () => {
  console.log(`🚀 BookBazar server running at http://localhost:${PORT}`);
});