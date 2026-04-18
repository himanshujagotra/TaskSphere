const express = require("express");
const router = express.Router();
const db = require("../db");

// ================= GET TASKS =================
router.get("/:userId", (req, res) => {
  const userId = req.params.userId;

  db.query(
    "SELECT * FROM tasks WHERE user_id=? ORDER BY id DESC",
    [userId],
    (err, result) => {
      if (err) {
        console.log(err);
        return res.status(500).json({ msg: "Database error" });
      }
      res.json(result);
    }
  );
});

// ================= ADD TASK =================
router.post("/", (req, res) => {
  const { user_id, title, description, due_date, due_time } = req.body;

  console.log("BODY:", req.body);

  // 🔹 Validation
  if (!user_id || !title) {
    return res.status(400).json({ msg: "User ID & Title required ❌" });
  }

  const sql = `
    INSERT INTO tasks (user_id, title, description, due_date, due_time)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      user_id,
      title,
      description || null,
      due_date || null,
      due_time || null,
    ],
    (err, result) => {
      if (err) {
        console.log("DB ERROR:", err);
        return res.status(500).json({ msg: "Insert failed ❌" });
      }

      res.status(201).json({
        msg: "Task added ✅",
        taskId: result.insertId,
      });
    }
  );
});

// ================= UPDATE TASK =================
router.put("/:id", (req, res) => {
  const { status } = req.body;

  if (!status) {
    return res.status(400).json({ msg: "Status is required ❌" });
  }

  db.query(
    "UPDATE tasks SET status=? WHERE id=?",
    [status, req.params.id],
    (err) => {
      if (err) return res.status(500).json({ msg: "Update failed ❌" });

      res.json({ msg: "Task updated ✅" });
    }
  );
});

// ================= DELETE TASK =================
router.delete("/:id", (req, res) => {
  db.query(
    "DELETE FROM tasks WHERE id=?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json({ msg: "Delete failed ❌" });

      res.json({ msg: "Task deleted 🗑️" });
    }
  );
});

module.exports = router;