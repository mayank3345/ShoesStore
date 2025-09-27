const express = require("express");
const {
  createProduct,
  listProducts,
  getProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");
const { authenticate } = require("../middlewares/authMiddleware");
const { requireRole } = require("../middlewares/roleMiddleware");

const router = express.Router();

router.get("/", listProducts);
router.get("/:id", getProduct);
router.post("/", authenticate, requireRole(["seller", "admin"]), createProduct);
router.put(
  "/:id",
  authenticate,
  requireRole(["seller", "admin"]),
  updateProduct
);
router.delete(
  "/:id",
  authenticate,
  requireRole(["seller", "admin"]),
  deleteProduct
);

module.exports = router;
