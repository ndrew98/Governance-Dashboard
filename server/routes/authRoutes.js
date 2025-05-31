const express = require("express");
const { register, login } = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);

// 🔐 Protected test route
router.get("/protected", authMiddleware, (req, res) => {
  res.json({ message: `Welcome ${req.user.name}`, user: req.user });
});

module.exports = router;
