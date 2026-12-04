
const express = require("express");
const mysql = require("mysql2/promise");

const app = express();

app.use(express.json());

// ======================================
// 1. MySQL Database Connection
// ======================================

const db = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || "student_app",
  password: process.env.DB_PASSWORD || "StudentApp123!",
  database: process.env.DB_NAME || "student_management",

  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,

  // For trusted local development only.
  // Prefer TLS or a trusted serverPublicKey in production.
  allowPublicKeyRetrieval: true
});

// ======================================
// 2. Health Check API
// ======================================

app.get("/api/health", async (req, res) => {
  try {
    await db.query("SELECT 1");

    res.status(200).json({
      status: "ok",
      database: "connected"
    });

  } catch (error) {
    console.error("Health check error:", error.message);

    res.status(500).json({
      status: "error",
      database: "disconnected"
    });
  }
});

// ======================================
// 3. GET All Students
// ======================================

app.get("/api/students", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT id, name, email, age FROM students ORDER BY id DESC"
    );

    res.status(200).json(rows);

  } catch (error) {
    console.error("Get students error:", error.message);

    res.status(500).json({
      error: "Could not retrieve students"
    });
  }
});

// ======================================
// 4. POST Create New Student
// ======================================

app.post("/api/students", async (req, res) => {
  try {
    const { name, email, age } = req.body || {};

    // Validate required fields
    if (
      !name ||
      !email ||
      age === undefined ||
      age === null ||
      age === ""
    ) {
      return res.status(400).json({
        error: "Name, email, and age are required"
      });
    }

    // Insert student into database
    const [result] = await db.query(
      "INSERT INTO students (name, email, age) VALUES (?, ?, ?)",
      [name, email, age]
    );

    res.status(201).json({
      message: "Student created successfully",
      studentId: result.insertId
    });

  } catch (error) {
    console.error("Create student error:", error.message);

    // Handle duplicate email
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        error: "Email already exists"
      });
    }

    res.status(500).json({
      error: "Could not create student"
    });
  }
});

// ======================================
// 5. Export Application and Database
// ======================================

module.exports = { app, db };

