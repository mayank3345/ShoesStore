const pool = require("../../config/db");

async function createUser({
  name,
  email,
  passwordHash,
  role = "customer",
  phone = null,
}) {
  const q = `INSERT INTO users (name, email, password_hash, role, phone)
             VALUES ($1, $2, $3, $4, $5) RETURNING user_id, name, email, role, created_at`;
  const values = [name, email, passwordHash, role, phone];
  const { rows } = await pool.query(q, values);
  return rows[0];
}

async function findUserByEmail(email) {
  const { rows } = await pool.query(`SELECT * FROM users WHERE email = $1`, [
    email,
  ]);
  return rows[0];
}

async function findUserById(id) {
  const { rows } = await pool.query(
    `SELECT user_id, name, email, role, phone, created_at FROM users WHERE user_id = $1`,
    [id]
  );
  return rows[0];
}

module.exports = { createUser, findUserByEmail, findUserById };
