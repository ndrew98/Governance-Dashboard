const mongoose = require("mongoose");

const assetSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      required: true,
      enum: [
        "Laptop",
        "Turbonet",
        "Toner",
        "Telecel SIM Card",
        "Mouse",
        "Desktop",
        "Keyboard",
        "Other",
      ],
    },
    serialNumber: { type: String, required: true, unique: true },
    assignedTo: { type: String, required: true }, // Staff name or ID
    department: {
      type: String,
      enum: ["Head Office", "Branch", "Telesales", "Other"],
      required: true,
    },
    status: {
      type: String,
      enum: ["Working Device", "Work From Home Device", "Inactive", "Lost"],
      default: "Working Device",
    },
    details: { type: String }, // Optional extra info
    assignedDate: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Asset", assetSchema);
