const express = require("express");
const router = express.Router();
const controlController = require("../controllers/controlController");
const authMiddleware = require("../middleware/authMiddleware");

// Get all controls
router.get("/", authMiddleware, controlController.getAllControls);

// Get a single control by ID
router.get("/:id", authMiddleware, controlController.getControlById);

// Create a new control
router.post("/", authMiddleware, controlController.createControl);

// Update a control
router.put("/:id", authMiddleware, controlController.updateControl);

// Delete a control
router.delete("/:id", authMiddleware, controlController.deleteControl);

module.exports = router;
