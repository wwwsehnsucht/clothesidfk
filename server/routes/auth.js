import express from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import pool from "../database.js";
import { config } from "../config.js";

const router = express.Router();

router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const result = await pool.query("SELECT * FROM users WHERE username = $1", [
    username,
  ]);

  const user = result.rows[0];

  if (username === "banana" && password === "bananapassword") {
    const token = jwt.sign(
      { id: user.id, username: user.username },
      config.JWT_SECRET,
      { expiresIn: "24h" }
    );

    res.json({
      message: "login worked",
      token,
      user: { id: user.id, username: user.username },
    });
  } else {
    res.status(401).json({ error: "WRONG CREDINTALS YO" });
  }
});

router.get("/verify", async (req, res) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  jwt.verify(token, config.JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).json({ error: "Invalid token" });
    }
    res.json({ valid: true, user: decoded });
  });
});

export default router;
