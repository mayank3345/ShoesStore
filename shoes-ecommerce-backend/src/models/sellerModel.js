const pool = require("../../config/db");

async function createSeller({
  user_id,
  shop_name,
  gst_number = null,
  address = null,
}) {
  const q = `INSERT INTO sellers (user_id, shop_name, gst_number, address)
             VALUES ($1, $2, $3, $4) RETURNING *`;
  const { rows } = await pool.query(q, [
    user_id,
    shop_name,
    gst_number,
    address,
  ]);
  return rows[0];
}

async function getSellerByUserId(user_id) {
  const { rows } = await pool.query(
    `SELECT * FROM sellers WHERE user_id = $1`,
    [user_id]
  );
  return rows[0];
}

module.exports = { createSeller, getSellerByUserId };
