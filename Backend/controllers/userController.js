import { db } from "../config/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const register = (req, res) => {
  const { name, email, password } = req.body;

  db.query("SELECT * FROM users WHERE email = ?", [email], (err, result) => {
    if (result.length > 0)
      return res.json({ success: false, message: "Email already exists" });

    bcrypt.hash(password, 10, (err, hash) => {
      db.query(
        "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
        [name, email, hash],
        (err2, result2) => {
          if (err2) return res.json({ success: false });
          const token = jwt.sign(
            { id: result2.insertId, email },
            process.env.JWT_SECRET || "secret",
            { expiresIn: "7d" }
          );
          res.json({ success: true, token });
        }
      );
    });
  });
};

const login = (req, res) => {
  const { email, password } = req.body;
  db.query("SELECT * FROM users WHERE email = ?", [email], (err, result) => {
    if (result.length === 0)
      return res.json({ success: false, message: "User not found" });

    const user = result[0];
    bcrypt.compare(password, user.password, (err, same) => {
      if (!same)
        return res.json({ success: false, message: "Incorrect password" });
      const token = jwt.sign(
        { id: user.id, email: user.email },
        process.env.JWT_SECRET || "secret",
        { expiresIn: "7d" }
      );
      res.json({ success: true, token });
    });
  });
};

export { register, login };
