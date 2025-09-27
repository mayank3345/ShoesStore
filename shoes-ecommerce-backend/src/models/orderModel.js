const pool = require("../../config/db");

async function createOrder({ customer_id, total_amount, shipping_address }) {
  const q = `INSERT INTO orders (customer_id, total_amount, shipping_address) VALUES ($1,$2,$3) RETURNING *`;
  const { rows } = await pool.query(q, [
    customer_id,
    total_amount,
    shipping_address,
  ]);
  return rows[0];
}

async function addOrderItem({ order_id, product_id, quantity, price }) {
  const q = `INSERT INTO order_items (order_id, product_id, quantity, price) VALUES ($1,$2,$3,$4) RETURNING *`;
  const { rows } = await pool.query(q, [order_id, product_id, quantity, price]);
  return rows[0];
}

async function getOrdersByUser(user_id) {
  const { rows } = await pool.query(
    `SELECT * FROM orders WHERE customer_id = $1 ORDER BY created_at DESC`,
    [user_id]
  );
  return rows;
}

async function getOrderById(order_id) {
  const { rows } = await pool.query(
    `SELECT * FROM orders WHERE order_id = $1`,
    [order_id]
  );
  return rows[0];
}

async function getOrderItems(order_id) {
  const { rows } = await pool.query(
    `SELECT oi.*, p.name, p.brand FROM order_items oi LEFT JOIN products p ON oi.product_id = p.product_id WHERE oi.order_id = $1`,
    [order_id]
  );
  return rows;
}

module.exports = {
  createOrder,
  addOrderItem,
  getOrdersByUser,
  getOrderById,
  getOrderItems,
};
