const express = require("express");
const mysql = require("mysql2/promise");

const app = express();
app.use(express.json());

const db = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || "sms_user",
  password: process.env.DB_PASSWORD || "sms_demo_password",
  database: process.env.DB_NAME || "student_db",
  waitForConnections: true,
  connectionLimit: 10
});

app.get("/api/health", async (_req, res) => {
  try {
    await db.query("SELECT 1");
    res.json({ status: "ok", database: "connected" });
  } catch {
    res.status(503).json({ status: "error", database: "disconnected" });
  }
});

app.get("/api/students", async (_req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT id, name, email, course, created_at FROM students ORDER BY id DESC"
    );
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Could not retrieve students" });
  }
});

app.post("/api/students", async (req, res) => {
  const { name, email, course } = req.body;
  if (![name, email, course].every(v => typeof v === "string" && v.trim())) {
    return res.status(400).json({ error: "Name, email, and course are required" });
  }
  try {
    const [result] = await db.query(
      "INSERT INTO students (name, email, course) VALUES (?, ?, ?)",
      [name.trim(), email.trim(), course.trim()]
    );
    res.status(201).json({ id: result.insertId, name, email, course });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ error: "That email is already registered" });
    }
    console.error(error);
    res.status(500).json({ error: "Could not add student" });
  }
});

app.delete("/api/students/:id", async (req, res) => {
  if (!/^\d+$/.test(req.params.id)) {
    return res.status(400).json({ error: "Invalid student ID" });
  }
  try {
    const [result] = await db.query("DELETE FROM students WHERE id = ?", [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ error: "Student not found" });
    res.json({ message: "Student deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Could not delete student" });
  }
});

const port = Number(process.env.PORT || 3000);
app.listen(port, "0.0.0.0", () => console.log(`API listening on ${port}`));
