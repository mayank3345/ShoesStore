const express = require("express");
const {
  placeOrder,
  getMyOrders,
  getOrderDetails,
} = require("../controllers/orderController");
const { authenticate } = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authenticate, placeOrder);
router.get("/", authenticate, getMyOrders);
router.get("/:id", authenticate, getOrderDetails);

module.exports = router;
