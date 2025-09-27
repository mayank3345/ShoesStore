const express = require("express");
const {
  createPayment,
  updatePayment,
} = require("../controllers/paymentController");
const { authenticate } = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authenticate, createPayment);
router.put("/:payment_id", authenticate, updatePayment);

module.exports = router;
