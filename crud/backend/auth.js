const express = require("express");
const router = express.Router();
const pool = require("./db");

router.post("/login", async (req, res) => {
  const username = req.body.username?.trim();
  const password = req.body.password?.trim();

  const result = await pool.query(
    "SELECT userid, username, email FROM users WHERE username=$1 AND password=$2",
    [username, password]
  );

  if (result.rows.length === 0)
    return res.status(401).json({ message: "Invalid credentials" });

  res.json({ user: result.rows[0] });
});

router.post("/register", async (req, res) => {
  const username = req.body.username?.trim().toLowerCase();
  const email = req.body.email?.trim().toLowerCase();
  const password = req.body.password?.trim();

  const existing = await pool.query(
    "SELECT userid FROM users WHERE username=$1 OR email=$2",
    [username, email]
  );

  if (existing.rows.length > 0)
    return res.status(409).json({ message: "User already exists" });

  const result = await pool.query(
    "INSERT INTO users (username, email, password) VALUES ($1,$2,$3) RETURNING userid, username, email",
    [username, email, password]
  );

  res.status(201).json({ user: result.rows[0] });
});

router.put("/update/:id", async (req, res) => {
  const { email, password } = req.body;
  const userId = req.params.id;

  const existing = await pool.query(
    "SELECT userid FROM users WHERE email=$1 AND userid!=$2",
    [email, userId]
  );

  if (existing.rows.length > 0)
    return res.status(409).json({ message: "Email already in use" });

  await pool.query(
    "UPDATE users SET email=$1, password=$2 WHERE userid=$3",
    [email, password, userId]
  );

  res.json({ message: "User updated successfully" });
});

module.exports = router;
