import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import { config } from "./config.js";
import authRoutes from "./routes/auth.js";
import itemsRoutes from "./routes/items.js";
import cartRoutes from "./routes/cart.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/api/auth", authRoutes);
app.use("/api/items", itemsRoutes);
app.use("/api/cart", cartRoutes);

app.get("/api/health", (req, res) => {
  res.json({
    message: "server rabotaet",
    timestamp: new Date().toISOString(),
  });
});

const PORT = config.PORT || 5000;

app.listen(PORT, () => {
  console.log(`server on ${PORT}`);
  console.log(`health check: http://localhost:${PORT}/api/health`);
});
