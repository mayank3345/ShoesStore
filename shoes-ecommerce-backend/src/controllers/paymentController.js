const paymentModel = require("../models/paymentModel");

async function createPayment(req, res, next) {
  try {
    const { order_id, payment_method, amount, transaction_id } = req.body;
    const payment = await paymentModel.createPayment({
      order_id,
      payment_method,
      amount,
      transaction_id,
      status: "pending",
    });
    res.status(201).json(payment);
  } catch (err) {
    next(err);
  }
}

async function updatePayment(req, res, next) {
  try {
    const { payment_id } = req.params;
    const { status, transaction_id } = req.body;
    const p = await paymentModel.updatePaymentStatus(
      payment_id,
      status,
      transaction_id
    );
    res.json(p);
  } catch (err) {
    next(err);
  }
}

module.exports = { createPayment, updatePayment };
