const express = require("express");
const router = express.Router();
const db = require("../db");
const bcrypt = require("bcryptjs");

// ================= SIGNUP =================
router.post("/signup", async (req, res) => {
  try {
    console.log("Signup API called", req.body);

    const { name, email, password } = req.body;

    // 🔹 Basic validation
    if (!name || !email || !password) {
      return res.status(400).json({ msg: "All fields are required" });
    }

    // 🔹 Check if user exists
    db.query("SELECT * FROM users WHERE email=?", [email], async (err, result) => {
      if (err) return res.status(500).json({ msg: "Database error" });

      if (result.length > 0) {
        return res.status(400).json({ msg: "User already exists ❌" });
      }

      // 🔹 Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // 🔹 Insert user
      db.query(
        "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
        [name, email, hashedPassword],
        (err) => {
          if (err) return res.status(500).json({ msg: "Insert failed" });

          res.status(201).json({ msg: "Signup successful ✅" });
        }
      );
    });

  } catch (error) {
    res.status(500).json({ msg: "Server error" });
  }
});


// ================= LOGIN =================
router.post("/login", (req, res) => {
  try {
    console.log("Login API called", req.body);

    const { email, password } = req.body;

    // 🔹 Validation
    if (!email || !password) {
      return res.status(400).json({ msg: "All fields are required" });
    }

    db.query("SELECT * FROM users WHERE email=?", [email], async (err, result) => {
      if (err) return res.status(500).json({ msg: "Database error" });

      if (result.length === 0) {
        return res.status(400).json({ msg: "User not found ❌" });
      }

      const user = result[0];

      // 🔹 Compare password
      const isMatch = await bcrypt.compare(password, user.password);

      if (!isMatch) {
        return res.status(400).json({ msg: "Invalid password ❌" });
      }

      res.json({
        msg: "Login successful ✅",
        userId: user.id,
        name: user.name,
      });
    });

  } catch (error) {
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;