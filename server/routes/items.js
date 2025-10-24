import express from "express";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";
import pool from "../database.js";
import { authenticateToken } from "../middleware/auth.js";

const router = express.Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../uploads/"));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, "item-" + uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({
  storage: storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("only images!"), false);
    }
  },
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
});

router.get("/", async (req, res) => {
  const result = await pool.query("SELECT * FROM items ORDER BY id");
  res.json(result.rows);
});

router.get("/:id", async (req, res) => {
  const { id } = req.params;
  const result = await pool.query("SELECT * FROM items WHERE id = $1", [id]);

  res.json(result.rows[0]);
});

router.put(
  "/:id",
  authenticateToken,
  upload.single("image"),
  async (req, res) => {
    try {
      const { id } = req.params;
      const { name, description, price } = req.body;

      console.log("Update request for item:", id);
      console.log("Body data:", { name, description, price });
      console.log(
        "File uploaded:",
        req.file ? req.file.filename : "where is the file mfer"
      );

      const existingItem = await pool.query(
        "SELECT * FROM items WHERE id = $1",
        [id]
      );

      if (existingItem.rows.length === 0) {
        return res.status(404).json({ error: "not found" });
      }

      let imageUrl = existingItem.rows[0].image_url;

      if (req.file) {
        imageUrl = `/uploads/${req.file.filename}`;
        console.log("new img url:", imageUrl);
      }

      const result = await pool.query(
        "UPDATE items SET name = $1, description = $2, price = $3, image_url = $4 WHERE id = $5 RETURNING *",
        [name, description, price, imageUrl, id]
      );

      console.log("yodated this tiem succesfuly:", result.rows[0]);

      res.json({
        message: "Item updated successfully",
        item: result.rows[0],
      });
    } catch (error) {
      console.error("error updating this:", error);
      res
        .status(500)
        .json({ error: "failed to update this item", details: error.message });
    }
  }
);

export default router;
