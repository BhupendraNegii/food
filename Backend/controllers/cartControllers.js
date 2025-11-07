import { db } from "../config/db.js";

const addToCart = (req, res) => {
  const { userId, itemId } = req.body;

  const checkSql = `SELECT * FROM cart WHERE user_id = ? AND food_id = ?`;
  db.query(checkSql, [userId, itemId], (err, result) => {
    if (err) return res.json({ success: false, message: "DB error" });

    if (result.length > 0) {
      const update = `UPDATE cart SET quantity = quantity + 1 WHERE user_id = ? AND food_id = ?`;
      db.query(update, [userId, itemId]);
    } else {
      const insert = `INSERT INTO cart (user_id, food_id, quantity) VALUES (?, ?, 1)`;
      db.query(insert, [userId, itemId]);
    }
    res.json({ success: true, message: "Added to cart" });
  });
};

const removeFromCart = (req, res) => {
  const { userId, itemId } = req.body;

  const sql = `SELECT quantity FROM cart WHERE user_id = ? AND food_id = ?`;
  db.query(sql, [userId, itemId], (err, result) => {
    if (err || result.length === 0)
      return res.json({ success: false, message: "Not in cart" });

    if (result[0].quantity > 1) {
      db.query(
        `UPDATE cart SET quantity = quantity - 1 WHERE user_id = ? AND food_id = ?`,
        [userId, itemId]
      );
    } else {
      db.query(`DELETE FROM cart WHERE user_id = ? AND food_id = ?`, [userId, itemId]);
    }
    res.json({ success: true, message: "Item removed from cart" });
  });
};

const getCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const [rows] = await db.promise().query(
      "SELECT cartData FROM users WHERE id = ?",
      [userId]
    );

    if (rows.length === 0) {
      return res.json({ success: true, cart: {} });
    }

    const cart = JSON.parse(rows[0].cartData || "{}");
    res.json({ success: true, cart });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Database error" });
  }
};


export { addToCart, removeFromCart, getCart };
