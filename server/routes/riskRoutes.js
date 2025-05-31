const express = require("express");
const {
  getAllRisks,
  createRisk,
  updateRisk,
  deleteRisk,
} = require("../controllers/riskController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", authMiddleware, getAllRisks);
router.post("/", authMiddleware, createRisk);
router.put("/:id", authMiddleware, updateRisk);
router.delete("/:id", authMiddleware, deleteRisk);

module.exports = router;
