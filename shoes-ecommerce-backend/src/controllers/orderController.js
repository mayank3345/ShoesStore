const orderModel = require("../models/orderModel");
const productModel = require("../models/productModel");

async function placeOrder(req, res, next) {
  try {
    const { items, shipping_address, payment_method } = req.body;
    if (!items || !Array.isArray(items) || items.length === 0)
      return res.status(400).json({ message: "No items" });

    // compute total and reduce stock (simple)
    let total = 0;
    for (const it of items) {
      const p = await productModel.getProductById(it.product_id);
      if (!p)
        return res
          .status(404)
          .json({ message: `Product ${it.product_id} not found` });
      if (p.stock < it.quantity)
        return res
          .status(400)
          .json({ message: `Insufficient stock for ${p.name}` });
      total += parseFloat(p.price) * it.quantity;
    }

    const order = await orderModel.createOrder({
      customer_id: req.user.id,
      total_amount: total,
      shipping_address,
    });
    for (const it of items) {
      const p = await productModel.getProductById(it.product_id);
      await orderModel.addOrderItem({
        order_id: order.order_id,
        product_id: it.product_id,
        quantity: it.quantity,
        price: p.price,
      });
      await productModel.updateStock(it.product_id, -it.quantity);
    }

    res.status(201).json({ order_id: order.order_id, total });
  } catch (err) {
    next(err);
  }
}

async function getMyOrders(req, res, next) {
  try {
    const orders = await orderModel.getOrdersByUser(req.user.id);
    res.json(orders);
  } catch (err) {
    next(err);
  }
}

async function getOrderDetails(req, res, next) {
  try {
    const order = await orderModel.getOrderById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });
    const items = await orderModel.getOrderItems(order.order_id);
    res.json({ order, items });
  } catch (err) {
    next(err);
  }
}

module.exports = { placeOrder, getMyOrders, getOrderDetails };
