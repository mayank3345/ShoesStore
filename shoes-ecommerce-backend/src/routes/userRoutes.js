const express = require("express");
const {
  getMyProfile,
  updateMyProfile,
  listUsers,
} = require("../controllers/userController");
const { authenticate } = require("../middlewares/authMiddleware");
const { requireRole } = require("../middlewares/roleMiddleware");

const router = express.Router();

// current user
router.get("/me", authenticate, getMyProfile);
router.put("/me", authenticate, updateMyProfile);

// admin routes
router.get("/", authenticate, requireRole(["admin"]), listUsers);

module.exports = router;
