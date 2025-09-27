const pool = require("../../config/db");

async function createPayment({
  order_id,
  payment_method,
  amount,
  transaction_id = null,
  status = "pending",
}) {
  const q = `INSERT INTO payments (order_id, payment_method, amount, transaction_id, status) VALUES ($1,$2,$3,$4,$5) RETURNING *`;
  const { rows } = await pool.query(q, [
    order_id,
    payment_method,
    amount,
    transaction_id,
    status,
  ]);
  return rows[0];
}

async function updatePaymentStatus(payment_id, status, transaction_id = null) {
  const q = `UPDATE payments SET status = $1, transaction_id = COALESCE($2, transaction_id) WHERE payment_id = $3 RETURNING *`;
  const { rows } = await pool.query(q, [status, transaction_id, payment_id]);
  return rows[0];
}

module.exports = { createPayment, updatePaymentStatus };
