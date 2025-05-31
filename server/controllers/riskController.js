const Risk = require("../models/Risk");

const getAllRisks = async (req, res) => {
  const risks = await Risk.findAll();
  res.json(risks);
};

const createRisk = async (req, res) => {
  const risk = await Risk.create(req.body);
  res.status(201).json(risk);
};

const updateRisk = async (req, res) => {
  const { id } = req.params;
  const updated = await Risk.update(req.body, {
    where: { id },
    returning: true,
  });
  res.json(updated[1][0]);
};

const deleteRisk = async (req, res) => {
  const { id } = req.params;
  await Risk.destroy({ where: { id } });
  res.json({ message: "Risk deleted" });
};

module.exports = {
  getAllRisks,
  createRisk,
  updateRisk,
  deleteRisk,
};
