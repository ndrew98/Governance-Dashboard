const express = require("express");
const {
  register,
  login,
  forgotPassword,
  resetPassword,
  changePassword,
} = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);

// Change password (protected)
router.post("/change-password", authMiddleware, changePassword);

// 🔐 Protected test route
router.get("/protected", authMiddleware, (req, res) => {
  res.json({ message: `Welcome ${req.user.name}`, user: req.user });
});

module.exports = router;
