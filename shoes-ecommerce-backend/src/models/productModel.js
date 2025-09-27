const pool = require("../../config/db");

async function createProduct(product) {
  const q = `INSERT INTO products
    (seller_id, name, brand, description, price, discount, category, size, color, stock)
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING *`;
  const vals = [
    product.seller_id,
    product.name,
    product.brand,
    product.description,
    product.price,
    product.discount || 0,
    product.category,
    product.size,
    product.color,
    product.stock || 0,
  ];
  const { rows } = await pool.query(q, vals);
  return rows[0];
}

async function getProducts({
  q = "",
  category,
  size,
  brand,
  limit = 20,
  offset = 0,
  sortBy = "created_at",
  order = "DESC",
}) {
  // basic filter; for production use parameterized building
  let base = `SELECT * FROM products WHERE 1=1`;
  const params = [];
  if (q) {
    params.push(`%${q}%`);
    base += ` AND (name ILIKE $${params.length} OR description ILIKE $${params.length})`;
  }
  if (category) {
    params.push(category);
    base += ` AND category = $${params.length}`;
  }
  if (size) {
    params.push(size);
    base += ` AND size = $${params.length}`;
  }
  if (brand) {
    params.push(brand);
    base += ` AND brand = $${params.length}`;
  }
  // pagination
  params.push(limit, offset);
  base += ` ORDER BY ${sortBy} ${order} LIMIT $${params.length - 1} OFFSET $${
    params.length
  }`;
  const values = params;
  const { rows } = await pool.query(base, values);
  return rows;
}

async function getProductById(id) {
  const { rows } = await pool.query(
    `SELECT * FROM products WHERE product_id = $1`,
    [id]
  );
  return rows[0];
}

async function updateProduct(id, fields = {}) {
  const set = [];
  const vals = [];
  let idx = 1;
  for (const key of Object.keys(fields)) {
    set.push(`${key} = $${idx}`);
    vals.push(fields[key]);
    idx++;
  }
  if (set.length === 0) return getProductById(id);
  vals.push(id);
  const q = `UPDATE products SET ${set.join(
    ", "
  )}, updated_at = CURRENT_TIMESTAMP WHERE product_id = $${idx} RETURNING *`;
  const { rows } = await pool.query(q, vals);
  return rows[0];
}

async function updateStock(productId, delta) {
  const q = `UPDATE products SET stock = GREATEST(stock + $1, 0) WHERE product_id = $2 RETURNING stock`;
  const { rows } = await pool.query(q, [delta, productId]);
  return rows[0];
}

async function deleteProduct(id) {
  await pool.query(`DELETE FROM products WHERE product_id = $1`, [id]);
  return { deleted: true };
}

module.exports = {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  updateStock,
  deleteProduct,
};
