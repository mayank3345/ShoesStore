const { findUserById } = require("../models/userModel");
const bcrypt = require("bcryptjs");
const pool = require("../../config/db");

// Get current user profile
async function getMyProfile(req, res, next) {
  try {
    const user = await findUserById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    next(err);
  }
}

// Update current user profile
async function updateMyProfile(req, res, next) {
  try {
    const { name, phone, password } = req.body;
    const fields = [];
    const values = [];
    let idx = 1;

    if (name) {
      fields.push(`name = $${idx}`);
      values.push(name);
      idx++;
    }
    if (phone) {
      fields.push(`phone = $${idx}`);
      values.push(phone);
      idx++;
    }
    if (password) {
      const hashed = await bcrypt.hash(
        password,
        parseInt(process.env.BCRYPT_SALT_ROUNDS || "10")
      );
      fields.push(`password_hash = $${idx}`);
      values.push(hashed);
      idx++;
    }

    if (fields.length === 0)
      return res.status(400).json({ message: "No fields to update" });

    values.push(req.user.id);
    const query = `UPDATE users SET ${fields.join(
      ", "
    )} WHERE user_id = $${idx} RETURNING user_id, name, email, role, phone, created_at`;
    const { rows } = await pool.query(query, values);
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
}

// (Optional) Admin: List all users
async function listUsers(req, res, next) {
  try {
    const { rows } = await pool.query(
      "SELECT user_id, name, email, role, phone, created_at FROM users ORDER BY created_at DESC"
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
}

module.exports = { getMyProfile, updateMyProfile, listUsers };
