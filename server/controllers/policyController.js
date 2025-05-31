const Policy = require("../models/Policy");

// Get all
const getAllPolicies = async (req, res) => {
  const policies = await Policy.findAll();
  res.json(policies);
};

// Create
const createPolicy = async (req, res) => {
  const policy = await Policy.create(req.body);
  res.status(201).json(policy);
};

// Update
const updatePolicy = async (req, res) => {
  const { id } = req.params;
  const updated = await Policy.update(req.body, {
    where: { id },
    returning: true,
  });
  res.json(updated[1][0]);
};

// Delete
const deletePolicy = async (req, res) => {
  const { id } = req.params;
  await Policy.destroy({ where: { id } });
  res.json({ message: "Policy deleted" });
};

module.exports = {
  getAllPolicies,
  createPolicy,
  updatePolicy,
  deletePolicy,
};
