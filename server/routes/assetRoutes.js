const express = require("express");
const router = express.Router();
const assetController = require("../controllers/assetController");

// Create asset
router.post("/", assetController.createAsset);

// Get all assets (with optional filters)
router.get("/", assetController.getAssets);

// Get asset by ID
router.get("/:id", assetController.getAssetById);

// Update asset
router.put("/:id", assetController.updateAsset);

// Delete asset
router.delete("/:id", assetController.deleteAsset);

module.exports = router;
