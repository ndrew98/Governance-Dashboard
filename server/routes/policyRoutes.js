const express = require("express");
const {
  getAllPolicies,
  createPolicy,
  updatePolicy,
  deletePolicy,
} = require("../controllers/policyController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", authMiddleware, getAllPolicies);
router.post("/", authMiddleware, createPolicy);
router.put("/:id", authMiddleware, updatePolicy);
router.delete("/:id", authMiddleware, deletePolicy);

module.exports = router;
