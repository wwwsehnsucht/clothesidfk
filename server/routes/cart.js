import express from "express";
import pool from "../database.js";
import { v4 as uuidv4 } from "uuid";

const router = express.Router();

const getSessionId = (req) => {
  let sessionId = req.headers["x-session-id"];
  if (!sessionId) {
    sessionId = uuidv4();
  }
  return sessionId;
};

router.get("/", async (req, res) => {
  const sessionId = getSessionId(req);

  const result = await pool.query(
    `
    SELECT ci.*, i.name, i.description, i.price, i.image_url 
    FROM cart_items ci 
    JOIN items i ON ci.item_id = i.id 
    WHERE ci.session_id = $1 
    ORDER BY ci.created_at DESC
  `,
    [sessionId]
  );

  res.json({
    sessionId,
    items: result.rows,
  });
});

router.post("/add", async (req, res) => {
  const { itemId } = req.body;
  const sessionId = getSessionId(req);

  const itemResult = await pool.query("SELECT * FROM items WHERE id = $1", [
    itemId,
  ]);

  const existingCartItem = await pool.query(
    "SELECT * FROM cart_items WHERE item_id = $1 AND session_id = $2",
    [itemId, sessionId]
  );

  if (existingCartItem.rows.length > 0) {
    const result = await pool.query(
      "UPDATE cart_items SET quantity = quantity + 1 WHERE item_id = $1 AND session_id = $2 RETURNING *",
      [itemId, sessionId]
    );
    res.json({
      message: "amoun of stuff in cart updated",
      cartItem: result.rows[0],
      sessionId,
    });
  } else {
    const result = await pool.query(
      "INSERT INTO cart_items (item_id, session_id, quantity) VALUES ($1, $2, 1) RETURNING *",
      [itemId, sessionId]
    );
    res.json({
      message: "added to cart",
      cartItem: result.rows[0],
      sessionId,
    });
  }
});

router.delete("/remove/:itemId", async (req, res) => {
  const { itemId } = req.params;
  const sessionId = getSessionId(req);

  const result = await pool.query(
    "DELETE FROM cart_items WHERE item_id = $1 AND session_id = $2 RETURNING *",
    [itemId, sessionId]
  );

  res.json({
    message: "removed from cart",
    sessionId,
  });
});

router.put("/update/:itemId", async (req, res) => {
  const { itemId } = req.params;
  const { quantity } = req.body;
  const sessionId = getSessionId(req);

  const result = await pool.query(
    "UPDATE cart_items SET quantity = $1 WHERE item_id = $2 AND session_id = $3 RETURNING *",
    [quantity, itemId, sessionId]
  );

  res.json({
    message: "cart item amount updated",
    cartItem: result.rows[0],
    sessionId,
  });
});

router.delete("/clear", async (req, res) => {
  const sessionId = getSessionId(req);

  await pool.query("DELETE FROM cart_items WHERE session_id = $1", [sessionId]);

  res.json({
    message: "korzina otchisena",
    sessionId,
  });
});

export default router;
