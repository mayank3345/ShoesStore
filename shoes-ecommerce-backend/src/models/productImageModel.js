const pool = require("../../config/db");

async function addImage({ product_id, image_url, is_primary = false }) {
  const q = `INSERT INTO product_images (product_id, image_url, is_primary) VALUES ($1,$2,$3) RETURNING *`;
  const { rows } = await pool.query(q, [product_id, image_url, is_primary]);
  return rows[0];
}

async function getImagesByProduct(product_id) {
  const { rows } = await pool.query(
    `SELECT * FROM product_images WHERE product_id = $1`,
    [product_id]
  );
  return rows;
}

module.exports = { addImage, getImagesByProduct };
