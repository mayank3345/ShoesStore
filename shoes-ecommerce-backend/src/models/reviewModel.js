const pool = require("../../config/db");

async function addReview({ product_id, user_id, rating, comment }) {
  const q = `INSERT INTO reviews (product_id, user_id, rating, comment) VALUES ($1,$2,$3,$4) RETURNING *`;
  const { rows } = await pool.query(q, [product_id, user_id, rating, comment]);
  return rows[0];
}

async function getReviewsByProduct(product_id) {
  const { rows } = await pool.query(
    `SELECT r.*, u.name FROM reviews r LEFT JOIN users u ON r.user_id = u.user_id WHERE product_id = $1 ORDER BY r.created_at DESC`,
    [product_id]
  );
  return rows;
}

module.exports = { addReview, getReviewsByProduct };
