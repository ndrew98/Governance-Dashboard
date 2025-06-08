const Control = require("../models/Control");

// Get all controls
exports.getAllControls = async (req, res) => {
  try {
    const controls = await Control.find().sort({ createdAt: -1 });
    res.json(controls);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch controls" });
  }
};

// Get a single control by ID
exports.getControlById = async (req, res) => {
  try {
    const control = await Control.findById(req.params.id);
    if (!control) return res.status(404).json({ error: "Control not found" });
    res.json(control);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch control" });
  }
};

// Create a new control
exports.createControl = async (req, res) => {
  try {
    const control = new Control(req.body);
    await control.save();
    res.status(201).json(control);
  } catch (err) {
    res.status(400).json({ error: "Failed to create control" });
  }
};

// Update a control
exports.updateControl = async (req, res) => {
  try {
    const control = await Control.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!control) return res.status(404).json({ error: "Control not found" });
    res.json(control);
  } catch (err) {
    res.status(400).json({ error: "Failed to update control" });
  }
};

// Delete a control
exports.deleteControl = async (req, res) => {
  try {
    const control = await Control.findByIdAndDelete(req.params.id);
    if (!control) return res.status(404).json({ error: "Control not found" });
    res.json({ message: "Control deleted" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete control" });
  }
};
