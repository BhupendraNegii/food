import { db } from "../config/db.js";
import fs from "fs";

const addFood = async (req, res) => {
  try {
    const image_filename = `${req.file.filename}`;
    const { name, description, price, category } = req.body;

    const sql = `INSERT INTO food (name, description, price, image) VALUES (?, ?, ?, ?)`;
    db.query(sql, [name, description, price, image_filename], (err) => {
      if (err) {
        console.error("❌ Error adding food:", err);
        return res.json({ success: false, message: "Database error" });
      }
      res.json({ success: true, message: "Food added successfully" });
    });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Error occurred" });
  }
};

const listFood = async (req, res) => {
  const sql = `SELECT * FROM food ORDER BY id DESC`;
  db.query(sql, (err, results) => {
    if (err) {
      console.error("❌ Error fetching food:", err);
      return res.json({ success: false });
    }
    res.json({ success: true, foodItem: results });
  });
};

const removeFood = async (req, res) => {
  const { id } = req.body;
  const findSql = `SELECT image FROM food WHERE id = ?`;

  db.query(findSql, [id], (err, results) => {
    if (err || results.length === 0) {
      return res.json({ success: false, message: "Item not found" });
    }

    const image = results[0].image;
    fs.unlink(`uploads/${image}`, () => {});
    const delSql = `DELETE FROM food WHERE id = ?`;
    db.query(delSql, [id], (err2) => {
      if (err2) {
        console.error(err2);
        return res.json({ success: false });
      }
      res.json({ success: true, message: "Item removed successfully" });
    });
  });
};

export { addFood, listFood, removeFood };
