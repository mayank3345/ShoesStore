const express = require("express");
const { addReview, listReviews } = require("../controllers/reviewController");
const { authenticate } = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authenticate, addReview);
router.get("/:productId", listReviews);

module.exports = router;
