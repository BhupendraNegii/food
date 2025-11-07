import { db } from "../config/db.js";

// ✅ Place an order
export const placeOrder = async (req, res) => {
  try {
    const { userId, items, amount, address } = req.body;

    const sql = `INSERT INTO orders (user_id, items, amount, address, status)
                 VALUES (?, ?, ?, ?, 'Food Processing')`;

    db.query(sql, [userId, JSON.stringify(items), amount, JSON.stringify(address)], (err, result) => {
      if (err) {
        console.error("Error placing order:", err);
        return res.json({ success: false, message: "Database error" });
      }
      return res.json({ success: true, message: "Order placed successfully" });
    });
  } catch (error) {
    console.error("Error:", error);
    return res.json({ success: false, message: "Internal server error" });
  }
};

// ✅ Get all orders (Admin)
export const getAllOrders = async (req, res) => {
  try {
    const sql = "SELECT * FROM orders ORDER BY created_at DESC";

    db.query(sql, (err, results) => {
      if (err) {
        console.error("Error fetching orders:", err);
        return res.json({ success: false, message: "Database error" });
      }

      // Parse JSON fields (items, address)
      const orders = results.map((row) => ({
        ...row,
        items: JSON.parse(row.items),
        address: JSON.parse(row.address),
      }));

      return res.json({ success: true, data: orders });
    });
  } catch (error) {
    console.error("Error:", error);
    return res.json({ success: false, message: "Internal server error" });
  }
};

// ✅ Get orders by user
export const getUserOrders = async (req, res) => {
  try {
    const userId = req.params.userId;

    const sql = "SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC";

    db.query(sql, [userId], (err, results) => {
      if (err) {
        console.error("Error fetching user orders:", err);
        return res.json({ success: false, message: "Database error" });
      }

      const orders = results.map((row) => ({
        ...row,
        items: JSON.parse(row.items),
        address: JSON.parse(row.address),
      }));

      return res.json({ success: true, data: orders });
    });
  } catch (error) {
    console.error("Error:", error);
    return res.json({ success: false, message: "Internal server error" });
  }
};

// ✅ Update order status
export const updateOrderStatus = async (req, res) => {
  try {
    const { orderid, status } = req.body;

    const sql = "UPDATE orders SET status = ? WHERE id = ?";

    db.query(sql, [status, orderid], (err, result) => {
      if (err) {
        console.error("Error updating order:", err);
        return res.json({ success: false, message: "Database error" });
      }
      return res.json({ success: true, message: "Order status updated" });
    });
  } catch (error) {
    console.error("Error:", error);
    return res.json({ success: false, message: "Internal server error" });
  }
};
